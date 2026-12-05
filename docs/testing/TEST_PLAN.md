# Plan de pruebas — Cartera Digital UNAD (TRL4)

## 1. Objetivo

Validar que el prototipo académico cumple HU-A1…HU-A8, reglas de negocio y controles de seguridad mínimos, con evidencia reproducible asociada a `RUN_ID`.

## 2. Alcance

| En alcance | Fuera de alcance |
|------------|------------------|
| UAT API automatizado | Carga/stress |
| Pruebas unitarias `CuotaCalculator` | Pentest externo |
| Casos seguridad en UAT | Certificación OWASP completa |
| Humo Playwright login | E2E completo con capturas (pendiente) |

## 3. Entornos

- **Local académico:** PostgreSQL Docker 15433, API 18081, UI 18200
- **Datos:** semilla + datos creados por UAT (cliente/venta efímeros por corrida)

## 4. Estrategia por niveles

```mermaid
flowchart TB
  UT["Unitarias\nMaven backend"]
  API["UAT API\nrun-api-uat.py"]
  SEC["Seguridad\nmismo script"]
  E2E["E2E UI\nPlaywright parcial"]
  UT --> API
  API --> SEC
  API -.-> E2E
```

## 5. Casos principales

Detalle en `UAT_MATRIX.csv` y script `scripts/run-api-uat.py`.

## 6. Criterios de entrada

- `.env` y Postgres healthy
- Backend compilado y en ejecución
- `.demo-credentials.local` presente (no versionado)

## 7. Criterios de salida (DoD pruebas)

- `uat-summary.json` con 8× PASS
- `ASSERTIONS_OK` en consola UAT
- `mvn test` BUILD SUCCESS archivado
- Matriz de trazabilidad actualizada

## 8. Gestión de evidencias

Ruta: `evidence/UNAD-20261205T220856Z/`  
Índice: `docs/academic/EVIDENCE_INDEX.md`

## 9. Roles

| Rol | Responsabilidad |
|-----|-----------------|
| Desarrollador académico | Ejecutar scripts, archivar logs |
| Tutor / revisor | Verificar PASS sin secretos en artefactos |

## 10. Cronograma real

Todas las pruebas documentadas se ejecutaron el **2026-12-05** (corrida vigente RUN_ID).