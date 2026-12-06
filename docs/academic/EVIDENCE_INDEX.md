# Índice de evidencias — Cartera Digital UNAD

Evidencias **originales conservadas**. La corrida oficial de cierre funcional es `UNAD-20261206T152932Z`. Los ajustes de menú y datos demo viven en `UNAD-20261206T160500Z` (sin alterar la corrida previa).

## Corridas

| RUN_ID | Uso | Estado |
|--------|-----|--------|
| `UNAD-20261206T152932Z` | **Vigente** — UAT API 8/8 + E2E UI + póster | Oficial Fase 5 |
| `UNAD-20261206T160500Z` | Corrección menú + clientes demo | Complementaria |
| `UNAD-20261205T220856Z` | UAT API previa (referencia) | Histórica |
| `UNAD-20261205T220820Z` / `220650Z` / `220544Z` | Intentos previos | Histórica |

`docs/RUN_ID.txt` → `UNAD-20261206T152932Z`

---

## 1. Matriz de las ocho historias (UI + API)

Raíz UI: `evidence/UNAD-20261206T152932Z/05-e2e/`  
Raíz API: `evidence/UNAD-20261206T152932Z/02-sprint1/` … `04-sprint3/`

| Historia | Capturas / artefactos | Enlace relativo |
|----------|----------------------|-----------------|
| **SCRUM-1** Inicio de sesión | Login OK / error | [01-login.png](../../evidence/UNAD-20261206T152932Z/05-e2e/01-login.png), [02-login-error.png](../../evidence/UNAD-20261206T152932Z/05-e2e/02-login-error.png) · API `A1-*` |
| **SCRUM-2** Registro de clientes | Formulario | [04-cliente-form.png](../../evidence/UNAD-20261206T152932Z/05-e2e/04-cliente-form.png) · API `A2-*` |
| **SCRUM-3** Consulta de clientes | Listado | [05-clientes-list.png](../../evidence/UNAD-20261206T152932Z/05-e2e/05-clientes-list.png) · API `A3-*` |
| **SCRUM-4** Registro de ventas | Resumen + detalle | [06-venta-resumen.png](../../evidence/UNAD-20261206T152932Z/05-e2e/06-venta-resumen.png), [07-venta-detalle.png](../../evidence/UNAD-20261206T152932Z/05-e2e/07-venta-detalle.png) · API `A4-*` |
| **SCRUM-5** Consulta de saldos | Detalle / saldo 500 000 | [13-saldo-500000.png](../../evidence/UNAD-20261206T152932Z/05-e2e/13-saldo-500000.png) · API `A5-*` |
| **SCRUM-6** Consulta de cuotas | Tabla + overview | [08-cuotas.png](../../evidence/UNAD-20261206T152932Z/05-e2e/08-cuotas.png), [08b-cuotas-overview.png](../../evidence/UNAD-20261206T152932Z/05-e2e/08b-cuotas-overview.png) · API `A6-*` |
| **SCRUM-7** Registro de abonos | Confirmación, efectivo, pendiente | [09-abono-confirm.png](../../evidence/UNAD-20261206T152932Z/05-e2e/09-abono-confirm.png), [10-abono-efectivo-ok.png](../../evidence/UNAD-20261206T152932Z/05-e2e/10-abono-efectivo-ok.png), [11-abono-pendiente.png](../../evidence/UNAD-20261206T152932Z/05-e2e/11-abono-pendiente.png) · API `A7-*` |
| **SCRUM-8** Historial admin | Listado + aprobación | [15-admin-abonos.png](../../evidence/UNAD-20261206T152932Z/05-e2e/15-admin-abonos.png), [16-abono-aprobado.png](../../evidence/UNAD-20261206T152932Z/05-e2e/16-abono-aprobado.png) · [A8-admin-list.json](../../evidence/UNAD-20261206T152932Z/04-sprint3/A8-admin-list.json) |

Matriz tabular de aceptación: [`../testing/UAT_ACCEPTANCE_SCRUM.md`](../testing/UAT_ACCEPTANCE_SCRUM.md).

---

## 2. Informe de validación académica / TRL 4

| Documento | Ruta |
|-----------|------|
| Informe TRL 4 | [`TRL4_VALIDATION_REPORT.md`](TRL4_VALIDATION_REPORT.md) |
| Resumen de resultados | [`ACADEMIC_RESULTS_SUMMARY.md`](ACADEMIC_RESULTS_SUMMARY.md) |
| Informe consolidado | [`FINAL_CONSOLIDATED_REPORT.md`](FINAL_CONSOLIDATED_REPORT.md) |
| Resumen UAT JSON | [`../../evidence/UNAD-20261206T152932Z/08-final/uat-summary.json`](../../evidence/UNAD-20261206T152932Z/08-final/uat-summary.json) |
| Persistencia SQL | `evidence/UNAD-20261206T152932Z/07-persistence/` |
| Seguridad | `evidence/UNAD-20261206T152932Z/06-security/` |

---

## 3. Selección póster / menú actualizado

| Tema | Capturas |
|------|----------|
| Póster (corrida principal) | [`09-poster/`](../../evidence/UNAD-20261206T152932Z/09-poster/) — login, clientes, venta, cuotas, abono, historial admin |
| Menú + demo (complemento) | [`UNAD-20261206T160500Z/09-poster/`](../../evidence/UNAD-20261206T160500Z/09-poster/), [`10-menu-fix/`](../../evidence/UNAD-20261206T160500Z/10-menu-fix/) |

---

## 4. Estructura de carpetas (RUN_ID vigente)

| Carpeta | Contenido |
|---------|-----------|
| `00-preflight/` | Comprobaciones previas |
| `01-environment/` | Versiones del entorno |
| `02-sprint1/` | HU-A1…A3 (JSON API) |
| `03-sprint2/` | HU-A4…A6 |
| `04-sprint3/` | HU-A7…A8 + RN-08 |
| `05-e2e/` | 17 PNG Playwright |
| `06-security/` | Pruebas de seguridad |
| `07-persistence/` | Verificación SQL |
| `08-final/` | `uat-summary.json`, logs |
| `09-poster/` | Selección para póster |

---

## 5. Reglas de publicación

- No subir `.env`, `.demo-credentials.local`, tokens JWT sin redactar ni PDFs con datos personales del grupo.
- Los JSON de login usan `A1-login-ok.sanitized.json` (token `***`).
- MP4 de demo opcionales y gitignored (`evidence/**/*.mp4`).

## 6. Regenerar evidencias API

```bash
export RUN_ID=UNAD-$(date -u +%Y%m%dT%H%M%SZ)
echo "$RUN_ID" > docs/RUN_ID.txt
# Cargar .demo-credentials.local en el entorno
python3 scripts/run-api-uat.py
```
