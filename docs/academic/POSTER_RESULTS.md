# Contenido para póster académico — Resultados

Material listo para diapositiva / póster físico (texto breve, sin secretos).

---

## Título

**Cartera Digital UNAD** — Prototipo TRL4 para gestión de cartera de microcrédito

## Problema

Micro-negocios necesitan registrar ventas a cuotas, abonos y validar pagos no inmediatos sin perder trazabilidad del saldo.

## Solución

Monolito **Spring Boot 3.4 + PostgreSQL 16** y SPA **Angular 20 / Ionic 8**, autenticación **JWT**, roles **vendedor** y **administrador**.

## Metodología

Scrum académico (3 sprints planificados HU-A1…A8); implementación y validación ejecutadas el **2026-12-05**.

## Resultados clave (evidenciados)

- **8/8** historias PASS (UAT API)
- Flujo financiero: 600k → 500k → 450k con abonos efectivo + transferencia aprobada
- Aislamiento entre vendedores verificado (404)
- **RUN_ID:** `UNAD-20261205T220856Z`

## Stack

Java 21 · Maven · Flyway · Angular 20 · Playwright · Docker Compose

## Puertos demo

API `18081` · UI `18200` · DB `15433` (localhost)

## Identidad visual

Provisional — azul institucional `#0b3a67` / acento `#4ea1d3` (CSS, sin validación Figma)

## Limitaciones

Prototipo educativo; E2E UI con capturas pendientes; sin pasarela de pagos real.

## QR / enlace sugerido

Repositorio local del estudiante + `docs/academic/FINAL_CONSOLIDATED_REPORT.md`

## Línea de cierre

*Validación de componentes en entorno de laboratorio — TRL4 alcanzado en capa de negocio API.*