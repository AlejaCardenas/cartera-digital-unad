# Cartera Digital: aplicación web para la gestión de ventas a crédito de pequeños comerciantes

Prototipo académico **TRL 4** — Proyecto de Ingeniería II (UNAD), grupo colaborativo **202337121_46**, Fase 5.

> Repositorio **independiente** del producto comercial homónimo. No comparte código, despliegues ni secretos con otros sistemas.

| Atributo | Valor |
|----------|--------|
| **RUN_ID de evidencias vigentes** | `UNAD-20261206T152932Z` |
| **Ajustes visuales / demo** | `UNAD-20261206T160500Z` (menú + datos ficticios) |
| **Namespace Java** | `edu.unad.carteradigital` |
| **Nivel TRL declarado** | 4 — validación de componentes en entorno controlado |
| **Rama principal** | `main` |

## 1. Problema y solución

**Problema.** Los pequeños comerciantes suelen llevar ventas a crédito, cuotas y abonos en cuadernos o hojas de cálculo, con alto riesgo de error, pérdida de información y dificultad para consultar saldos al día.

**Solución.** *Cartera Digital* es una aplicación web que permite al **vendedor** autenticarse, registrar y consultar clientes, crear ventas a crédito con plan de cuotas, registrar abonos y consultar saldos; y al **comerciante/administrador** consultar el historial de abonos y aprobar transferencias pendientes, en un entorno reproducible con PostgreSQL, API REST y portal Angular/Ionic.

## 2. Objetivos del proyecto

1. Implementar y validar las **ocho historias de usuario** del backlog académico (SCRUM-1…SCRUM-8).
2. Demostrar un prototipo funcional en **entorno controlado** (laboratorio local) que sustente **TRL 4**.
3. Documentar arquitectura, reglas de negocio, pruebas y evidencias de forma reproducible.
4. Alinear el portal con el prototipo de diseño (Figma) y la trazabilidad del tablero Jira académico.

## 3. Alcance de las ocho historias de usuario

| ID Jira | HU | Historia | Rol |
|---------|----|----------|-----|
| SCRUM-1 | HU-A1 | Inicio de sesión (válidas / inválidas) | Vendedor y administrador |
| SCRUM-2 | HU-A2 | Registro de clientes con validación | Vendedor |
| SCRUM-3 | HU-A3 | Consulta / listado de clientes | Vendedor |
| SCRUM-4 | HU-A4 | Registro de ventas a crédito + resumen | Vendedor |
| SCRUM-5 | HU-A5 | Consulta de ventas y saldos | Vendedor |
| SCRUM-6 | HU-A6 | Consulta de cuotas (fecha, valor, estado) | Vendedor |
| SCRUM-7 | HU-A7 | Registro de abonos (efectivo / transferencia) | Vendedor |
| SCRUM-8 | HU-A8 | Historial de abonos (cliente, fecha, valor, estado) | Comerciante / administrador |

Apoyo de negocio **RN-08:** el administrador aprueba abonos en transferencia/Nequi en estado `PENDIENTE` para cerrar el ciclo de saldo demostrable.

Detalle: [`docs/requirements/PRODUCT_BACKLOG.md`](docs/requirements/PRODUCT_BACKLOG.md), [`docs/testing/UAT_ACCEPTANCE_SCRUM.md`](docs/testing/UAT_ACCEPTANCE_SCRUM.md).

## 4. Roles

| Rol | Capacidad principal |
|-----|---------------------|
| **Vendedor** | Login, clientes, ventas, cuotas, abonos, consulta de saldos propios |
| **Comerciante / Administrador** | Login, historial global de abonos (`/admin/abonos`), aprobación/rechazo de pendientes |

## 5. Tecnologías

- **Backend:** Java 21, Spring Boot 3.4.1, Maven, Spring Security + JWT, JPA, Flyway, springdoc OpenAPI
- **Frontend:** Angular 20, Ionic 8 (standalone), Playwright (E2E)
- **Base de datos:** PostgreSQL 16 (Docker Compose)
- **Scripts:** Bash + Python 3 (UAT API reproducible)

