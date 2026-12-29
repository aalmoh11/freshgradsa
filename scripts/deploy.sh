#!/usr/bin/env bash
# Runs on the server every 2 minutes. Deploys the newest commit that passed CI.
set -euo pipefail

main() {
  cd "$HOME/moaskarak"

  local api="https://api.github.com/repos/aalmoh11/freshgradsa/actions/workflows/ci.yml/runs"
  local passed deployed
  passed=$(curl -fsSL "$api?branch=main&event=push&status=success&per_page=1" | jq -r '.workflow_runs[0].head_sha // empty')
  deployed=$(cat "$HOME/deployed-commit" 2>/dev/null || true)

  if [ -z "$passed" ] || [ "$passed" = "$deployed" ]; then
    exit 0
  fi

  echo "$(date) Deploying $passed"
  git fetch origin main
  git checkout --quiet --detach "$passed"
  docker compose up --build -d
  timeout 60 bash -c 'until docker compose exec -T web wget -qO /dev/null http://127.0.0.1/api/programs; do sleep 2; done'
  echo "$passed" > "$HOME/deployed-commit"
  docker image prune -f
  echo "$(date) Done"
}

main