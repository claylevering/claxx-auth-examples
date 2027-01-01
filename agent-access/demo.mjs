import assert from 'node:assert/strict';
import { fixture } from './fixture.mjs';

const { token, call } = await fixture();
const reader = await token();
for (const [method, path, proof, expected, explanation] of [
    ['GET', '/tickets', reader, 200, 'tickets:read'],
    ['POST', '/tickets', reader, 403, 'missing tickets:write'],
    ['GET', '/reports', reader, 403, 'missing reports:read'],
    ['GET', '/tickets', await token({ aud: 'https://api.example.com/billing' }), 401, 'wrong API'],
    ['GET', '/tickets', await token({ exp: 1 }), 401, 'expired'],
    ['POST', '/tickets', await token({ scope: 'tickets:write' }), 201, 'tickets:write']
]) {
    const response = await call(method, path, proof);
    assert.equal(response.status, expected);
    console.log(`${response.status}  ${method} ${path}  (${explanation})`);
}
