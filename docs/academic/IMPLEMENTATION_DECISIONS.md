# Registro de decisiones de implementación (ADR académico)

**Proyecto:** Cartera Digital UNAD — TRL4  
**Fecha decisión consolidada:** 2026-12-05

## IDEC-001 — Repositorio independiente

**Contexto:** Intento previo académico anidado en worktrees comerciales.  
**Decisión:** Repo raíz `cartera-digital-unad` sin dependencia de despliegue comercial.  
**Consecuencia:** Puertos 15433/18081/18200; rollback documentado en `ROLLBACK_ACADEMIC_SETUP_REPORT.md`.

## IDEC-002 — Monolito Spring Boot + SPA Angular/Ionic

**Alternativas:** microservicios, BFF separado.  
**Decisión:** monolito API + frontend SPA.  
**Motivo:** tiempo académico, trazabilidad, UAT simple.

## IDEC-003 — PostgreSQL + Flyway única migración V1

**Decisión:** esquema explícito SQL; JPA `validate`.  
**Motivo:** reproducibilidad en informe DATA_MODEL y evidencias SQL.

## IDEC-004 — JWT stateless

**Decisión:** sin sesiones servidor; filtro JWT.  
**Trade-off:** sin revocación inmediata (aceptable TRL4).

## IDEC-005 — Aislamiento 404 en clientes ajenos

**Decisión:** no revelar existencia de cliente de otro vendedor.  
**Referencia:** evidencia `A3-alien-cliente.txt`.

## IDEC-006 — Efectivo auto-aprobado vs transferencia pendiente

**Decisión:** `MedioPago.EFECTIVO` aplica al instante; otros medios `PENDIENTE`.  
**Negocio académico:** simula control administrativo sin pasarela de pago real.

## IDEC-007 — Waterfall de abonos por número de cuota

**Decisión:** `AbonoService.aplicarAbono` recorre cuotas ordenadas.  
**Alternativa rechazada:** pago libre a cuota elegida (complejidad UI).

## IDEC-008 — Semilla `DemoDataLoader`

**Decisión:** datos demo al primer arranque si BD vacía.  
**Riesgo:** contraseñas en código de semilla — mitigado con `.demo-credentials.local` para scripts y política de no publicar secretos.

## IDEC-009 — UAT en Python estándar library

**Decisión:** `run-api-uat.py` sin dependencias pip extras.  
**Motivo:** reproducible en laboratorio UNAD.

## IDEC-010 — Identidad visual provisional en CSS

**Contexto:** sin acceso MCP Figma en este entorno.  
**Decisión:** tokens `--cdu-*` en `frontend/src/styles.scss` y gradiente login.  
**Estado:** sujeto a diseño formal futuro.

## IDEC-011 — E2E Playwright opcional con flag

**Decisión:** `E2E_API_READY` gating; test de login sin API siempre activo.  
**Motivo:** CI/local sin backend aún puede ejecutar humo mínimo.

## IDEC-012 — Evidencias por RUN_ID

**Decisión:** carpeta `evidence/<RUN_ID>/` con subcarpetas por sprint y tipo de prueba.  
**RUN_ID vigente:** `UNAD-20261205T220856Z` en `docs/RUN_ID.txt`.