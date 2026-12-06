# Matriz de correspondencia Jira SCRUM ↔ implementación

**Proyecto:** `cartera-digital-unad`  
**Fecha de reestructuración:** 2026-12-06  
**Backup local:** rama/tag `backup/pre-reestructura-20261206T152257Z`  
**Fuentes:** criterios SCRUM-1…8 del enunciado académico; backlog previo HU-A1…A8; inspección parcial Figma (login + menú).

## Limitaciones de fuentes

| Fuente | Estado |
|--------|--------|
| Jira backlog (`unadproyectocarteradigital.atlassian.net`) | **No autenticado** en este entorno (pantalla de login Atlassian). Se usaron los criterios de aceptación SCRUM-1…8 suministrados en el enunciado. |
| Figma prototipo | **Inspección visual parcial** (login HU-A1 / SCRUM-1 y menú lateral). Sin sesión Figma no se pudo exportar el resto de frames. |
| Docs Fase 3/4 | No hay PDF/DOCX en el repo; se usaron informes académicos ya existentes en `docs/academic/`. |

## Correspondencia SCRUM ↔ HU-A ↔ componentes

| Jira | Criterio de aceptación | Clasificación | Backend | Frontend | Prueba |
|------|------------------------|---------------|---------|----------|--------|
| **SCRUM-1** Inicio de sesión | Credenciales válidas / error con inválidas | **Modificar** (UI Figma) | `POST /api/auth/login` | Login portal partido | UAT A1 + E2E |
| **SCRUM-2** Registro clientes | Validar obligatorios y confirmar | **Conservar** | `POST /api/clientes` | `cliente-form` | UAT A2 |
| **SCRUM-3** Consulta clientes | Listar y consultar datos | **Conservar** | `GET /api/clientes` | `cliente-list/detail` | UAT A3 |
| **SCRUM-4** Ventas a crédito | Valor + cuotas + resumen | **Conservar** | `POST /simular`, `POST /ventas` | `venta-form` | UAT A4 |
| **SCRUM-5** Ventas y saldos | Cliente, venta, saldo | **Modificar** (etiqueta/nav) | `GET /api/ventas` | `venta-list/detail` | UAT A5 |
| **SCRUM-6** Consulta cuotas | Fecha, valor, estado | **Modificar** (+ overview) | `GET …/cuotas` | `venta-cuotas`, `cuotas-overview` | UAT A6 |
| **SCRUM-7** Registro abonos | Validar monto, confirmar, pendiente | **Modificar** | `POST …/abonos` | `abono-form` (confirmación) | UAT A7 |
| **SCRUM-8** Historial abonos | Cliente, fecha, valor, estado | **Implementar** | `GET /api/abonos` | `abono-historial` | UAT A8-historial |

## Componentes fuera del núcleo SCRUM (conservados con justificación)

| Componente | Decisión | Justificación |
|------------|----------|---------------|
| Aprobación admin de abonos (`/api/admin/abonos`) | **Conservar** | Soporte de RN-08 para que SCRUM-7 pueda mostrar estado **PENDIENTE** con cierre de saldo demostrable. No sustituye SCRUM-8. |
| Medio `NEQUI` | **Conservar** | Variante de transferencia pendiente; no añade regla financiera distinta. |
| Simulación de venta | **Conservar** | Necesaria para el resumen de SCRUM-4. |

## Eliminados

Ningún módulo funcional eliminado en esta reestructuración. Se retiraron patrones visuales de login centrado tipo app móvil en favor del portal Figma.

## Sprints académicos

| Sprint | Historias |
|--------|-----------|
| Sprint 1 | SCRUM-1, SCRUM-2, SCRUM-3 |
| Sprint 2 | SCRUM-4, SCRUM-5, SCRUM-6 |
| Sprint 3 | SCRUM-7, SCRUM-8 (+ apoyo RN-08 admin) |
