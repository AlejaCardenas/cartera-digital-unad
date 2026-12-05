# Informe Sprint 2 (planificado) — Ventas y cuotas

## Metadatos

| Campo | Valor |
|-------|--------|
| Sprint lógico | 2 de 3 |
| **Ejecución real** | **2026-12-05** (misma jornada que Sprint 1 y 3) |
| RUN_ID | `UNAD-20261205T220856Z` |
| Historias | HU-A4, HU-A5, HU-A6 |

## Objetivo del sprint (planificado)

Permitir formalizar ventas a crédito con plan de cuotas coherente con el valor total y consultar cartera activa.

## Entregables

- `POST /api/ventas/simular` y `POST /api/ventas`
- `CuotaCalculator` con ajuste de residuo en última cuota
- Listado y detalle de ventas con `saldoPendiente`
- Endpoint de cuotas por venta
- Pantallas Ionic: formulario venta, listado, detalle, cuotas

## Resultados UAT

| HU | Resultado | Observación verificada |
|----|-----------|------------------------|
| HU-A4 | PASS | Venta 600 000 / 6 cuotas; `sumaCuotas` = 600 000 |
| HU-A5 | PASS | Saldo pendiente inicial 600 000 |
| HU-A6 | PASS | 6 cuotas de 100 000 c/u |

Evidencia: `evidence/UNAD-20261205T220856Z/03-sprint2/`.

## Pruebas unitarias relacionadas

`CuotaCalculatorTest`: 2 casos, 0 fallos (`08-final/unit-tests.log`).

## Métricas

- Historias: 3/3 PASS UAT
- Story points planificados sprint 2: 8/8

## Riesgos

| Riesgo | Estado |
|--------|--------|
| Errores de redondeo en cuotas | Mitigado con última cuota ajustada |
| Ventas sin cliente del vendedor | Validado en servicio |

## Retrospectiva

- **Bien:** simulación previa a persistencia reduce errores de demo
- **Deuda:** sin tests de integración Spring completos (fuera de tiempo académico)

## Siguiente incremento

Sprint 3: abonos, estados pendiente/aprobado y rol administrador.