## 6. Arquitectura del sistema

```mermaid
flowchart LR
  subgraph client["Navegador"]
    UI["Angular 20 + Ionic 8\n127.0.0.1:18200"]
  end
  subgraph app["Aplicación"]
    API["Spring Boot 3.4.1\n127.0.0.1:18081"]
  end
  subgraph data["Datos"]
    PG[("PostgreSQL 16\n127.0.0.1:15433")]
  end
  UI -->|HTTP JSON + Bearer JWT| API
  API -->|JDBC + Flyway| PG
```

Documentación ampliada: [`docs/architecture/ARCHITECTURE.md`](docs/architecture/ARCHITECTURE.md), [`docs/architecture/DATA_MODEL.md`](docs/architecture/DATA_MODEL.md), [`docs/architecture/SECURITY.md`](docs/architecture/SECURITY.md).

## 7. Requisitos de instalación

- Docker Desktop o Docker Engine + Compose v2
- JDK 21 y Maven 3.9+
- Node.js 20+ y npm
- Python 3 (opcional, para UAT API)

## 8. Instalación y ejecución reproducible

### 8.1 Variables de entorno (sin secretos reales)

```bash
cp .env.example .env
# Edite POSTGRES_PASSWORD y JWT_SECRET con valores locales únicos
```

El archivo [`.env.example`](.env.example) contiene solo marcadores (`change-me-…`). **Nunca** versionar `.env` ni `.demo-credentials.local`.

### 8.2 Arranque

```bash
./scripts/start-infra.sh      # PostgreSQL → 127.0.0.1:15433
./scripts/start-backend.sh    # API → 127.0.0.1:18081
./scripts/start-frontend.sh   # UI → 127.0.0.1:18200
```

| Servicio | URL |
|----------|-----|
| Portal | http://127.0.0.1:18200/login |
| Swagger | http://127.0.0.1:18081/swagger-ui.html |
| API | http://127.0.0.1:18081 |

Runbook: [`docs/academic/ENVIRONMENT_RUNBOOK.md`](docs/academic/ENVIRONMENT_RUNBOOK.md).

### 8.3 Credenciales de demostración (ficticias)

Tras el primer arranque con base vacía, `DemoDataLoader` siembra usuarios con dominio `@example.test`. Las **contraseñas** se configuran solo por variables de entorno (nunca se publican valores de demos expuestas):

```bash
APP_SEED_ADMIN_PASSWORD=...
APP_SEED_VENDOR_A_PASSWORD=...
APP_SEED_VENDOR_B_PASSWORD=...
```

Para UAT/E2E, copie correos y contraseñas locales a `.demo-credentials.local` (gitignored).

Correos públicos de semilla:

- `admin.unad@example.test`
- `vendedor.a@example.test`
- `vendedor.b@example.test`

## 9. Resultados de pruebas funcionales

Corrida vigente **`UNAD-20261206T152932Z`**:

| Suite | Resultado |
|-------|-----------|
| UAT API SCRUM-1…8 | **8/8 PASS** |
| E2E UI (Playwright) | **PASS** (17 capturas) |
| Escenario financiero | Venta 600 000 · 6 cuotas · efectivo 100 000 → saldo 500 000 · transferencia 50 000 PENDIENTE · aprobación → saldo **450 000** |

Fuentes: [`evidence/UNAD-20261206T152932Z/08-final/uat-summary.json`](evidence/UNAD-20261206T152932Z/08-final/uat-summary.json), [`docs/testing/UAT_ACCEPTANCE_SCRUM.md`](docs/testing/UAT_ACCEPTANCE_SCRUM.md), [`docs/testing/TEST_RESULTS.md`](docs/testing/TEST_RESULTS.md).

## 10. Evidencias TRL 4 (entorno controlado)

