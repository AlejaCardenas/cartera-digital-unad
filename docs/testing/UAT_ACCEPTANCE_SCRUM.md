# Pruebas de aceptación — SCRUM-1…8

**RUN_ID:** `UNAD-20261206T152932Z`  
**Portal:** `http://127.0.0.1:18200` · **API:** `http://127.0.0.1:18081`

| ID | Criterio | Pasos | Esperado | Obtenido | Estado | Evidencia |
|----|----------|-------|----------|----------|--------|-----------|
| SCRUM-1 | Login OK / error | Probar inválido; login vendedor | Error + acceso | OK | PASS | `05-e2e/01-02`, `02-sprint1/A1-*` |
| SCRUM-2 | Registro clientes | Alta con datos obligatorios | Confirmación / listado | OK | PASS | `05-e2e/04-05`, `A2-*` |
| SCRUM-3 | Consulta clientes | Listar/detalle | Datos visibles | OK | PASS | `05-e2e/05`, `A3-*` |
| SCRUM-4 | Venta crédito | Valor+cuotas+resumen | Resumen y persistencia | OK | PASS | `05-e2e/06-07`, `A4-*` |
| SCRUM-5 | Ventas y saldos | Listar cliente/venta/saldo | Saldo visible | OK | PASS | `05-e2e/07,13`, `A5-*` |
| SCRUM-6 | Cuotas | Fecha/valor/estado | Tabla de cuotas | OK | PASS | `05-e2e/08*`, `A6-*` |
| SCRUM-7 | Abonos | Validar, confirmar, pendiente | Efectivo OK; transferencia PENDIENTE | OK | PASS | `05-e2e/09-11`, `A7-*` |
| SCRUM-8 | Historial abonos | Cliente/fecha/valor/estado | Tabla historial | OK | PASS | `05-e2e/12`, `A8-historial.json` |

Persistencia y saldos verificados en UAT (cadena 600k → 500k → 450k tras aprobación apoyo RN-08).
