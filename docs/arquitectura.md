# Arquitectura del sistema

Prototipo académico en tres capas locales:

```mermaid
flowchart LR
  UI["Portal Angular 20 + Ionic 8\n127.0.0.1:18200"]
  API["API Spring Boot 3.4\n127.0.0.1:18081"]
  PG[("PostgreSQL 16\n127.0.0.1:15433")]
  UI -->|HTTP JSON + JWT| API
  API -->|JDBC + Flyway| PG
```

## Backend

Monolito modular (`edu.unad.carteradigital`): controladores REST, servicios de negocio, entidades JPA, repositorios, seguridad JWT y semilla académica opcional.

## Frontend

SPA con áreas `/login`, `/vendedor/*` y `/admin/*`, guards por rol y consumo de la API mediante token Bearer.

## Datos

Esquema versionado con Flyway (`usuarios`, `clientes`, `ventas`, `cuotas`, `abonos`). Persistencia validada en entorno Docker local.

Detalle ampliado: [`architecture/ARCHITECTURE.md`](architecture/ARCHITECTURE.md), [`architecture/DATA_MODEL.md`](architecture/DATA_MODEL.md).
