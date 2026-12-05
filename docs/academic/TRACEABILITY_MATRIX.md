# Matriz de trazabilidad — Requisitos ↔ Implementación ↔ Pruebas

**RUN_ID:** `UNAD-20261205T220856Z`

| HU | Requisito / historia | Reglas negocio | API / componente | Prueba | Evidencia | Estado |
|----|----------------------|----------------|------------------|--------|-----------|--------|
| HU-A1 | Login JWT | RN-01 | `POST /api/auth/login`, `GET /me`, `SecurityConfig` | UAT A1 | `02-sprint1/A1-*` | PASS |
| HU-A2 | Crear cliente | RN-03 | `ClienteController.crear` | UAT A2 | `A2-create`, `invalid`, `duplicate` | PASS |
| HU-A3 | Consultar clientes | RN-02 | `listar`, `detalle` | UAT A3 + sec A3 | `A3-*`, `06-security/A3-alien-cliente.txt` | PASS |
| HU-A4 | Venta + simular | RN-04 | `VentaController`, `CuotaCalculator` | UAT A4 | `03-sprint2/A4-*` | PASS |
| HU-A5 | Listar ventas | RN-05 | `VentaService.detalle/listar` | UAT A5 | `A5-*` | PASS |
| HU-A6 | Ver cuotas | RN-04 | `GET .../cuotas` | UAT A6 | `A6-cuotas.json`, post-abonos `A6-cuotas-after-abonos.json` | PASS |
| HU-A7 | Abonos vendedor | RN-06, RN-07 | `AbonoService.registrar` | UAT A7 | `04-sprint3/A7-*` | PASS |
| HU-A8 | Admin abonos | RN-08 | `AdminAbonoController` | UAT A8 | `A8-*`, security A8 | PASS |
| SEC-01 | Sin auth | RN-01 | `SecurityFilterChain` | UAT security | `unauth-clientes.txt` | PASS |
| UT-01 | Cálculo cuotas | RN-04 | `CuotaCalculatorTest` | Maven test | `08-final/unit-tests.log` | PASS |
| E2E-01 | Login UI | — | `frontend/e2e/smoke.spec.ts` | Playwright | `05-e2e/` (vacío) | PENDIENTE |

## Regresión de saldos (cadena HU-A4…A8)

| Paso | Esperado | Fuente |
|------|----------|--------|
| Post-venta | 600 000 | `A5-detail.json` |
| Post-efectivo 100k | 500 000 | `A7-saldo-after-cash.json` |
| Post-transferencia pendiente | 500 000 | `A7-saldo-after-pending.json` |
| Post-aprobación | 450 000 | `A8-saldo-final.json`, `uat-summary.json` |

## Documentos relacionados

- Requisitos: `PRODUCT_BACKLOG.md`, `BUSINESS_RULES.md`
- Diseño: `ARCHITECTURE.md`, `DATA_MODEL.md`, `API_CONTRACTS.md`
- Pruebas: `TEST_PLAN.md`, `UAT_MATRIX.csv`, `TEST_RESULTS.md`