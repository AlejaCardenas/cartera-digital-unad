# Informe Sprint 1 (planificado) — Autenticación y clientes

## Metadatos

| Campo | Valor |
|-------|--------|
| Sprint lógico | 1 de 3 (planificación Scrum del curso) |
| **Ejecución real del incremento** | **2026-12-05** |
| RUN_ID evidencia | `UNAD-20261205T220856Z` |
| Historias | HU-A1, HU-A2, HU-A3 |

## Objetivo del sprint (planificado)

Establecer acceso seguro y gestión básica de clientes por vendedor, base para ventas en Sprint 2.

## Entregables

- API JWT: login, `/me`
- CRUD parcial clientes: crear, listar con `q`, detalle
- Validaciones y unicidad de identificación por vendedor
- Pruebas de aislamiento inter-vendedor

## Desarrollo realizado (2026-12-05)

| Componente | Estado |
|------------|--------|
| `AuthController`, `AuthService`, JWT | Completado |
| `ClienteController`, `ClienteService` | Completado |
| `SecurityConfig`, filtros CORS/JWT | Completado |
| Frontend: login + listado/formulario clientes vendedor | Completado (UI no validada E2E con capturas) |

## Resultados UAT

| HU | Resultado | Evidencia |
|----|-----------|-----------|
| HU-A1 | PASS | `evidence/.../02-sprint1/A1-*.json` |
| HU-A2 | PASS | `A2-create.json`, `A2-invalid.json`, `A2-duplicate.json` |
| HU-A3 | PASS | `A3-list.json`, `A3-detail.json` |

Seguridad cruzada: `06-security/unauth-clientes.txt`, `A3-alien-cliente.txt`.

## Métricas

- Historias comprometidas: 3
- Historias completadas (UAT): 3
- Velocidad (story points académicos asignados): 8/8 planificados para sprint 1

## Riesgos y mitigación

| Riesgo | Mitigación |
|--------|------------|
| Mezcla con repo comercial | Repo independiente + puertos dedicados |
| Fuga de datos entre vendedores | Prueba A3 alien → 404 |

## Retrospectiva breve

- **Bien:** contrato API claro; UAT automatizable desde día 1
- **Mejorar:** documentar credenciales solo en archivos gitignored

## Próximo sprint (planificado)

Sprint 2: ventas, simulación de cuotas y consultas (HU-A4…A6).