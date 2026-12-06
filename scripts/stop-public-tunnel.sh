#!/usr/bin/env bash
# Detiene el túnel Cloudflare y los procesos front/back iniciados para la demo pública.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TUN="$ROOT/infrastructure/tunnel"

stop_pidfile() {
  local file="$1"
  local label="$2"
  if [[ -f "$file" ]]; then
    local pid
    pid="$(cat "$file" || true)"
    if [[ -n "${pid:-}" ]] && kill -0 "$pid" 2>/dev/null; then
      echo "Deteniendo $label (PID $pid)…"
      kill "$pid" 2>/dev/null || true
      sleep 1
      kill -9 "$pid" 2>/dev/null || true
    fi
    rm -f "$file"
  fi
}

stop_pidfile "$TUN/cloudflared.pid" "cloudflared"
stop_pidfile "$TUN/frontend.pid" "frontend tunnel"
stop_pidfile "$TUN/backend.pid" "backend (si lo inició el túnel)"

# Por si quedaron procesos huérfanos del quick tunnel / ng serve
pkill -f 'cloudflared tunnel --url http://127.0.0.1:18200' 2>/dev/null || true
if lsof -nP -iTCP:18200 -sTCP:LISTEN >/dev/null 2>&1; then
  echo "Liberando puerto 18200…"
  lsof -tiTCP:18200 | xargs kill 2>/dev/null || true
  sleep 1
  lsof -tiTCP:18200 | xargs kill -9 2>/dev/null || true
fi

if [[ -f "$TUN/public-url.txt" ]]; then
  echo "Última URL (ya no válida tras detener): $(cat "$TUN/public-url.txt")"
  rm -f "$TUN/public-url.txt"
fi

echo "Túnel público detenido. PostgreSQL local no se toca (use ./scripts/stop-infra.sh si desea apagarlo)."
echo "Para desarrollo local sin túnel: ./scripts/start-frontend.sh (modo development habitual)."
