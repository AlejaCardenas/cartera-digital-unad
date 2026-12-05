# Informe Sprint 3 (planificado) — Abonos y administración

## Metadatos

| Campo | Valor |
|-------|--------|
| Sprint lógico | 3 de 3 |
| **Ejecución real** | **2026-12-05** |
| RUN_ID | `UNAD-20261205T220856Z` |
| Historias | HU-A7, HU-A8 (+ verificación HU-A6 post-abonos) |

## Objetivo del sprint (planificado)

Registrar pagos con reglas por medio de pago, aplicar waterfall a cuotas y habilitar aprobación administrativa de transferencias.

## Entregables

- `POST /api/ventas/{id}/abonos`, listado de abonos por venta
- `AbonoService`: efectivo auto-aprobado, transferencia pendiente, validación de montos
- Admin: `GET/PATCH /api/admin/abonos`
- Tabla `aplicaciones_abono` y actualización estados cuota/venta
- UI: formulario abonos vendedor, panel admin abonos pendientes

## Flujo canónico UAT (verificado)

1. Abono **EFECTIVO** 100 000 → `APROBADO`, saldo **500 000**
2. Abono **TRANSFERENCIA** 50 000 → `PENDIENTE`, saldo permanece **500 000**
3. Rechazos: monto 0 (400), monto excesivo (400/422)
4. Admin **aprueba** transferencia → saldo **450 000**
5. Cuotas: 1 **PAGADA**, 2 **PARCIAL** (50 000 pagados), 3–6 **PENDIENTE**

Evidencia: `04-sprint3/`, persistencia `07-persistence/cuotas.sql.txt`.

## Resultados UAT

| HU | Resultado |
|----|-----------|
| HU-A7 | PASS |
| HU-A8 | PASS |

`uat-summary.json`: las 8 historias PASS.

## Seguridad

Vendedor en ruta admin → 403 (`A8-vendor-forbidden.txt`).

## Métricas

- Historias sprint 3: 2 principales + regresión cuotas
- Puntos: 6/6 planificados

## Retrospectiva

- **Bien:** reglas de negocio complejas cubiertas con un solo script UAT reproducible
- **Pendiente:** capturas E2E del flujo admin en UI (`05-e2e/` vacío)

## Cierre de release académica

Incremento listo para informe TRL4 con API validada; UI declarada parcial en E2E.