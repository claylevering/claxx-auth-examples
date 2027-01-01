import { createRemoteJWKSet, errors, jwtVerify } from 'jose';

// The issuer and resource come from server configuration. Never select signing keys from a request.
export function ticketApi({ issuer, resource, keys = createRemoteJWKSet(new URL('/api/oidc/jwks', issuer)) }) {
    const routes = new Map([
        ['GET /tickets', 'tickets:read'],
        ['POST /tickets', 'tickets:write'],
        ['GET /reports', 'reports:read']
    ]);

    return async function handle(request) {
        const route = `${request.method} ${new URL(request.url).pathname}`;
        const needed = routes.get(route);
        if (!needed) return new Response(null, { status: 404 });
        const bearer = request.headers.get('authorization')?.match(/^Bearer (\S+)$/i);
        const unauthorized = () => new Response(null, { status: 401, headers: { 'WWW-Authenticate': 'Bearer' } });
        if (!bearer) return unauthorized();

        let claims;
        try {
            const verified = await jwtVerify(bearer[1], keys, {
                issuer,
                audience: resource,
                algorithms: ['ES256'],
                typ: 'at+jwt',
                requiredClaims: ['sub', 'exp', 'iat', 'client_id', 'jti', 'workload']
            });
            claims = verified.payload;
        } catch (error) {
            if (error instanceof errors.JWKSTimeout || !(error instanceof errors.JOSEError)) {
                return new Response(null, { status: 503 });
            }
            return unauthorized();
        }

        if (claims.aud !== resource || !claims.sub || claims.client_id !== claims.sub ||
            typeof claims.workload?.iss !== 'string' || typeof claims.workload?.sub !== 'string') return unauthorized();

        // Correlate an API decision with the issuance event using claims.jti. Keep bearer tokens out of logs.
        const scopes = typeof claims.scope === 'string' ? claims.scope.split(' ') : [];
        if (!scopes.includes(needed)) {
            return new Response(null, { status: 403, headers: { 'WWW-Authenticate': `Bearer error="insufficient_scope", scope="${needed}"` } });
        }

        // Fixture data only. Check any record-level restrictions before accessing your own records.
        if (route === 'GET /tickets') return Response.json([{ id: 482, title: 'Where is my order?' }]);
        return Response.json({ allowed: true }, { status: request.method === 'POST' ? 201 : 200 });
    };
}
