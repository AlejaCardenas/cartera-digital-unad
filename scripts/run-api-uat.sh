#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
# shellcheck disable=SC1091
source "$ROOT/.demo-credentials.local"
API="${API:-http://127.0.0.1:18081}"
RUN_ID="${RUN_ID:-$(cat "$ROOT/docs/RUN_ID.txt" 2>/dev/null || date -u +UNAD-%Y%m%dT%H%M%SZ)}"
EV="$ROOT/evidence/$RUN_ID"
mkdir -p "$EV"/{02-sprint1,03-sprint2,04-sprint3,06-security,07-persistence,08-final}

login() { curl -sf -X POST "$API/api/auth/login" -H 'Content-Type: application/json' -d "{\"email\":\"$1\",\"password\":\"$2\"}"; }

echo "RUN_ID=$RUN_ID"
LOGIN=$(login "$VENDOR_A_EMAIL" "$VENDOR_A_PASSWORD")
TOKEN=$(python3 -c 'import sys,json; print(json.load(sys.stdin)["token"])' <<<"$LOGIN")
AUTH="Authorization: Bearer $TOKEN"
echo "$LOGIN" | sed -E 's/"token":"[^"]+"/"token":"***"/' > "$EV/02-sprint1/A1-login-ok.sanitized.json"

curl -sf -w "\nHTTP:%{http_code}\n" -X POST "$API/api/auth/login" -H 'Content-Type: application/json' \
  -d '{"email":"bad@example.test","password":"wrong"}' > "$EV/02-sprint1/A1-login-bad.json" || true

curl -sf -H "$AUTH" "$API/api/auth/me" > "$EV/02-sprint1/A1-me.json"
curl -s -w "\nHTTP:%{http_code}\n" "$API/api/clientes" > "$EV/06-security/unauth-clientes.txt" || true

CLI=$(curl -sf -X POST "$API/api/clientes" -H "$AUTH" -H 'Content-Type: application/json' \
  -d '{"identificacion":"9009009001","nombre":"Pedro","apellidos":"Ramírez","telefono":"3009998877","correo":"pedro.ramirez@example.test","direccion":"Calle Falsa 123"}')
echo "$CLI" > "$EV/02-sprint1/A2-create.json"
CID=$(python3 -c 'import sys,json; print(json.load(sys.stdin)["id"])' <<<"$CLI")

curl -s -w "\nHTTP:%{http_code}\n" -X POST "$API/api/clientes" -H "$AUTH" -H 'Content-Type: application/json' \
  -d '{"identificacion":"","nombre":"","apellidos":"","telefono":""}' > "$EV/02-sprint1/A2-invalid.json" || true
curl -s -w "\nHTTP:%{http_code}\n" -X POST "$API/api/clientes" -H "$AUTH" -H 'Content-Type: application/json' \
  -d '{"identificacion":"9009009001","nombre":"Pedro","apellidos":"Ramírez","telefono":"3009998877"}' > "$EV/02-sprint1/A2-duplicate.json" || true

curl -sf -H "$AUTH" "$API/api/clientes?q=Pedro" > "$EV/02-sprint1/A3-list.json"
curl -sf -H "$AUTH" "$API/api/clientes/$CID" > "$EV/02-sprint1/A3-detail.json"
LOGIN_B=$(login "$VENDOR_B_EMAIL" "$VENDOR_B_PASSWORD")
TOKEN_B=$(python3 -c 'import sys,json; print(json.load(sys.stdin)["token"])' <<<"$LOGIN_B")
curl -s -w "\nHTTP:%{http_code}\n" -H "Authorization: Bearer $TOKEN_B" "$API/api/clientes/$CID" > "$EV/06-security/A3-alien-cliente.txt" || true

SIM=$(curl -sf -X POST "$API/api/ventas/simular" -H "$AUTH" -H 'Content-Type: application/json' \
  -d "{\"clienteId\":\"$CID\",\"descripcion\":\"Televisor 55 demo\",\"valorTotal\":600000,\"numeroCuotas\":6,\"periodicidad\":\"MENSUAL\",\"fechaInicioPagos\":\"2026-12-20\"}")