Validación de API, persistencia PostgreSQL, seguridad JWT/roles y UI en laboratorio local. Informe: [`docs/academic/TRL4_VALIDATION_REPORT.md`](docs/academic/TRL4_VALIDATION_REPORT.md). Resumen: [`docs/academic/ACADEMIC_RESULTS_SUMMARY.md`](docs/academic/ACADEMIC_RESULTS_SUMMARY.md).

### Índice rápido de capturas (RUN_ID vigente)

| Historia | Evidencia UI | Evidencia API |
|----------|--------------|---------------|
| Inicio de sesión | [01-login.png](evidence/UNAD-20261206T152932Z/05-e2e/01-login.png), [02-login-error.png](evidence/UNAD-20261206T152932Z/05-e2e/02-login-error.png) | `02-sprint1/A1-*` |
| Registro / consulta clientes | [04-cliente-form.png](evidence/UNAD-20261206T152932Z/05-e2e/04-cliente-form.png), [05-clientes-list.png](evidence/UNAD-20261206T152932Z/05-e2e/05-clientes-list.png) | `A2-*`, `A3-*` |
| Registro de ventas | [06-venta-resumen.png](evidence/UNAD-20261206T152932Z/05-e2e/06-venta-resumen.png), [07-venta-detalle.png](evidence/UNAD-20261206T152932Z/05-e2e/07-venta-detalle.png) | `A4-*` |
| Consulta de saldos | [13-saldo-500000.png](evidence/UNAD-20261206T152932Z/05-e2e/13-saldo-500000.png) | `A5-*` |
| Consulta de cuotas | [08-cuotas.png](evidence/UNAD-20261206T152932Z/05-e2e/08-cuotas.png), [08b-cuotas-overview.png](evidence/UNAD-20261206T152932Z/05-e2e/08b-cuotas-overview.png) | `A6-*` |
| Registro de abonos | [09-abono-confirm.png](evidence/UNAD-20261206T152932Z/05-e2e/09-abono-confirm.png) … [11-abono-pendiente.png](evidence/UNAD-20261206T152932Z/05-e2e/11-abono-pendiente.png) | `A7-*` |
| Historial admin | [15-admin-abonos.png](evidence/UNAD-20261206T152932Z/05-e2e/15-admin-abonos.png), [16-abono-aprobado.png](evidence/UNAD-20261206T152932Z/05-e2e/16-abono-aprobado.png) | `A8-admin-list.json` |
| Menú + datos demo | [01-menu-vendedor.png](evidence/UNAD-20261206T160500Z/09-poster/01-menu-vendedor.png), [03-clientes-demo.png](evidence/UNAD-20261206T160500Z/09-poster/03-clientes-demo.png) | — |

Índice completo: [`docs/academic/EVIDENCE_INDEX.md`](docs/academic/EVIDENCE_INDEX.md).

## 11. Enlaces académicos externos

| Recurso | URL |
|---------|-----|
| **Jira académico** | https://unadproyectocarteradigital.atlassian.net |
| **Prototipo Figma** | https://www.figma.com/design/sp8RO98hdGNKEK4jWscUIS/Cartera-Digital---Prototipos-UNAD |
| Matriz SCRUM ↔ código | [`docs/academic/SCRUM_JIRA_MATRIX.md`](docs/academic/SCRUM_JIRA_MATRIX.md) |
| Comparación Figma | [`docs/academic/FIGMA_COMPARISON.md`](docs/academic/FIGMA_COMPARISON.md) |

## 12. Estructura del repositorio

```
backend/          API Spring Boot
frontend/         SPA Angular/Ionic
infrastructure/   Docker / túnel (local)
docs/             Arquitectura, pruebas, informes académicos
evidence/         Artefactos UAT, E2E, seguridad, persistencia
scripts/          Arranque, UAT API, utilidades
.env.example      Plantilla de variables (sin secretos)
```

## 13. Licencia y alcance

Prototipo educativo UNAD. No usar como base de producción. Los datos de clientes y usuarios de demostración son **ficticios** (`@example.test`).
