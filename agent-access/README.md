# One agent, three routes

A support agent has five minutes to read tickets. Try the same bearer token on a write route and on the reports API.

Run this from `agent-access` with Node 22 or later.

```sh
npm ci
npm start
npm test
```

| Request | Credential | Expected |
| --- | --- | --- |
| GET /tickets | tickets:read | 200 |
| POST /tickets | same token | 403 |
| GET /reports | same token | 403 |
| GET /tickets | token for another API | 401 |
| GET /tickets | expired token | 401 |
| POST /tickets | tickets:write | 201 |

The demo uses in-memory HTTP requests, a key pair generated for this run, and fictional records. It never contacts a tenant. [fixture.mjs](./fixture.mjs) issues test tokens only. Keep it out of a deployed API.

## Use a Claxx Auth issuer

A platform admin registers the trusted workload issuer, its signing keys and a rule for your resource. The agent platform exchanges its signed Workload Authorization Grant at the tenant’s token endpoint. Send the resulting access token to your API. See the [agent guide](https://auth.claxx.gg/docs/integrations/agent-access).

In a Fetch-compatible server, create the handler once. Set both URLs in trusted configuration and replace the sample record handlers with your own authorization and storage logic.

```js
import { ticketApi } from './tickets.mjs';

const handle = ticketApi({
    issuer: 'https://your-tenant.auth.claxx.gg',
    resource: 'https://api.example.com/support'
});

export default { fetch: handle };
```

[tickets.mjs](./tickets.mjs) fetches public keys from the configured issuer. It verifies the ES256 signature, token type, tenant, exact audience and expiry before checking the route’s scope. The tenant check matters because tenants can share signing keys. For an audit trail, record the verified `jti`, route and decision. Never log the bearer token.
