# Seguridad — Cartera Digital UNAD

## Modelo de amenazas (alcance académico)

| Amenaza | Mitigación implementada |
|---------|-------------------------|
| Acceso anónimo a datos | JWT en rutas protegidas; 401/403 |
| Escalada vendedor → admin | `hasRole("ADMINISTRADOR")` en `/api/admin/**` |
| Fuga entre vendedores | Consultas filtradas por `vendedor_id`; 404 opaco |
| Contraseñas en texto plano | BCrypt (`BCryptPasswordEncoder`) |
| CSRF en API stateless | CSRF deshabilitado (API JSON + JWT) |
| Origen no autorizado (browser) | CORS configurable vía `CORS_ALLOWED_ORIGINS` |

## Autenticación JWT

- Emisión en login tras `AuthenticationManager` + `DaoAuthenticationProvider`
- Filtro `JwtAuthenticationFilter` antes de `UsernamePasswordAuthenticationFilter`
- Sesión: `STATELESS`
- Configuración: `app.jwt.secret`, `app.jwt.expiration-ms` (por defecto 8 h)

**Operacional:** rotar `JWT_SECRET` en `.env` local; no commitear secretos.

## Autorización

- Anotaciones de método (`@EnableMethodSecurity`) complementan reglas HTTP
- Roles en token mapeados con prefijo `ROLE_` para Spring Security

## Endpoints públicos

- `POST /api/auth/login`
- `GET /actuator/health` (si expuesto)
- `/api-docs/**`, `/swagger-ui/**`

## Manejo de credenciales y evidencias

| Artefacto | Política |
|-----------|----------|
| `.env` | Gitignored; plantilla en `.env.example` |
| `.demo-credentials.local` | Gitignored; usado por scripts UAT |
| Evidencias login | Token redactado (`***`) en `A1-login-ok.sanitized.json` |
| Documentación pública | No incluir contraseñas ni JWT reales |

## Pruebas de seguridad ejecutadas (RUN_ID vigente)

| Caso | Evidencia | Resultado |
|------|-----------|-----------|
| `GET /api/clientes` sin token | `06-security/unauth-clientes.txt` | HTTP 403 |
| Vendedor B accede cliente de A | `06-security/A3-alien-cliente.txt` | 404 `CLIENTE_NOT_FOUND` |
| Vendedor en `/api/admin/abonos` | `06-security/A8-vendor-forbidden.txt` | HTTP 403 |

Detalle operativo: `docs/informe-pruebas.md` y separación de roles en UAT (`UNAD-20261206T152932Z`).

## Limitaciones conocidas (TRL4)

- Sin rate limiting, MFA ni revocación de tokens
- Semilla con usuarios fijos en BD vacía (`DemoDataLoader`) — solo demostración
- HTTPS no terminado en local (127.0.0.1)
- Secretos por defecto en `application.yml` deben sobrescribirse en `.env`

## Recomendaciones si evoluciona fuera del ámbito académico

TLS obligatorio, gestión de secretos (vault), auditoría append-only, pruebas OWASP ZAP, política de contraseñas y provisión de usuarios sin hardcode.