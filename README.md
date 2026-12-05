# Cartera Digital UNAD — Prototipo académico TRL4

**Proyecto independiente** de Ingeniería de Sistemas (UNAD). No es el producto comercial *Cartera Digital* ni comparte su código, contenido documental ni despliegues.

| Atributo | Valor |
|----------|--------|
| **RUN_ID (evidencias vigentes)** | `UNAD-20261205T220856Z` (ver `docs/RUN_ID.txt`) |
| **Namespace Java** | `edu.unad.carteradigital` |
| **Ejecución real del desarrollo** | 2026-12-05 |
| **Nivel TRL declarado** | 4 — validación de componentes en entorno relevante (prototipo académico) |

## Resumen funcional

Aplicación para que un **vendedor** registre clientes, cree ventas a crédito con plan de cuotas, registre abonos (efectivo auto-aprobado; transferencia pendiente de aprobación) y consulte saldos; un **administrador** aprueba o rechaza abonos pendientes. La validación principal documentada es **API UAT automatizada** (8 historias de usuario académicas, todas PASS en la corrida vigente).

## Stack tecnológico

- **Backend:** Java 21, Spring Boot 3.4.1, Maven, Spring Security + JWT, JPA, Flyway, PostgreSQL 16, springdoc OpenAPI
- **Frontend:** Angular 20, Ionic 8 (standalone), Playwright (E2E)
- **Infraestructura local:** Docker Compose (solo PostgreSQL)

## Puertos locales (académico)

| Servicio | Bind | Puerto |
|----------|------|--------|
| Backend API | `127.0.0.1` | **18081** |
| Frontend (ng serve) | `127.0.0.1` | **18200** |
| PostgreSQL | `127.0.0.1` | **15433** |

Swagger: `http://127.0.0.1:18081/swagger-ui.html`

## Inicio rápido

```bash
cp .env.example .env   # ajuste POSTGRES_PASSWORD y JWT_SECRET en local
./scripts/start-infra.sh
./scripts/start-backend.sh   # o: cd backend && mvn spring-boot:run
./scripts/start-frontend.sh  # cd frontend && npm start
```

### Credenciales de demostración

Las contraseñas **no** deben publicarse en informes ni en `evidence/`. Para UAT y demo local:

1. Tras el primer arranque con base vacía, el sembrado académico (`DemoDataLoader`) crea usuarios con dominios `@example.test`.
2. Cree en la raíz del repo el archivo **gitignored** `.demo-credentials.local` con las variables que consumen `scripts/run-api-uat.py` y `scripts/run-api-uat.sh`:

   `VENDOR_A_EMAIL`, `VENDOR_A_PASSWORD`, `VENDOR_B_EMAIL`, `VENDOR_B_PASSWORD`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`

3. Alinee correos con el sembrado y contraseñas con el material local del equipo (o regenere semilla en entorno de práctica). Ver `docs/academic/ENVIRONMENT_RUNBOOK.md`.

Correos de semilla (públicos): `admin.unad@example.test`, `vendedor.a@example.test`, `vendedor.b@example.test`.

## Evidencias y documentación

| Ruta | Contenido |
|------|-----------|
| `docs/` | Arquitectura, reglas de negocio, contratos API, pruebas, informes de sprint y TRL4 |
| `evidence/UNAD-20261205T220856Z/` | Artefactos de UAT API, persistencia, seguridad y pruebas unitarias |
| `scripts/run-api-uat.py` | UAT API reproducible (sin imprimir secretos en salida pública) |

Documento maestro académico: `docs/academic/FINAL_CONSOLIDATED_REPORT.md`.

## Resultado UAT API (corrida vigente)

- **HU-A1 … HU-A8:** PASS
- Escenario canónico: venta **600 000** COP, **6** cuotas mensuales; abono efectivo **100 000** → saldo **500 000**; transferencia **50 000** pendiente mantiene saldo; aprobación admin → saldo **450 000**; cuotas: 1 PAGADA, 2 PARCIAL 50 000, resto PENDIENTE.

Detalle: `docs/testing/TEST_RESULTS.md`.

## E2E interfaz

Playwright configurado; capturas en `evidence/.../05-e2e/` **pendientes** en la corrida vigente. Estado: **parcial** (humo de login sin API documentado).

## Licencia y alcance

Prototipo educativo. No usar como base de producción ni mezclar con repositorios comerciales sin revisión explícita.