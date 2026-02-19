#!/bin/bash
set -euxo pipefail

echo "=== Installing Nginx ==="
if ! command -v nginx >/dev/null 2>&1; then
  sudo apt-get update -y
  sudo apt-get install -y nginx
fi

echo "=== Enabling & starting Nginx ==="
sudo systemctl enable nginx
sudo systemctl start nginx
