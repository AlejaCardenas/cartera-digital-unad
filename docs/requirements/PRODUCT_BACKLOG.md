# Product Backlog académico — Cartera Digital UNAD

**Producto:** prototipo TRL4 para gestión de cartera de ventas a crédito (vendedor + administrador).  
**Priorización:** historias HU-A1…HU-A8 (MVP académico).  
**Ejecución real:** 2026-12-05.

## Leyenda

| Prioridad | Significado |
|-----------|-------------|
| P0 | Bloqueante para TRL4 / UAT |
| P1 | Importante demo |
| P2 | Mejora futura (fuera de MVP) |

## Historias comprometidas (MVP)

| ID | Historia | Como… | Quiero… | Para… | Prioridad | Sprint planificado |
|----|----------|-------|---------|-------|-----------|-------------------|
| HU-A1 | Autenticación | vendedor | iniciar sesión con JWT | acceder al panel | P0 | Sprint 1 |
| HU-A2 | Alta cliente | vendedor | registrar clientes con validación | llevar cartera | P0 | Sprint 1 |
| HU-A3 | Consulta clientes | vendedor | listar y ver detalle (solo míos) | atender ventas | P0 | Sprint 1 |
| HU-A4 | Venta y simulación | vendedor | simular y crear venta a cuotas | formalizar crédito | P0 | Sprint 2 |
| HU-A5 | Consulta ventas | vendedor | listar ventas y ver saldo | seguimiento | P0 | Sprint 2 |
| HU-A6 | Plan de cuotas | vendedor | ver cuotas generadas | cobrar a tiempo | P0 | Sprint 2 |
| HU-A7 | Registrar abonos | vendedor | abonar efectivo/transferencia con reglas | reducir saldo | P0 | Sprint 3 |
| HU-A8 | Aprobar abonos | administrador | listar y aprobar pendientes | validar transferencias | P0 | Sprint 3 |

## Criterios de aceptación (resumen)

Cada HU se valida en `scripts/run-api-uat.py` y evidencia en `evidence/UNAD-20261205T220856Z/`.

- **HU-A1:** login OK + `/me` rol VENDEDOR; login malo → 401
- **HU-A2:** create 201; vacíos → 400; duplicado → 409
- **HU-A3:** list/detail; otro vendedor → 404
- **HU-A4:** simular suma 600k, 6 cuotas; crear venta; inválida → 400
- **HU-A5:** list/detail; saldo inicial 600k
- **HU-A6:** 6 cuotas tras creación
- **HU-A7:** efectivo aprueba y saldo 500k; transferencia pendiente no baja saldo; 0 y exceso rechazados
- **HU-A8:** admin lista y aprueba; saldo 450k; vendedor forbidden en admin

## Backlog futuro (P2 — no implementado)

| ID | Descripción |
|----|-------------|
| HU-F01 | Rechazo administrativo con motivo en UI |
| HU-F02 | Reportes PDF / exportación |
| HU-F03 | Notificaciones de vencimiento |
| HU-F04 | Alta de usuarios por administrador |
| HU-F05 | Cobertura E2E completa con capturas |

## Definición de Hecho (DoD) académica

1. Endpoint(s) implementados y documentados en OpenAPI  
2. Regla de negocio en `BUSINESS_RULES.md`  
3. Caso UAT PASS con artefacto en `evidence/`  
4. Sin secretos en evidencia pública  
5. Trazabilidad en `TRACEABILITY_MATRIX.md`