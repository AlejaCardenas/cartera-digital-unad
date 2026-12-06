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

| ID Jira | Alias HU | Historia | Como… | Quiero… | Prioridad | Sprint |
|---------|----------|----------|-------|---------|-----------|--------|
| SCRUM-1 | HU-A1 | Inicio de sesión | vendedor/admin | autenticarme en el portal | P0 | Sprint 1 |
| SCRUM-2 | HU-A2 | Registro de clientes | vendedor | registrar clientes con validación | P0 | Sprint 1 |
| SCRUM-3 | HU-A3 | Consulta de clientes | vendedor | listar y consultar datos | P0 | Sprint 1 |
| SCRUM-4 | HU-A4 | Registro de ventas a crédito | vendedor | ingresar valor/cuotas y ver resumen | P0 | Sprint 2 |
| SCRUM-5 | HU-A5 | Consulta de ventas y saldos | vendedor | ver cliente, venta y saldo | P0 | Sprint 2 |
| SCRUM-6 | HU-A6 | Consulta de cuotas | vendedor | ver fecha, valor y estado | P0 | Sprint 2 |
| SCRUM-7 | HU-A7 | Registro de abonos | vendedor | validar monto, confirmar y ver pendiente | P0 | Sprint 3 |
| SCRUM-8 | HU-A8 | Historial de abonos | comerciante/administrador | ver cliente, fecha, valor y estado | P0 | Sprint 3 |
| (apoyo) | RN-08 | Aprobar transferencias pendientes | administrador | cerrar ciclo de abonos PENDIENTE | P1 | Sprint 3 |

## Criterios de aceptación (resumen)

Cada HU se valida en `scripts/run-api-uat.py`. Resumen público: `evidencias/08-validacion-funcional/` y `docs/matriz-historias.md`.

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