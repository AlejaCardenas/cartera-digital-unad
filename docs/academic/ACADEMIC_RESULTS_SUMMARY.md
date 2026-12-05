# Resumen de resultados académicos

**Proyecto:** Cartera Digital UNAD (prototipo independiente TRL4)  
**RUN_ID:** `UNAD-20261205T220856Z`  
**Ejecución:** 2026-12-05

## Objetivo cumplido

Demostrar un sistema funcional de cartera de ventas a crédito con roles vendedor y administrador, validado mediante pruebas automatizadas sobre API REST y PostgreSQL.

## Resultados cuantitativos

| Métrica | Valor |
|---------|--------|
| Historias de usuario MVP | 8 |
| UAT API PASS | **8/8 (100%)** |
| Tests unitarios backend | 2/2 PASS |
| Casos seguridad automatizados | 3/3 PASS |
| Capturas E2E en evidencia | 0 (pendiente) |

## Resultado funcional canónico

Venta **600 000** en **6** cuotas → abono efectivo **100 000** (saldo **500 000**) → transferencia **50 000** pendiente (saldo sin cambio) → aprobación admin → saldo **450 000**; cuotas: **1 PAGADA**, **2 PARCIAL 50 000**, **3–6 PENDIENTE**.

## Artefactos entregables

- Código backend `edu.unad.carteradigital` y frontend Angular/Ionic
- Documentación en `docs/` (arquitectura, requisitos, pruebas, informes)
- Evidencias en `evidence/UNAD-20261205T220856Z/`
- Scripts: `start-*.sh`, `run-api-uat.py`

## Delimitación

No es producto comercial Cartera Digital; no se reutiliza su documentación ni contenido.

## Veredicto sugerido para calificación técnica

**Satisfactorio / Aprobado** en núcleo API y trazabilidad Scrum académica, con **recomendación** de completar evidencia E2E UI para excelencia en presentación.