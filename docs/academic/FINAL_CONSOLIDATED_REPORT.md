# Informe final consolidado — Cartera Digital UNAD (20 puntos)

**Tipo:** Prototipo académico TRL4 — **no** producto comercial Cartera Digital  
**RUN_ID evidencias:** `UNAD-20261205T220856Z`  
**Ejecución real del desarrollo y validación:** **2026-12-05**  
**Planificación Scrum:** 3 sprints lógicos (HU-A1…A8); fechas de sprint no inventadas — ver informes `SPRINT_*_REPORT.md`

---

### 1. Identificación del proyecto

| Campo | Valor |
|-------|--------|
| Nombre | Cartera Digital UNAD |
| Repositorio | `cartera-digital-unad` (independiente) |
| Namespace | `edu.unad.carteradigital` |
| Versión artefacto | `0.1.0-SNAPSHOT` |

### 2. Planteamiento del problema

Micro-negocios que venden a crédito requieren llevar clientes, ventas fraccionadas, abonos y validación de medios de pago diferidos, evitando errores de saldo y acceso cruzado entre agentes de venta.

### 3. Objetivo general

Construir y validar un prototipo TRL4 que demuestre el ciclo completo **cliente → venta a cuotas → abonos → aprobación administrativa**, con persistencia y seguridad por roles.

### 4. Objetivos específicos

1. Autenticación JWT para vendedor y administrador  
2. CRUD acotado de clientes por vendedor  
3. Ventas con simulación y generación de cuotas  
4. Abonos con reglas por medio de pago  
5. Panel administrativo de aprobación  
6. Evidencia automatizada reproducible (UAT API)

**Cumplimiento:** objetivos 1–6 **cumplidos** (UAT 8/8 PASS).

### 5. Alcance

**Incluye:** API REST, PostgreSQL, UI Ionic básica, scripts de prueba, documentación académica.  
**Excluye:** facturación electrónica, pasarelas, app stores, multi-tenant, despliegue nube.

### 6. Metodología

Scrum académico con backlog `PRODUCT_BACKLOG.md`, tres sprints planificados y ceremonias documentadas de forma sintética. La **implementación material** se consolidó en la jornada **2026-12-05**.

### 7. Stack tecnológico

Java 21, Spring Boot 3.4.1, Maven, PostgreSQL 16, Flyway, JWT (jjwt), Angular 20, Ionic 8, Playwright, Docker Compose.

### 8. Arquitectura de solución

Monolito API + SPA; capas web/servicio/dominio/repositorio; ver `docs/architecture/ARCHITECTURE.md` y diagrama Mermaid allí.

### 9. Modelo de datos

Seis tablas principales (`usuarios`, `clientes`, `ventas`, `cuotas`, `abonos`, `aplicaciones_abono`); detalle en `DATA_MODEL.md`, migración `V1__schema.sql`.

### 10. Requisitos funcionales (historias)

HU-A1…HU-A8 definidas en backlog; todas con estado **PASS** en `uat-summary.json`.

### 11. Reglas de negocio

Documento `BUSINESS_RULES.md`; escenario canónico UAT: venta 600 000, abonos 100 000 + 50 000, saldo final **450 000**.

### 12. Diseño de interfaz (identidad visual provisional)

Paleta CSS `--cdu-primary` #0b3a67, `--cdu-secondary` #4ea1d3. **No** se inspeccionó Figma (sin acceso MCP); identidad sujeta a refinamiento.

### 13. Seguridad

JWT, BCrypt, CORS, roles, aislamiento por vendedor; pruebas SEC-01…03 PASS (`SECURITY_TEST_RESULTS.md`).

### 14. Implementación

Backend en `backend/src/main/java/edu/unad/carteradigital/`; frontend en `frontend/src/app/`. Decisiones en `IMPLEMENTATION_DECISIONS.md`.

### 15. Plan y resultados de pruebas

- Unitarias: 2/2 PASS  
- UAT API: **8/8 PASS**  
- E2E UI: **parcial** (sin capturas en `05-e2e/`)  
Detalle: `TEST_PLAN.md`, `TEST_RESULTS.md`, `UAT_MATRIX.csv`

### 16. Trazabilidad

Matriz requisito → código → prueba → evidencia en `TRACEABILITY_MATRIX.md`.

### 17. Migración desde intento académico embebido

Rollback seguro documentado en `ROLLBACK_ACADEMIC_SETUP_REPORT.md`: worktrees y Docker académico retirados del comercial; puertos nuevos 15433/18081/18200.

### 18. Entorno y reproducibilidad

`ENVIRONMENT_RUNBOOK.md`; credenciales demo solo en `.demo-credentials.local` (gitignored); no imprimir contraseñas en evidencia pública.

### 19. Entregables y evidencias

| Entregable | Ubicación |
|------------|-----------|
| Código | `backend/`, `frontend/` |
| Docs | `docs/` |
| Evidencias | `evidence/UNAD-20261205T220856Z/` |
| Índice | `EVIDENCE_INDEX.md` |
| Póster / video | `POSTER_RESULTS.md`, `DEMO_VIDEO_GUIDE.md` |

### 20. Conclusiones y veredicto final

**Conclusiones:**

1. El prototipo académico cumple el MVP definido por las ocho historias con validación API repetible.  
2. La lógica financiera crítica (saldos, pendientes, waterfall de cuotas) se comporta según reglas documentadas.  
3. La separación del entorno comercial fue exitosa y quedó documentada.  
4. La capa UI tiene implementación y prueba humo Playwright, pero **falta evidencia gráfica E2E** en el RUN_ID vigente.

**Veredicto técnico-académico sugerido:**

| Dimensión | Veredicto |
|-----------|-----------|
| Funcionalidad API / TRL4 núcleo | **APROBADO** |
| Seguridad mínima verificada | **APROBADO** |
| Documentación y trazabilidad | **APROBADO** |
| Evidencia E2E visual | **APROBADO CON OBSERVACIÓN / PENDIENTE** |
| **Global proyecto TRL4** | **APROBADO CON OBSERVACIÓN** |

Para ascender a calificación **destacada**, completar capturas en `evidence/<RUN_ID>/05-e2e/` y opcional video según `DEMO_VIDEO_GUIDE.md`.

---

*Documento generado como cierre del proyecto independiente UNAD. No copia contenido del producto comercial homónimo.*