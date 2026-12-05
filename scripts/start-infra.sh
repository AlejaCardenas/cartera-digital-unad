#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
set -a; source .env; set +a
docker compose up -d
echo "PostgreSQL académico en 127.0.0.1:15433"
