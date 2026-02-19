#!/bin/bash
set -euxo pipefail

APP_DIR="/home/ubuntu/web-panel"

cd "$APP_DIR"

echo "=== Starting Next.js app with PM2 ==="
pm2 delete nextjs-app || true
pm2 start ecosystem.config.js
pm2 save
