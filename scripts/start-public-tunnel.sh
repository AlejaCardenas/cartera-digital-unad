#!/usr/bin/env bash
# Túnel público temporal (Cloudflare Quick Tunnel) — solo cartera-digital-unad.
# Expone el portal (18200). La API se alcanza vía proxy same-origin /api → 18081.
# PostgreSQL (15433) NO se publica.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
mkdir -p infrastructure/logs infrastructure/tunnel

CLOUDFLARED=""
if [[ -x "$ROOT/infrastructure/bin/cloudflared" ]]; then
  CLOUDFLARED="$ROOT/infrastructure/bin/cloudflared"
elif command -v cloudflared >/dev/null 2>&1; then
  CLOUDFLARED="$(command -v cloudflared)"
else
  echo "ERROR: cloudflared no encontrado. Coloque el binario en infrastructure/bin/cloudflared" >&2
  echo "  curl -fsSL -o /tmp/cf.tgz https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-darwin-arm64.tgz" >&2
  echo "  tar -xzf /tmp/cf.tgz -C infrastructure/bin && chmod +x infrastructure/bin/cloudflared" >&2
  exit 1
fi
echo "Usando cloudflared: $CLOUDFLARED"

set -a
# shellcheck disable=SC1091
source "$ROOT/.env"
set +a

export JAVA_HOME="${JAVA_HOME:-/opt/homebrew/Cellar/openjdk@21/21.0.10/libexec/openjdk.jdk/Contents/Home}"
# Node 20+ requerido por Angular 20 (preferir nvm si existe)
if [[ -d "$HOME/.nvm/versions/node/v20.19.5/bin" ]]; then
  export PATH="$HOME/.nvm/versions/node/v20.19.5/bin:$JAVA_HOME/bin:/usr/local/bin:/opt/homebrew/bin:$PATH"
elif [[ -d "$HOME/.nvm/versions/node/v22.20.0/bin" ]]; then
  export PATH="$HOME/.nvm/versions/node/v22.20.0/bin:$JAVA_HOME/bin:/usr/local/bin:/opt/homebrew/bin:$PATH"
else
  export PATH="$JAVA_HOME/bin:/usr/local/bin:/opt/homebrew/bin:$PATH"
fi

echo "==> Infra PostgreSQL local (sin exponer al túnel)"
"$ROOT/scripts/start-infra.sh"

echo "==> Backend académico en 127.0.0.1:18081"
backend_code="$(curl -s -o /dev/null -w '%{http_code}' -X POST "http://127.0.0.1:18081/api/auth/login" \
  -H 'Content-Type: application/json' \
  -d '{"email":"probe@example.test","password":"x"}' || true)"
if [[ "$backend_code" == "000" || -z "$backend_code" ]]; then
  if [[ ! -f "$ROOT/backend/target/cartera-digital-unad-0.1.0-SNAPSHOT.jar" ]]; then
    (cd "$ROOT/backend" && mvn -q -DskipTests package)
  fi
  nohup java -jar "$ROOT/backend/target/cartera-digital-unad-0.1.0-SNAPSHOT.jar" \
    >"$ROOT/infrastructure/logs/backend-tunnel.log" 2>&1 &
  echo $! >"$ROOT/infrastructure/tunnel/backend.pid"
  echo "Backend PID $(cat "$ROOT/infrastructure/tunnel/backend.pid")"
  for _ in $(seq 1 40); do
    backend_code="$(curl -s -o /dev/null -w '%{http_code}' -X POST "http://127.0.0.1:18081/api/auth/login" \
      -H 'Content-Type: application/json' \
      -d '{"email":"probe@example.test","password":"x"}' || true)"
    if [[ "$backend_code" != "000" && -n "$backend_code" ]]; then
      break
    fi
    sleep 1
  done
fi
echo "Backend HTTP login probe: ${backend_code:-n/a}"

echo "==> Frontend modo túnel (proxy /api → backend)"
# Liberar 18200 si hay un ng serve previo sin proxy
if lsof -nP -iTCP:18200 -sTCP:LISTEN >/dev/null 2>&1; then
  echo "Deteniendo proceso previo en 18200 para reiniciar con proxy…"
  lsof -tiTCP:18200 | xargs kill 2>/dev/null || true
  sleep 2
fi
nohup npm --prefix "$ROOT/frontend" run start:tunnel \
  >"$ROOT/infrastructure/logs/frontend-tunnel.log" 2>&1 &
echo $! >"$ROOT/infrastructure/tunnel/frontend.pid"
disown || true
echo "Frontend PID $(cat "$ROOT/infrastructure/tunnel/frontend.pid")"

for i in $(seq 1 90); do
  if curl -sf -o /dev/null "http://127.0.0.1:18200/login"; then
    break
  fi
  sleep 1
