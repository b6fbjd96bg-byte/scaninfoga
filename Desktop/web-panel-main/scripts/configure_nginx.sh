#!/bin/bash
set -euxo pipefail

NGINX_CONF="/etc/nginx/sites-available/web-panel.conf"

echo "=== Copying Nginx config ==="
sudo cp /home/ubuntu/web-panel/nginx/web-panel.conf $NGINX_CONF
sudo ln -sf $NGINX_CONF /etc/nginx/sites-enabled/web-panel.conf

echo "=== Testing Nginx config ==="
sudo nginx -t

echo "=== Reloading Nginx ==="
sudo systemctl reload nginx
