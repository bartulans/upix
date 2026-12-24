#!/bin/sh
# Kept for compatibility: the logo injection now runs in Node (vite.config.js), no Python needed.
# Builds to source/dist. Use `npm run build:site` to also replace ../site.
set -e
cd "$(dirname "$0")"
npm run build
