# GitHub Actions → SSH → PM2

The workflow is `.github/workflows/deploy.yml`. Pushes to **master** validate, build, test and deploy. Pull requests targeting master validate and test without SSH credentials or deployment. Manual runs deploy only when run from master. Change both branch filters and deployment conditions if your actual default branch is `main`.

## GitHub repository settings

Add these under Settings → Secrets and variables → Actions:

| Type | Name | Value |
| --- | --- | --- |
| Secret | `SSH_HOST` | Your server IP/hostname |
| Secret | `SSH_USERNAME` | Unprivileged deployment user |
| Secret | `SSH_PRIVATE_KEY` | Private key authorized for that user |
| Secret | `SSH_KNOWN_HOSTS` | Verified SSH host public key line(s) |
| Secret, optional | `SSH_PORT` | Default `22` |
| Variable, optional | `DEPLOY_PORT` | Default `3000`; must match Nginx upstream |

Obtain the host public key through a trusted server console or compare its fingerprint through an independent trusted channel. Store the corresponding `known_hosts` line in `SSH_KNOWN_HOSTS`. For a nonstandard port the host field is `[hostname]:port`. Do not disable host-key verification. No Resend/Redis secrets belong in the workflow.

## One-time server setup

Requires Ubuntu/Linux, Bash, OpenSSH/SFTP, curl, tar, `flock` (util-linux), Node **22**, npm, and PM2. Existing nvm installations are supported. Install PM2 under the same deployment account/Node version used by this application:

```sh
nvm use 22
npm install -g pm2
mkdir -p "$HOME/netollc.com/shared"
chmod 700 "$HOME/netollc.com/shared"
nano "$HOME/netollc.com/shared/.env.production"
chmod 600 "$HOME/netollc.com/shared/.env.production"
```

Copy the keys from `.env.example` into this server-only file. Set `SITE_URL=https://netollc.com` (or your exact canonical origin), then the Resend, Redis and salt values. It must be nonempty before deployment. The website can run without working contact credentials, but inquiry submissions return unavailable until all delivery settings are supplied. Next loads this file during build/runtime; do not `source` it as a shell script. Do not set `PORT` there: set the GitHub `DEPLOY_PORT` variable instead, and update the proxy accordingly.

Allow the deployment SSH key in this account's `authorized_keys`. The account needs write access to its own deployment directory; no CI sudo access is needed. Ensure build-time outbound access to npm and Google Fonts and enough RAM/disk for a Next build while the current release remains running.

After the first successful deployment:

```sh
pm2 startup
# Run the exact privileged command printed by PM2 once to enable boot startup.
pm2 save
pm2 status netollc-web
```

The server directory is:

```text
~/netollc.com/
  shared/.env.production     # persistent, never uploaded from GitHub
  incoming/                  # source archives
  releases/<sha>-<run>/       # isolated installs/builds
  current -> releases/...    # active website
```

The SSH steps upload an explicit source/config allowlist. Each release installs dev dependencies to compile TypeScript/Tailwind, builds, then prunes dev dependencies. PM2 process **netollc-web** runs Next on **127.0.0.1:3000**. The prior app stays running during installation/build. Activation restarts a single fork process; brief downtime is possible. Failed build leaves the active release untouched; failed activation/HTTP health check switches back to the previous release. A failed first release has nothing to roll back to. This is not a blue/green or zero-downtime system.

## Nginx, HTTPS and trusted client IPs

Adapt `deploy/nginx.conf.example` to your existing server configuration, then test/reload Nginx and configure TLS using your normal server process. The example is an HTTP starting point, not a finished TLS configuration. Redirect www to your chosen canonical origin and redirect HTTP to HTTPS once certificates are installed. Keep port 3000 private.

The example overwrites `X-Forwarded-For` and clears spoofed `X-Vercel-Forwarded-For`. This matters because the contact handler uses these headers for rate limiting. If behind Cloudflare or another proxy, configure trusted real-IP handling in Nginx before using `$remote_addr` as the client identifier.

## Verify and recover

```sh
pm2 logs netollc-web --lines 50
curl -f http://127.0.0.1:3000/
```

Also verify the public HTTPS domain, images, contact delivery and rate limiting. The deployment health check checks HTTP availability only; it does not send emails or certify DNS/TLS. Release directories are retained for rollback and should be pruned deliberately after verification to avoid disk exhaustion. Old clients may need a reload after switching builds.

To roll back manually, select a real existing release and atomically replace the current symlink, then restart with the same port (commands below show placeholders):

```sh
ln -s "$HOME/netollc.com/releases/RELEASE_TO_RESTORE" "$HOME/netollc.com/current.manual"
mv -Tf "$HOME/netollc.com/current.manual" "$HOME/netollc.com/current"
NETO_APP_DIR="$HOME/netollc.com/current" NETO_DEPLOY_PORT=3000 \
  pm2 startOrReload "$HOME/netollc.com/current/ecosystem.config.cjs" --update-env
pm2 save
```

The workflow has not been run on GitHub or your server from this workspace. This folder is not yet a Git checkout; commit/push the project to your intended repository after adding the required GitHub settings and server configuration.

## Local validation performed

- Workflow YAML parsed; master/PR/manual triggers, deployment-step guards and concurrency checked.
- Bash syntax and PM2 config syntax/configured paths validated.
- Lint, TypeScript and formatting checks passed.
- Four isolated deployment simulations passed: successful activation, failed build preserving the current release, failed health check restoring a previous release, and failed first deployment removing the unsuccessful activation. npm/PM2/network and Linux-specific commands were mocked on the macOS workspace; these simulations do not establish live SSH, Linux locking, PM2 or server health behavior.
- The new GitHub runner/Node 22 workflow and real remote deployment remain unexecuted until the repository is pushed and the server/secrets are configured.
