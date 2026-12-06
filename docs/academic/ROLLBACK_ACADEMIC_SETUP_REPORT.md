# Informe de rollback — configuración académica anterior

**Fecha del rollback documentado:** 2026-12-05 (misma jornada de consolidación del repo independiente)  
**Objetivo:** retirar el intento académico embebido en el monorepo comercial sin dañar producción/desarrollo comercial.

## Situación previa

El prototipo TRL4 UNAD vivía **dentro** de `cartera-application/cartera-unad-trl4` como worktrees comerciales:

- Backend, portal y vendedores acoplados a estructura comercial
- Docker: contenedor `cartera-unad-trl4-postgres` en puerto **15432**
- Procesos académicos en puertos **18080**, **14200**, **18100**

## Acciones ejecutadas (hechos verificables)

| Paso | Acción | Resultado |
|------|--------|-----------|
| 1 | Detener procesos académicos de forma segura | Sin impacto en servicios comerciales en 5432 |
| 2 | `docker compose down` + eliminar contenedor/volumen académico TRL4 | Puerto 15432 liberado |
| 3 | Backup de diffs de env **solo académicos** | carpeta local `_rollback-backup-unad-trl4-*` (fuera del repo público) |
| 4 | Eliminar worktrees académicos (`git worktree remove --force` tras backup) | Worktrees académicos fuera del comercial |
| 5 | Eliminar carpeta académica anidada | `cartera-unad-trl4` retirada del árbol comercial |

## Elementos preservados (no tocados)

| Elemento | Estado |
|----------|--------|
| RH-01 / RH-02 | Preservados (HEAD `0776f11` con modificaciones locales reportadas) |
| Ramas UX calendario | Preservadas |
| PostgreSQL comercial puerto **5432** | **Intacto** |
| Commits comerciales | **Sin revert** |
| Repos comerciales | **Sin** `git reset`, `git clean`, ni `stash` |

## Nueva línea base académica

Repositorio independiente: `cartera-digital-unad` (este proyecto)

| Recurso | Antes (embebido) | Ahora (independiente) |
|---------|------------------|------------------------|
| Postgres | 15432 | **15433** |
| Backend | 18080 | **18081** |
| Frontend | 14200 / 18100 | **18200** |
| Namespace | mezcla comercial | **`edu.unad.carteradigital`** |

## Riesgos evitados

- Colisión de puertos con BD comercial 5432
- Contaminación de historial git comercial con commits académicos
- Pérdida de trabajo comercial por reset agresivo

## Evidencia de éxito posterior

UAT API PASS en nuevo entorno: `UNAD-20261205T220856Z` (ver `TEST_RESULTS.md`).

## Recomendación operativa

Mantener siempre proyectos académicos en repositorio y puertos dedicados; no re-anidar en `cartera-application` sin acuerdo explícito.

## Segunda pasada de reversión (2026-12-05T22:14Z)

Tras iniciar el proyecto independiente, se detectó que el setup académico embebido (`cartera-application/cartera-unad-trl4`) y el contenedor `cartera-unad-trl4-postgres` (proyecto Compose huérfano `infra`, `restart: unless-stopped`) se habían reactivado, junto con procesos en 18080/14200/18100.

Acciones adicionales seguras:
- Detención exclusiva de procesos en puertos académicos antiguos.
- `docker compose -p infra down -v` para eliminar el proyecto Compose huérfano.
- Eliminación del contenedor/volumen `cartera-unad-trl4` / `infra_cartera_unad_trl4_pgdata`.
- Remoción/prune de worktrees académicos y carpeta `cartera-unad-trl4`.
- Respaldo round-2 en carpeta local `_rollback-backup-unad-trl4-round2-*` (fuera del repo público).

Verificación posterior:
- Carpeta académica antigua ausente.
- Sin worktrees `unad` en backend/portal/mobile.
- Puerto 15432 libre.
- Proyecto independiente intacto en 18081/18200/15433.
- RH-01/RH-02 y ramas UX de calendarios conservados.

## Tercera pasada — proceso concurrente residual

Se identificó un proceso Maven residual del intento académico previo (`cartera-application/cartera-unad-trl4/backend`) que recreaba worktrees, carpeta y el contenedor Compose `infra`/`cartera-unad-trl4-postgres`.

Se terminaron esos procesos, se ejecutó `docker compose -p infra down -v`, se eliminaron worktrees/carpeta y se verificó que el prototipo independiente (`cartera-digital-unad` en 18081/18200/15433) permanece operativo. RH-01/RH-02 y ramas UX se conservaron.

**Riesgo residual:** si otro agente o terminal vuelve a ejecutar scripts del intento embebido, el setup antiguo podría reaparecer. No debe usarse `cartera-application/cartera-unad-trl4` para la entrega académica.

