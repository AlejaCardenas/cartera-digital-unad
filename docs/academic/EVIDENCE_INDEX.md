# Índice de evidencias — RUN_ID `UNAD-20261205T220856Z`

Raíz: `evidence/UNAD-20261205T220856Z/`

| Carpeta | Contenido | Uso académico |
|---------|-----------|---------------|
| `02-sprint1/` | HU-A1, A2, A3 JSON | Sprint 1 / auth / clientes |
| `03-sprint2/` | HU-A4, A5, A6 JSON | Ventas y cuotas |
| `04-sprint3/` | HU-A7, A8 JSON | Abonos y admin |
| `05-e2e/` | *(vacío — pendiente)* | Capturas Playwright |
| `06-security/` | TXT/JSON seguridad | Informe seguridad |
| `07-persistence/` | `cuotas.sql.txt`, `abonos.sql.txt`, `venta-final.sql.txt` | TRL4 persistencia |
| `08-final/` | `uat-summary.json`, `api-uat-console.log`, `unit-tests.log` | Cierre y veredicto |

## Archivos destacados

| Archivo | Descripción |
|---------|-------------|
| `08-final/uat-summary.json` | Resumen PASS 8 HU + saldo final 450000 |
| `04-sprint3/A8-saldo-final.json` | Saldo tras aprobación |
| `04-sprint3/A6-cuotas-after-abonos.json` | Estados de cuotas API |
| `07-persistence/cuotas.sql.txt` | Verificación SQL cuotas |
| `02-sprint1/A1-login-ok.sanitized.json` | Login con token redactado |

## Corrida anterior (referencia)

`evidence/UNAD-20261205T220820Z/` — pre-retry; documentación oficial usa **220856Z** (`docs/RUN_ID.txt`).

## Reglas de publicación

- No subir `.demo-credentials.local` ni `.env`
- No incluir tokens JWT sin redactar
- MP4 de demo opcional y gitignored

## Regenerar evidencias

```bash
export RUN_ID=UNAD-$(date -u +%Y%m%dT%H%M%SZ)
echo "$RUN_ID" > docs/RUN_ID.txt
python3 scripts/run-api-uat.py
cd backend && mvn test  # archivar log en evidence/<RUN_ID>/08-final/
```