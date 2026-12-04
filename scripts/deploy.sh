#!/usr/bin/env bash
# Ubuntu/Linux remote entry point. Run as the same unprivileged account as PM2.
set -euo pipefail
umask 077

revision="${1:?Expected commit SHA}"
app_port="${2:-3000}"
[[ "$revision" =~ ^[a-f0-9]{40}$ ]] || { echo 'Invalid revision'; exit 1; }
[[ "$app_port" =~ ^[0-9]+$ ]] && (( app_port > 0 && app_port <= 65535 )) || { echo 'Invalid application port'; exit 1; }

deploy_root="${NETO_DEPLOY_ROOT:-$HOME/netollc.com}"
mkdir -p "$deploy_root/releases" "$deploy_root/shared"
# A second deploy process (including manual runs) cannot race activation.
exec 9> "$deploy_root/deploy.lock"
flock -n 9 || { echo 'Another website deployment is in progress'; exit 1; }

test -s "$deploy_root/shared/.env.production" || {
  echo "Create $deploy_root/shared/.env.production using .env.example before deploying."
  exit 1
}
chmod 600 "$deploy_root/shared/.env.production"

# Support either a system-wide Node 22 installation or the account's existing nvm.
if ! command -v node >/dev/null || [[ "$(node --version)" != v22.* ]]; then
  export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
  test -s "$NVM_DIR/nvm.sh" || { echo 'Install Node.js 22 (system or nvm) first'; exit 1; }
  # nvm is not nounset-safe on all versions.
  set +u
  . "$NVM_DIR/nvm.sh" --no-use
  nvm use 22
  set -u
fi
[[ "$(node --version)" == v22.* ]] || { echo 'Node.js 22 is required'; exit 1; }
command -v pm2 >/dev/null || { echo 'Install PM2 under the deployment account first'; exit 1; }
command -v curl >/dev/null
# PM2 can start a long-lived daemon. Do not let it inherit the deployment lock.
pm2() { command pm2 "$@" 9>&-; }

archive="$deploy_root/incoming/$revision.tar.gz"
test -s "$archive" || { echo 'Release archive is missing'; exit 1; }
release="$deploy_root/releases/$revision-$(date +%s)-$$"
mkdir "$release"
tar -xzf "$archive" -C "$release"
ln -s "$deploy_root/shared/.env.production" "$release/.env.production"

cd "$release"
# Build tools (TypeScript/Tailwind) are needed here even though runtime is production.
npm ci --include=dev
NODE_ENV=production npm run build
npm prune --omit=dev

authored_previous=""
if [[ -L "$deploy_root/current" ]]; then
  authored_previous="$(readlink -f "$deploy_root/current")"
elif [[ -e "$deploy_root/current" ]]; then
  echo 'current must be a managed symlink; refusing to replace an existing directory'
  exit 1
fi

# PM2 uses stable current paths, so the same process can start the new release or roll back.
export NETO_APP_DIR="$deploy_root/current"
export NETO_DEPLOY_PORT="$app_port"
activated=false
rollback() {
  status=$?
  trap - EXIT
  if [[ "$activated" == true && "$status" -ne 0 ]]; then
    echo 'New release failed. Restoring the previous website release.'
    if [[ -n "$authored_previous" ]]; then
      ln -s "$authored_previous" "$deploy_root/current.rollback.$$"
      mv -Tf "$deploy_root/current.rollback.$$" "$deploy_root/current"
      pm2 startOrReload "$deploy_root/current/ecosystem.config.cjs" --update-env || true
      pm2 save || true
    else
      pm2 delete netollc-web || true
      rm -f "$deploy_root/current"
      echo 'No previous release exists; the first deployment failed.'
    fi
  fi
  exit "$status"
}
trap rollback EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
trap 'exit 129' HUP
ln -s "$release" "$deploy_root/current.next.$$"
mv -Tf "$deploy_root/current.next.$$" "$deploy_root/current"
activated=true
pm2 startOrReload "$deploy_root/current/ecosystem.config.cjs" --update-env

healthy=false
for attempt in {1..30}; do
  if curl --fail --silent --output /dev/null --max-time 3 "http://127.0.0.1:$app_port/"; then
    healthy=true
    break
  fi
  sleep 2
done
[[ "$healthy" == true ]] || { echo 'Website did not pass its HTTP health check'; exit 1; }
pm2 save
rm -f "$archive"
echo "Deployed Neto LLC revision $revision on localhost:$app_port"
# Releases are retained for manual rollback; review disk usage and prune old ones deliberately.
