# Preview redirects with GitHub Actions

Copy [claxx-previews.yml](./claxx-previews.yml) into `.github/workflows/claxx-previews.yml` on `main`. The job uses a GitHub OpenID Connect token for one operation. It never checks out a pull request.

1. Create an active confidential preview application in Claxx Auth. Keep production credentials separate. In **GitHub Actions previews**, enter `owner/repo`, the repository ID from `gh api repos/OWNER/REPO --jq .id`, and a domain you control such as `preview.example.com`.
2. Set the GitHub Actions repository variables `CLAXXAUTH_ISSUER` (your tenant origin) and `CLAXXAUTH_PREVIEW_CLIENT_ID` (the preview application ID). No admin key is needed.
3. Deploy trusted previews at `https://pr-N.preview.example.com` with the application key on the preview server only. The workflow manages redirects. Your deploy system provides DNS, TLS and the app.
4. Open a same-repository PR to `main`. Check for its two addresses in the client settings. Close the PR and check that they are gone. For a long review, run the workflow manually on `main` with `add` before seven days elapse.

The job checks the published CLI against a pinned SHA-256 digest before it runs. Review the version and digest together when upgrading.

Only allow trusted collaborators to change this workflow, its configuration and the code deployed with preview credentials. Never add a checkout of pull request code, PR scripts or build artifacts to this job. Keep the preview domain under your control through removal or expiry.

[Full setup and troubleshooting](https://auth.claxx.gg/docs/integrations/github-actions) · [Published CLI and MCP server](https://github.com/claylevering/claxx-auth-examples/releases/tag/cli-v0.2.0)
