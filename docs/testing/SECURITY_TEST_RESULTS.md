# Resultados de pruebas de seguridad — RUN_ID `UNAD-20261205T220856Z`

**Alcance:** controles verificados automáticamente durante UAT API (no auditoría externa).  
**Fecha:** 2026-12-05

## Resumen

| ID | Descripción | Resultado |
|----|-------------|-----------|
| SEC-01 | Acceso a `/api/clientes` sin JWT | **PASS** (HTTP 403 observado) |
| SEC-02 | Vendedor B no lee cliente de vendedor A | **PASS** (404 `CLIENTE_NOT_FOUND`) |
| SEC-03 | Vendedor no accede `/api/admin/abonos` | **PASS** (HTTP 403) |

## Detalle SEC-01

- **Evidencia:** `evidence/UNAD-20261205T220856Z/06-security/unauth-clientes.txt`
- **Contenido:** `HTTP:403`
- **Interpretación:** la cadena de filtros Spring Security bloquea acceso anónimo.

## Detalle SEC-02

- **Evidencia:** `06-security/A3-alien-cliente.txt`
- **Cuerpo:** JSON `CLIENTE_NOT_FOUND`, HTTP 404
- **Interpretación:** no hay bypass por UUID; aislamiento por vendedor efectivo.

## Detalle SEC-03

- **Evidencia:** `06-security/A8-vendor-forbidden.txt`
- **Contenido:** `HTTP:403`
- **Interpretación:** regla `hasRole("ADMINISTRADOR")` en `/api/admin/**`.

## Pruebas no ejecutadas

- Inyección SQL (mitigación teórica vía JPA parametrizado — sin herramienta DAST)
- XSS en UI (sin revisión manual sistemática)
- Fuerza bruta / rate limit (no implementado)
- Validación de expiración JWT en frontera (no automatizado)

## Hardening recomendado post-TRL4

Rate limiting, rotación de claves, eliminación de contraseñas en semilla de código, escaneo de dependencias (OWASP Dependency-Check).

## Referencias

- `docs/architecture/SECURITY.md`
- `docs/testing/UAT_MATRIX.csv` (filas SEC y A3/A8)