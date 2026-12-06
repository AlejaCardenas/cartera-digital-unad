# Informe final — Reestructuración académica Cartera Digital UNAD

**Fecha:** 2026-12-06  
**Proyecto:** `cartera-digital-unad` (repositorio académico independiente)  
**Backup local:** `backup/pre-reestructura-20261206T152257Z`  
**RUN_ID nuevas evidencias:** `UNAD-20261206T152932Z`  
**Evidencias previas conservadas:** `evidence/UNAD-20261205T*`

---

## 1. Estado inicial

Prototipo TRL4 ya funcional (API + SPA Angular/Ionic) con HU-A1…A8 validadas por UAT API el 2026-12-05. UI con estética Ionic híbrida; SCRUM-8 de Jira (historial de abonos) no estaba modelado como consulta de vendedor; login no coincidía con Figma.

## 2. Componentes conservados

- Backend Spring Boot (auth JWT, clientes, ventas, cuotas, abonos, waterfall).
- PostgreSQL + Flyway V1 + puertos académicos 15433/18081/18200.
- Aislamiento por vendedor y roles VENDEDOR/ADMINISTRADOR.
- Aprobación administrativa (RN-08) como apoyo al estado PENDIENTE de SCRUM-7.
- Evidencias y commits previos.

## 3. Componentes reestructurados

- Login → portal partido Figma (branding CARTERA DIGITAL / UNAD · Fase 4).
- Shell vendedor → menú portal: Inicio, Clientes, Ventas y saldos, Cuotas, Abonos.
- Formularios de venta/abono → selects nativos web.
- Registro de abonos → validación de saldo + confirmación explícita.
- Listados de abonos → tablas con cliente/fecha/valor/estado.

## 4. Funcionalidades eliminadas

Ningún módulo de negocio eliminado. Se retiró el login centrado tipo app móvil.

## 5. Funcionalidades implementadas

- `GET /api/abonos` — historial del vendedor (SCRUM-8).
- Página `/vendedor/abonos` (historial).
- Página `/vendedor/cuotas` (entrada a consulta de cuotas).
- Matriz `docs/academic/SCRUM_JIRA_MATRIX.md`.

## 6. Arquitectura definitiva

Monolito API Java 21 / Spring Boot 3.4 + SPA Angular 20 (Ionic parcial para shells) + PostgreSQL 16 local. Sin app móvil nativa.

## 7. Cumplimiento de las ocho historias

| ID | Resultado |
|----|-----------|
| SCRUM-1…SCRUM-8 | **PASS** (API UAT + E2E UI) |

## 8. Correspondencia visual con Figma

- Login y menú lateral alineados al prototipo inspeccionado.
- Resto de pantallas: portal web azul institucional; **paridad completa BLOCKED** sin exportación Dev Mode / sesión Figma completa.

## 9. Resultados de pruebas

| Suite | Resultado |
|-------|-----------|
| Unitarias (`CuotaCalculatorTest`) | 2/2 PASS |
| UAT API | SCRUM-1…8 PASS; saldo canónico 450 000 |
| E2E Playwright | PASS — 16 capturas en `evidence/UNAD-20261206T152932Z/05-e2e/` |

## 10. Capturas disponibles

`evidence/UNAD-20261206T152932Z/05-e2e/01-login.png` … `16-abono-aprobado.png`.

## 11. URL de acceso al portal

- Portal: `http://127.0.0.1:18200/login`
- API / Swagger: `http://127.0.0.1:18081/swagger-ui.html`

Credenciales ficticias: correos `vendedor.a@example.test`, `admin.unad@example.test` (contraseñas solo en `.demo-credentials.local`).

## 12. Limitaciones pendientes

1. **Jira** no autenticado en este entorno — se usaron los criterios SCRUM del enunciado.
2. **Figma** sin sesión de edición — paridad visual completa no certificable.
3. Documentos Fase 3/4 no presentes como PDF en el repo.
4. Frontend aún usa Ionic en shells; se autoriza evolución gradual a Angular puro.

## 13. Veredicto de validación académica

**APROBADO CON OBSERVACIÓN (TRL 4):** las ocho historias SCRUM cumplen criterios de aceptación con evidencia API y UI en entorno controlado local. Observación: completar acceso a Jira/Figma para certificación documental de trazabilidad externa y paridad visual total.

---

*Sin push remoto, sin despliegue externo, sin modificación automática de Jira, sin acceso a `cartera-application`.*
