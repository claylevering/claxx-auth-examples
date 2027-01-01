import assert from 'node:assert/strict';
import test from 'node:test';
import { fixture, resource } from './fixture.mjs';

test('the same verified token can read tickets, cannot create them and cannot read reports', async () => {
    const { token, call } = await fixture();
    const reader = await token();
    assert.equal((await call('GET', '/tickets', reader)).status, 200);
    assert.equal((await call('POST', '/tickets', reader)).status, 403);
    assert.equal((await call('GET', '/reports', reader)).status, 403);
    assert.equal((await call('GET', '/tickets', await token({ scope: 'tickets:read-all' }))).status, 403);
    assert.equal((await call('POST', '/tickets', await token({ scope: 'tickets:read tickets:write' }))).status, 201);
    assert.equal((await call('DELETE', '/tickets', reader)).status, 404);
});

test('refuse invalid proof before checking scope, including another tenant using the same signing key', async () => {
    const { token, call } = await fixture();
    const other = await fixture();
    for (const proof of [undefined, 'malformed', await other.token(), await token({}, 'JWT'),
        await token({ iss: 'https://other.auth.example.com' }), await token({ aud: resource + '/other' }),
        await token({ aud: [resource, resource + '/other'] }), await token({ exp: undefined }),
        await token({ exp: 1 }), await token({ workload: null }), await token({ client_id: 'someone-else' })]) {
        assert.equal((await call('GET', '/tickets', proof)).status, 401);
    }
});