done
if ! curl -sf -o /dev/null "http://127.0.0.1:18200/login"; then
  echo "ERROR: frontend no respondió en :18200 (ver infrastructure/logs/frontend-tunnel.log)" >&2
  exit 1
fi
# Comprobar proxy local /api antes de publicar
proxy_code="$(curl -s -o /dev/null -w '%{http_code}' -X POST "http://127.0.0.1:18200/api/auth/login" \
  -H 'Content-Type: application/json' \
  -d '{"email":"probe@example.test","password":"x"}' || true)"
if [[ "$proxy_code" == "000" || -z "$proxy_code" ]]; then
  echo "ERROR: el proxy /api no alcanza el backend" >&2
  exit 1
fi
echo "Proxy /api login probe: $proxy_code"

echo "==> Cloudflare Quick Tunnel (trycloudflare.com)"
: >"$ROOT/infrastructure/logs/cloudflared.log"
nohup "$CLOUDFLARED" tunnel --url "http://127.0.0.1:18200" --no-autoupdate \
  >"$ROOT/infrastructure/logs/cloudflared.log" 2>&1 &
echo $! >"$ROOT/infrastructure/tunnel/cloudflared.pid"
disown || true
echo "cloudflared PID $(cat "$ROOT/infrastructure/tunnel/cloudflared.pid")"

PUBLIC_URL=""
for i in $(seq 1 45); do
  PUBLIC_URL="$(grep -Eo 'https://[a-zA-Z0-9.-]+\.trycloudflare\.com' "$ROOT/infrastructure/logs/cloudflared.log" | tail -1 || true)"
  if [[ -n "$PUBLIC_URL" ]]; then
    break
  fi
  sleep 1
done

if [[ -z "$PUBLIC_URL" ]]; then
  echo "ERROR: no se obtuvo URL trycloudflare.com. Revise infrastructure/logs/cloudflared.log" >&2
  exit 1
fi

cat >"$ROOT/infrastructure/tunnel/public-url.txt" <<EOF
${PUBLIC_URL}
EOF

# Credenciales solo desde archivo local gitignored (no hardcodear secretos de demo expuesta)
CREDS_FILE="$ROOT/.demo-credentials.local"
VENDOR_EMAIL="vendedor.a@example.test"
ADMIN_EMAIL="admin.unad@example.test"
VENDOR_PASS="(definir en .demo-credentials.local)"
ADMIN_PASS="(definir en .demo-credentials.local)"
if [[ -f "$CREDS_FILE" ]]; then
  # shellcheck disable=SC1090
  set -a
  # shell-style KEY='value' lines
  # shellcheck source=/dev/null
  source <(sed -E "s/^([A-Z0-9_]+)='(.*)'$/\\1=\"\\2\"/" "$CREDS_FILE")
  set +a
  VENDOR_EMAIL="${VENDOR_A_EMAIL:-$VENDOR_EMAIL}"
  ADMIN_EMAIL="${ADMIN_EMAIL:-$ADMIN_EMAIL}"
  VENDOR_PASS="${VENDOR_A_PASSWORD:-$VENDOR_PASS}"
  ADMIN_PASS="${ADMIN_PASSWORD:-$ADMIN_PASS}"
fi

cat >"$ROOT/infrastructure/tunnel/DEMO_PUBLIC.md" <<EOF
# Acceso público temporal — Cartera Digital UNAD

**Enlace del portal:** ${PUBLIC_URL}/login

## Credenciales ficticias de demostración

| Rol | Correo | Contraseña |
|-----|--------|------------|
| Vendedor | \`${VENDOR_EMAIL}\` | \`${VENDOR_PASS}\` |
| Comerciante/Administrador | \`${ADMIN_EMAIL}\` | \`${ADMIN_PASS}\` |

Solo datos de prueba académica. No usar en producción. El archivo DEMO_PUBLIC.md es local/gitignored.

## Qué queda expuesto

- Portal web + API vía mismo origen (\`/api\` proxy local).
- **No** se publica PostgreSQL ni el puerto 18081/15433.

## Mantener / detener

\`\`\`bash
# Ver URL actual
cat infrastructure/tunnel/public-url.txt

# Detener túnel y front/back iniciados por este script
./scripts/stop-public-tunnel.sh
\`\`\`

La URL de Quick Tunnel cambia cada vez que reinicia el túnel.
EOF

echo
echo "=============================================="
echo "PORTAL PÚBLICO: ${PUBLIC_URL}/login"
echo "Detalle: infrastructure/tunnel/DEMO_PUBLIC.md"
echo "Detener: ./scripts/stop-public-tunnel.sh"
echo "=============================================="
