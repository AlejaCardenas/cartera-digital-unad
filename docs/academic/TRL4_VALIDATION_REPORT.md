# Informe de validación TRL 4 — Cartera Digital UNAD

## 1. Definición TRL aplicada

**TRL 4:** validación de componentes y subsistemas en entorno **relevante** (laboratorio local que simula operación de micro-negocio con API, BD persistente y UI web).

Este prototipo **no** afirma TRL 5+ (entorno operacional real, despliegue productivo).

## 2. Componentes validados

| Componente | Entorno relevante | Evidencia |
|------------|-------------------|-----------|
| API REST Spring Boot | JVM local + PostgreSQL Docker | UAT 8/8 PASS |
| Persistencia Flyway/JPA | PostgreSQL 16 `:15433` | `07-persistence/*.sql.txt` |
| Seguridad JWT + roles | Mismo entorno | `06-security/*` |
| Lógica financiera cuotas/abonos | Transacciones reales en BD | Saldos y cuotas verificados |
| SPA Angular/Ionic | `127.0.0.1:18200` | Código + humo Playwright; capturas pendientes |

## 3. Criterios TRL4 del proyecto académico

| Criterio | Cumplimiento | Notas |
|----------|--------------|-------|
| Requisitos HU-A1…A8 demostrables | **Sí** | `uat-summary.json` |
| Datos persistentes tras reinicio BD | **Sí** | Volumen Docker |
| Reglas de negocio críticas | **Sí** | Escenario 600k/450k |
| Separación vendedor/admin | **Sí** | 403/404 en pruebas |
| Documentación reproducible | **Sí** | Runbook + scripts |
| UI validada extremo a extremo con evidencia | **Parcial** | `05-e2e/` poblado con capturas reales (login, ventas, cuotas, admin) |

## 4. Corrida de validación

- **RUN_ID:** `UNAD-20261205T220856Z`
- **Fecha:** 2026-12-05
- **Resultado global API:** PASS

## 5. Riesgos residuales TRL4

- Secretos de demo en semilla (mitigación documental)
- Sin HTTPS local
- Cobertura de pruebas unitarias mínima (calculadora únicamente)

## 6. Veredicto TRL4

**APROBADO CON OBSERVACIÓN:** el prototipo alcanza TRL4 en **backend y persistencia** con evidencia sólida; la capa de presentación queda con validación **manual/humo** hasta completar E2E con capturas.

## 7. Siguiente paso hacia TRL5 (hipotético)

Despliegue en staging con TLS, CI/CD, usuarios reales piloto, monitoreo y eliminación de semilla hardcoded — **fuera del alcance** de este entregable académico.