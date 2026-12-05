# Resultados de pruebas — RUN_ID `UNAD-20261205T220856Z`

**Fecha ejecución:** 2026-12-05  
**Veredicto API UAT:** **APROBADO** (8/8 historias PASS)

## Resumen ejecutivo

| Nivel | Ejecutados | Pass | Fail | Pendiente |
|-------|------------|------|------|-----------|
| Unitarias backend | 2 | 2 | 0 | — |
| UAT API (HU-A1…A8) | 8 | 8 | 0 | — |
| Seguridad (script UAT) | 3 | 3 | 0 | — |
| E2E Playwright + capturas | — | parcial | — | capturas `05-e2e/` |

Fuente agregada: `evidence/UNAD-20261205T220856Z/08-final/uat-summary.json`

```json
{
  "runId": "UNAD-20261205T220856Z",
  "historias": { "HU-A1": "PASS", ... "HU-A8": "PASS" },
  "saldoFinal": 450000.0
}
```

## Escenario financiero verificado

| Evento | Saldo pendiente |
|--------|-----------------|
| Venta creada (600 000, 6 cuotas) | 600 000 |
| Abono efectivo 100 000 (aprobado) | 500 000 |
| Abono transferencia 50 000 (pendiente) | 500 000 |
| Aprobación administrativa | **450 000** |

## Estado de cuotas (persistencia SQL)

| Nº | Valor | Pagado | Estado |
|----|-------|--------|--------|
| 1 | 100 000 | 100 000 | PAGADA |
| 2 | 100 000 | 50 000 | PARCIAL |
| 3–6 | 100 000 | 0 | PENDIENTE |

Archivo: `evidence/.../07-persistence/cuotas.sql.txt`

## Pruebas unitarias

- Clase: `edu.unad.carteradigital.service.CuotaCalculatorTest`
- Resultado: **Tests run: 2, Failures: 0**
- Log: `08-final/unit-tests.log`

## Identificadores de datos de la corrida

| Entidad | UUID (evidencia) |
|---------|------------------|
| Venta UAT | `a27572b3-8b88-484a-9c1c-6eda670e7c40` |
| Cliente UAT | `f1928619-9812-4810-bad5-b4396f07b7fc` |

## Reproducibilidad

```bash
python3 scripts/run-api-uat.py
cd backend && mvn test
```

Precondición: `.demo-credentials.local` configurado (ver runbook).

## Observaciones

- Corrida anterior `UNAD-20261205T220820Z` existe en `evidence/`; la documentación académica cita la corrida **220856Z** como vigente (`docs/RUN_ID.txt`).
- UI E2E: ejecutar Playwright y archivar screenshots en `05-e2e/` para cerrar brecha documental.