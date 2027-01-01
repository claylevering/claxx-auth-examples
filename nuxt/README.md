# Release desk

A Nuxt 4 workspace with one reviewer. The release queue is sample data. Authentication uses your own Claxx Auth tenant with authorization code, PKCE and private key client authentication.

## Run it locally

1. [Create a tenant](https://auth.claxx.gg/start) and register a web application under **Clients → Add Client**. Use `http://localhost:3000/auth/callback` as the redirect URI and `http://localhost:3000/` as the post-logout redirect URI. Keep the application slug and download the integration guide when the private key is shown.
2. With Node.js 24, run the following from this directory.

```sh
npm ci
cp .env.example .env
openssl rand -base64 32
```

3. Paste the four `CLAXXAUTH_*` settings from the guide into `.env`. Keep the quotes and line breaks in the private key. Set `NUXT_CLAXX_AUTH_HOSTED_LOGIN_SLUG` to the full app slug, `CLAXXAUTH_SESSION_PASSWORD` to the random value from step 2, and `NUXT_MEMBER_EMAIL` to your verified address.
4. Run `npm run dev` and open [the desk](http://localhost:3000/desk). After sign-in, the page shows a release queue. For a local production build use `npm run build` followed by `npm start`.

Keep the integration guide and secrets out of Git. For a hosted deployment, register separate HTTPS callbacks and supply secrets at runtime. See the [configuration guide](https://auth.claxx.gg/docs/integrations/nuxt).

## Verify the boundary

- Run `curl -i http://localhost:3000/api/releases` without cookies. Expect HTTP 401. The signed-in browser should see three releases.
- Sign out. Change the member address in `.env`, restart, and sign in again with the original account. Expect a refusal.
- Run `npm run typecheck` and `npm run build` to check the app without credentials.

[The membership hook](server/plugins/membership.ts) admits one verified email. [The desk page](app/pages/desk.vue) uses the auth middleware. [The API](server/api/releases.get.ts) checks the session and current membership separately. For a team, replace this one-member policy with a database lookup keyed by issuer and pairwise subject and fetch only the rows that member can read.
