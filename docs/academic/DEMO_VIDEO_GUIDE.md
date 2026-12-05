# Guía para video de demostración académica

**Duración sugerida:** 8–12 minutos  
**Fecha de grabación sugerida:** posterior a 2026-12-05 (misma configuración que UAT)  
**No mostrar contraseñas en pantalla ni en audio.**

## Preparación

1. Arrancar entorno (`ENVIRONMENT_RUNBOOK.md`)
2. Tener credenciales en portapapeles local desde `.demo-credentials.local`
3. Opcional: BD limpia para mostrar semilla + flujo UAT manual en UI

## Guion por escenas

| Min | Escena | Acción | Mensaje clave |
|-----|--------|--------|---------------|
| 0:00 | Intro | Título «Cartera Digital UNAD — TRL4» | Prototipo académico independiente |
| 0:45 | Arquitectura | Diagrama `ARCHITECTURE.md` o Swagger | API + PostgreSQL + Ionic |
| 1:30 | Login vendedor | UI `18200/login` | JWT, rol vendedor |
| 2:30 | Cliente | Crear y buscar cliente | Unicidad por vendedor |
| 3:30 | Venta | Simular y crear 600k / 6 cuotas | Plan de cuotas |
| 4:30 | Cuotas | Pantalla cuotas | 6 × 100k |
| 5:30 | Abono efectivo | 100k efectivo | Saldo 500k |
| 6:30 | Transferencia | 50k transferencia | Pendiente, saldo sin cambio |
| 7:30 | Admin | Login admin, aprobar abono | Saldo 450k |
| 8:30 | Evidencia | Terminal `python3 scripts/run-api-uat.py` | ASSERTIONS_OK, RUN_ID |
| 9:30 | Seguridad | Mencionar 403/404 (sin live hack) | Aislamiento |
| 10:00 | Cierre | TRL4, pendiente E2E capturas | Honestidad académica |

## Alternativa solo API (si UI falla)

Grabar Swagger UI o `curl` siguiendo `API_CONTRACTS.md` con tokens off-camera.

## Artefactos a adjuntar al entrega

- Video MP4 en carpeta privada del curso (no obligatorio en git; `evidence/**/*.mp4` gitignored)
- Captura de `uat-summary.json`
- Lista de puertos y RUN_ID en slide final

## Checklist antes de publicar

- [ ] Contraseñas y JWT ocultos
- [ ] No mencionar producto comercial homónimo como si fuera el mismo
- [ ] Citir fecha real de desarrollo **2026-12-05**