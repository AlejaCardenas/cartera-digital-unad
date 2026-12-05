# Arquitectura — Cartera Digital UNAD (prototipo académico TRL4)

## 1. Contexto

Sistema de apoyo a **cartera de ventas a crédito** para micro-negocios en escenario educativo UNAD. Alcance deliberadamente acotado: autenticación JWT, CRUD de clientes por vendedor, ventas con cuotas, abonos y aprobación administrativa de medios no inmediatos.

**No** es arquitectura del producto comercial homónimo.

## 2. Vista de contenedores (despliegue local)

```mermaid
flowchart LR
  subgraph client["Cliente navegador"]
    UI["Angular 20 + Ionic 8\n127.0.0.1:18200"]
  end
  subgraph app["Aplicación"]
    API["Spring Boot 3.4.1\n127.0.0.1:18081"]
  end
  subgraph data["Datos"]
    PG[("PostgreSQL 16\n127.0.0.1:15433")]
  end
  UI -->|HTTPS/HTTP JSON Bearer JWT| API
  API -->|JDBC + Flyway| PG
```

## 3. Capas backend (`edu.unad.carteradigital`)

| Capa | Paquete / artefacto | Responsabilidad |
|------|---------------------|-----------------|
| Web | `web.*` | Controllers REST, validación `@Valid` |
| Servicio | `service.*` | Reglas de negocio, transacciones |
| Dominio | `domain.*` | Entidades JPA, enumeraciones |
| Persistencia | `repository.*` | Spring Data JPA |
| Seguridad | `security.*` | JWT, `SecurityFilterChain`, CORS |
| Bootstrap | `bootstrap.DemoDataLoader` | Semilla académica (opcional) |
| DTO | `dto.*` | Contratos entrada/salida API |

## 4. Frontend

- **Estructura:** `core/` (auth, guards, interceptors, services), `features/` (auth, vendedor, admin), `layouts/`, `shared/`
- **Routing:** áreas `/login`, `/vendedor/*`, `/admin/*` con guards por rol
- **Estado:** servicios Angular + signals locales en páginas; sin NgRx en prototipo
- **API:** `environment.apiBaseUrl` → `http://127.0.0.1:18081`

## 5. Integración

- Autenticación stateless: `POST /api/auth/login` → JWT; `Authorization: Bearer` en rutas protegidas
- Errores homogéneos: `ErrorResponse` (código de negocio + HTTP status)
- OpenAPI: `/api-docs`, Swagger UI `/swagger-ui.html`

## 6. Persistencia y versionado de esquema

- **Flyway:** `V1__schema.sql` (tablas `usuarios`, `clientes`, `ventas`, `cuotas`, `abonos`, `aplicaciones_abono`)
- **JPA:** `ddl-auto: validate` (no genera DDL en runtime)

## 7. Decisiones arquitectónicas relevantes

| ID | Decisión | Motivo académico |
|----|----------|------------------|
| ARQ-01 | Monolito modular Spring Boot | Simplicidad TRL4, trazabilidad en un repo |
| ARQ-02 | PostgreSQL dedicado puerto 15433 | Aislamiento vs. BD comercial |
| ARQ-03 | Aplicación de abonos en servicio transaccional | Consistencia saldo/cuotas |
| ARQ-04 | Ionic para UI responsive | Una base web/móvil para demo |

Detalle ampliado: `docs/academic/IMPLEMENTATION_DECISIONS.md`.

## 8. Identidad visual (provisional)

Sin inspección de Figma en este proyecto. Paleta definida en CSS del frontend:

- Primario `#0b3a67`, secundario `#4ea1d3`, fondo `#f4f7fb`
- Tipografía del sistema vía Ionic; logo textual «Cartera Digital UNAD» en login

Sujeta a refinamiento en iteraciones posteriores del curso.

## 9. Límites del prototipo

- Sin colas, sin notificaciones push, sin facturación electrónica
- Sin multi-tenancy ni alta de usuarios vía UI
- E2E UI con cobertura mínima (humo); validación fuerte en API UAT