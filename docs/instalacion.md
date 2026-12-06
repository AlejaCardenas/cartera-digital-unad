# Instalación y ejecución

## Requisitos

- Docker (PostgreSQL)
- JDK 21 y Maven 3.9+
- Node.js 20+ y npm
- Python 3 (opcional, para UAT API)

## Configuración

```bash
cp .env.example .env
```

Defina en `.env` valores locales para `POSTGRES_PASSWORD`, `JWT_SECRET` y, si va a sembrar una base vacía, las variables `APP_SEED_*`.  
Para pruebas automatizadas use también el archivo local `.demo-credentials.local` (no se versiona).

## Arranque

```bash
./scripts/start-infra.sh      # PostgreSQL en 127.0.0.1:15433
./scripts/start-backend.sh    # API en 127.0.0.1:18081
./scripts/start-frontend.sh   # Portal en 127.0.0.1:18200
```

| Servicio | URL |
|----------|-----|
| Portal | http://127.0.0.1:18200/login |
| Swagger | http://127.0.0.1:18081/swagger-ui.html |

Correos de semilla (ficticios): `admin.unad@example.test`, `vendedor.a@example.test`, `vendedor.b@example.test`.
