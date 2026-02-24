#!/usr/bin/env bash
set -euo pipefail

npm install
cp apps/frontend/.env.example apps/frontend/.env.local || true
cp apps/backend/.env.example apps/backend/.env || true

echo "Proyecto inicializado."
