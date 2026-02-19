#!/bin/bash

echo "Stopping PM2 app..."
pm2 stop all || true
