# Infraestructura local — Cartera Digital UNAD

Este directorio aloja **logs y PIDs** de procesos académicos locales (`logs/backend.out`, `logs/backend.pid`). La definición de contenedores está en la raíz del repositorio: `docker-compose.yml`.

## Docker Compose

- **Servicio:** `postgres:16`
- **Contenedor:** `cartera-digital-unad-postgres`
- **Puerto host:** `127.0.0.1:15433` → `5432`
- **Volumen:** `cartera-digital-unad-postgres-data`
- **Variables:** desde `.env` (`POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`)

```bash
# desde la raíz del proyecto
./scripts/start-infra.sh   # docker compose up -d
./scripts/stop-infra.sh    # docker compose down
```

Backend y frontend **no** se ejecutan en Docker en este prototipo; se levantan con `scripts/start-backend.sh` y `scripts/start-frontend.sh`.

## Separación del entorno comercial

Puertos académicos (15433 / 18081 / 18200) evitan colisión con instalaciones comerciales típicas (por ejemplo PostgreSQL en 5432). Ver `docs/academic/ROLLBACK_ACADEMIC_SETUP_REPORT.md` sobre la migración desde worktrees embebidos.