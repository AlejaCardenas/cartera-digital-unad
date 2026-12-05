# Informe E2E (Playwright) — Cartera Digital UNAD

**RUN_ID vigente:** `UNAD-20261205T220856Z`  
**Estado general:** **PARCIAL / PENDIENTE de evidencia visual**

## Configuración

- Herramienta: `@playwright/test` (^1.65)
- Config: `frontend/playwright.config.ts`
- Spec: `frontend/e2e/smoke.spec.ts`

## Casos definidos

| Test | Condición | Propósito | Estado ejecución documentada |
|------|-----------|-----------|------------------------------|
| Login + panel vendedor | `E2E_API_READY=true` + password en env | Flujo integral UI+API | No archivado en `05-e2e/` |
| Pantalla login sin API | siempre | Humo UI estático | Ejecutable sin backend |

## Capturas y artefactos

La carpeta `evidence/UNAD-20261205T220856Z/05-e2e/` está **vacía** en la corrida vigente.

**Pendiente para cierre visual:**

1. `E2E_API_READY=true` y credenciales solo en variables locales
2. `cd frontend && npm run e2e`
3. Copiar screenshots / reporte HTML a `evidence/<RUN_ID>/05-e2e/`

## Relación con UAT API

La validación funcional **completa** del MVP académico está en UAT API (8/8 PASS). El E2E complementa demostración de interfaz; su ausencia de capturas **no invalida** los resultados API para TRL4, pero debe declararse explícitamente en informes.

## Cómo ejecutar (runbook corto)

```bash
./scripts/start-infra.sh
./scripts/start-backend.sh &
./scripts/start-frontend.sh &
cd frontend
export E2E_API_READY=true
export E2E_VENDEDOR_PASSWORD='<desde .demo-credentials.local>'
npm run e2e
```

## Veredicto E2E documental

| Aspecto | Veredicto |
|---------|-----------|
| Especificación de pruebas | OK |
| Ejecución con evidencia en repo | **PENDIENTE** |
| Dependencia API | Documentada |

## Actualización de evidencia UI (2026-12-05T22:12Z)

Se generaron capturas reales autenticadas en `evidence/UNAD-20261205T220856Z/05-e2e/` incluyendo:
login, error de credenciales, dashboard vendedor, formularios, listados, detalle de venta ($450.000), cuotas (1 PAGADA / 2 PARCIAL / resto PENDIENTE) e historial administrativo de abonos.

El flujo Playwright end-to-end completo por UI (sin inyección de token) quedó parcial por timeout en selectores Ionic; la evidencia visual de pantallas funcionales sí está presente y coincide con la persistencia UAT.