echo "$SIM" > "$EV/03-sprint2/A4-simular.json"
VENTA=$(curl -sf -X POST "$API/api/ventas" -H "$AUTH" -H 'Content-Type: application/json' \
  -d "{\"clienteId\":\"$CID\",\"descripcion\":\"Televisor 55 demo\",\"valorTotal\":600000,\"numeroCuotas\":6,\"periodicidad\":\"MENSUAL\",\"fechaInicioPagos\":\"2026-12-20\"}")
echo "$VENTA" > "$EV/03-sprint2/A4-create.json"
VID=$(python3 -c 'import sys,json; print(json.load(sys.stdin)["id"])' <<<"$VENTA")

curl -sf -H "$AUTH" "$API/api/ventas" > "$EV/03-sprint2/A5-list.json"
curl -sf -H "$AUTH" "$API/api/ventas/$VID" > "$EV/03-sprint2/A5-detail.json"
curl -sf -H "$AUTH" "$API/api/ventas/$VID/cuotas" > "$EV/03-sprint2/A6-cuotas.json"

AB1=$(curl -sf -X POST "$API/api/ventas/$VID/abonos" -H "$AUTH" -H 'Content-Type: application/json' \
  -d '{"valor":100000,"medioPago":"EFECTIVO","fecha":"2026-12-05","referencia":"caja-1"}')
echo "$AB1" > "$EV/04-sprint3/A7-efectivo.json"
curl -sf -H "$AUTH" "$API/api/ventas/$VID" > "$EV/04-sprint3/A7-saldo-after-cash.json"

AB2=$(curl -sf -X POST "$API/api/ventas/$VID/abonos" -H "$AUTH" -H 'Content-Type: application/json' \
  -d '{"valor":50000,"medioPago":"TRANSFERENCIA","fecha":"2026-12-05","referencia":"TRX-50"}')
echo "$AB2" > "$EV/04-sprint3/A7-transfer-pendiente.json"
AB2ID=$(python3 -c 'import sys,json; print(json.load(sys.stdin)["id"])' <<<"$AB2")
curl -sf -H "$AUTH" "$API/api/ventas/$VID" > "$EV/04-sprint3/A7-saldo-after-pending.json"

LOGIN_A=$(login "$ADMIN_EMAIL" "$ADMIN_PASSWORD")
TOKEN_A=$(python3 -c 'import sys,json; print(json.load(sys.stdin)["token"])' <<<"$LOGIN_A")
AUTH_A="Authorization: Bearer $TOKEN_A"
curl -sf -H "$AUTH_A" "$API/api/admin/abonos" > "$EV/04-sprint3/A8-list.json"
curl -s -w "\nHTTP:%{http_code}\n" -H "$AUTH" "$API/api/admin/abonos" > "$EV/06-security/A8-vendor-forbidden.txt" || true
curl -sf -X PATCH -H "$AUTH_A" "$API/api/admin/abonos/$AB2ID/aprobar" > "$EV/04-sprint3/A8-aprobar.json"
curl -sf -H "$AUTH" "$API/api/ventas/$VID" > "$EV/04-sprint3/A8-saldo-final.json"

python3 - <<PY
import json
from pathlib import Path
ev=Path("$EV")
assert float(json.loads((ev/"03-sprint2/A4-simular.json").read_text())["sumaCuotas"])==600000
assert float(json.loads((ev/"04-sprint3/A7-saldo-after-cash.json").read_text())["saldoPendiente"])==500000
assert json.loads((ev/"04-sprint3/A7-transfer-pendiente.json").read_text())["estado"]=="PENDIENTE"
assert float(json.loads((ev/"04-sprint3/A7-saldo-after-pending.json").read_text())["saldoPendiente"])==500000
assert float(json.loads((ev/"04-sprint3/A8-saldo-final.json").read_text())["saldoPendiente"])==450000
print("ASSERTIONS_OK")
PY

echo "API UAT PASS -> $EV"
