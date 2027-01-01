import { generateKeyPair, SignJWT } from 'jose';
import { ticketApi } from './tickets.mjs';

export const issuer = 'https://demo.auth.example.com';
export const resource = 'https://api.example.com/support';

// Local fixture issuer only. The API verifier never needs signing credentials.
export async function fixture() {
    const { privateKey, publicKey } = await generateKeyPair('ES256');
    const handle = ticketApi({ issuer, resource, keys: publicKey });
    const token = (fields = {}, typ = 'at+jwt') => {
        const now = Math.floor(Date.now() / 1000);
        return new SignJWT({
            iss: issuer, aud: resource, sub: 'agent-42', client_id: 'agent-42', jti: crypto.randomUUID(),
            iat: now, exp: now + 300, scope: 'tickets:read',
            workload: { iss: 'https://agents.example.com', sub: 'triage' },
            ...fields
        }).setProtectedHeader({ alg: 'ES256', typ }).sign(privateKey);
    };
    const call = (method, path, bearer) => handle(new Request(new URL(path, resource), {
        method, headers: bearer ? { Authorization: `Bearer ${bearer}` } : {}
    }));
    return { token, call };
}
