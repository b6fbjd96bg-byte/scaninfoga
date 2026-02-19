#!/bin/bash
set -euxo pipefail

APP_DIR="/home/ubuntu/web-panel"
DEPLOY_USER="ubuntu"

echo "=== Fixing ownership for $DEPLOY_USER ==="
sudo chown -R $DEPLOY_USER:$DEPLOY_USER "$APP_DIR"

echo "=== Ensuring PM2 is installed ==="
if ! command -v pm2 >/dev/null 2>&1; then
  sudo npm install -g pm2 --unsafe-perm
fi

echo "=== install_dependencies.sh complete (no npm install, no build) ==="
