# Informe consolidado de pruebas

## Alcance

Validación funcional de las ocho historias académicas (SCRUM-1…SCRUM-8) sobre el prototipo local TRL 4.

## Método

1. **UAT API** automatizado (`scripts/run-api-uat.py`) contra backend + PostgreSQL.
2. **E2E UI** con Playwright y capturas de pantalla reales.
3. Comprobaciones de seguridad por roles y persistencia en base de datos.

## Resultado

| Suite | Identificador | Resultado |
|-------|---------------|----------|
| UAT API + UI | `UNAD-20261206T152932Z` | **8/8 PASS** |
| Ajuste visual menú / datos demo | `UNAD-20261206T160500Z` | Capturas de interfaz actualizada |

Escenario financiero de referencia: venta **600 000** COP · 6 cuotas · abono efectivo **100 000** → saldo **500 000** · transferencia **50 000** pendiente · tras aprobación → saldo **450 000**.

## Evidencias

- Resumen: [`evidencias/08-validacion-funcional/uat-summary.json`](../evidencias/08-validacion-funcional/uat-summary.json)
- Capturas por historia: [`evidencias/`](../evidencias/)
- Matriz: [`matriz-historias.md`](matriz-historias.md)

Los JSON de respuesta HTTP, logs y corridas preliminares se conservan en respaldo técnico externo; no forman parte del árbol público de presentación.
