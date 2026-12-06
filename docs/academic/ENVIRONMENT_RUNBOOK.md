# Runbook de entorno — Cartera Digital UNAD

**RUN_ID vigente:** `UNAD-20261205T220856Z` (`docs/RUN_ID.txt`)

## 1. Prerrequisitos

- Docker Desktop o Docker Engine + Compose v2
- JDK 21, Maven 3.9+
- Node.js 20+ y npm (frontend)
- Python 3 (script UAT)

## 2. Variables de entorno

```bash
cp .env.example .env
# Editar POSTGRES_PASSWORD y JWT_SECRET (valores locales únicos)
```

| Variable | Uso |
|----------|-----|
| `POSTGRES_*` | Contenedor PostgreSQL |
| `JWT_SECRET` | Firma JWT backend |
| `CORS_ALLOWED_ORIGINS` | Orígenes del frontend |

El backend lee `.env` vía scripts (`start-backend.sh`) y defaults en `application.yml` (`127.0.0.1:15433`, puerto **18081**).

## 3. Credenciales de demostración (sin publicar secretos)

Archivo **local gitignored:** `.demo-credentials.local`

Formato esperado por `scripts/run-api-uat.py`:

```properties
VENDOR_A_EMAIL=vendedor.a@example.test
VENDOR_A_PASSWORD=<local-only>
VENDOR_B_EMAIL=vendedor.b@example.test
VENDOR_B_PASSWORD=<local-only>
ADMIN_EMAIL=admin.unad@example.test
ADMIN_PASSWORD=<local-only>
```

**Cómo obtener valores:**

1. Tras primera migración + semilla (`app.seed.enabled=true`, BD vacía), los **correos** coinciden con `DemoDataLoader.java`.
2. Las **contraseñas** se leen de `APP_SEED_ADMIN_PASSWORD`, `APP_SEED_VENDOR_A_PASSWORD` y `APP_SEED_VENDOR_B_PASSWORD` (ver `.env.example`). Defínalas en `.env` local y cópielas a `.demo-credentials.local` para UAT — **no** las pegue en informes ni en `evidence/`.
3. Para Playwright integral: exporte además `E2E_API_READY=true` y `E2E_VENDEDOR_PASSWORD` (misma política: solo entorno local).

## 4. Arranque ordenado

```bash
./scripts/start-infra.sh      # Postgres 127.0.0.1:15433
./scripts/start-backend.sh    # API 127.0.0.1:18081
./scripts/start-frontend.sh   # UI 127.0.0.1:18200
```

Verificar:

- `curl -s http://127.0.0.1:18081/actuator/health` (si habilitado) o login vía Swagger
- Frontend: `http://127.0.0.1:18200/login`

## 5. Ejecutar UAT API y evidencias

```bash
export RUN_ID=UNAD-20261205T220856Z   # opcional; por defecto lee docs/RUN_ID.txt
python3 scripts/run-api-uat.py
```

Salida esperada: `ASSERTIONS_OK` y `uat-summary.json` en `evidence/<RUN_ID>/08-final/`.

Pruebas unitarias backend:

```bash
cd backend && mvn test
```

Log archivado en evidencias: `evidence/UNAD-20261205T220856Z/08-final/unit-tests.log`.

## 6. E2E Playwright (parcial)

```bash
cd frontend
npm install
npx playwright install chromium   # primera vez
# Con API arriba y credenciales en env:
E2E_API_READY=true E2E_VENDEDOR_PASSWORD='<local>' npm run e2e
```

Capturas de pantalla para evidencia académica: copiar a `evidence/<RUN_ID>/05-e2e/` (pendiente en corrida vigente).

## 7. Parada y limpieza académica

```bash
./scripts/stop-infra.sh
# Eliminar volumen solo si desea reset total de datos:
# docker volume rm cartera-digital-unad-postgres-data
```

No ejecutar `docker compose` comercial ni borrar volúmenes ajenos a este proyecto.

## 8. Fechas: planificación vs ejecución

| Concepto | Fecha |
|----------|--------|
| **Planificación Scrum (curso)** | Tres sprints lógicos HU-A1…A8 (ver informes de sprint) |
| **Ejecución real consolidada** | **2026-12-05** |

Los informes de sprint describen alcance planificado; la implementación y UAT documentados corresponden a la jornada de ejecución real.