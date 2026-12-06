# Validación TRL 4

## Definición aplicada

**TRL 4:** validación de componentes en un entorno de laboratorio controlado que simula la operación de un micro-negocio (API, base de datos persistente y portal web).

Este entregable **no** afirma TRL 5 o superior.

## Componentes validados

| Componente | Entorno | Evidencia |
|------------|---------|-----------|
| API Spring Boot | Local + PostgreSQL Docker | UAT 8/8 PASS |
| Persistencia Flyway/JPA | PostgreSQL 16 | Corrida `UNAD-20261206T152932Z` |
| Seguridad JWT y roles | Mismo entorno | Separación vendedor / administrador |
| Portal Angular/Ionic | `127.0.0.1:18200` | E2E UI + capturas en `evidencias/` |

## Veredicto

**Aprobado para TRL 4:** las ocho historias demuestran funcionamiento integrado en entorno controlado, con evidencia de interfaz y de aceptación automatizada.

## Límites del prototipo

- Uso académico / demostración; no es un despliegue productivo.
- Sin HTTPS obligatorio en local.
- Cierre administrativo de sprints 2 y 3 en Jira pendiente.
