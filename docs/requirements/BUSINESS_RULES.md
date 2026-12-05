# Reglas de negocio — Prototipo académico

Implementación principal en `ClienteService`, `VentaService`, `AbonoService`, `CuotaCalculator`.

## RN-01 Autenticación y roles

- Solo usuarios autenticados acceden a recursos salvo `/api/auth/login` y documentación/health.
- Rol **ADMINISTRADOR** requerido para `/api/admin/**`.
- Operaciones de cartera (clientes, ventas, abonos de vendedor) requieren rol **VENDEDOR**.

## RN-02 Aislamiento por vendedor

- Cada cliente pertenece a un vendedor (`vendedor_id`).
- Un vendedor solo lista y consulta **sus** clientes y ventas.
- Intento de acceso a cliente ajeno: respuesta **404** (`CLIENTE_NOT_FOUND`) — no filtra por existencia global (evita fugas).

## RN-03 Clientes

- Campos obligatorios API: identificación, nombre, apellidos, teléfono.
- Identificación **única por vendedor**; duplicado → **409**.
- Validación fallida → **400**.

## RN-04 Ventas y plan de cuotas

- `valorTotal` > 0; `numeroCuotas` entre 1 y 60.
- Periodicidad: `MENSUAL` (+1 mes) o `QUINCENAL` (+15 días) por cuota.
- **CuotaCalculator:** divide con redondeo hacia abajo en cuotas 1..n-1; última cuota ajusta residuo para que **suma = valorTotal**.
- Simulación (`POST /api/ventas/simular`) no persiste; creación genera cuotas en estado `PENDIENTE`.
- Cliente de la venta debe pertenecer al vendedor autenticado.

## RN-05 Saldo de venta

- `saldoPendiente` refleja solo abonos **aprobados** (actualiza `valor_abonado`).
- Venta totalmente pagada: no admite nuevos abonos (**409** `VENTA_PAGADA`).

## RN-06 Abonos

- Monto > 0; si no, **400** `MONTO_INVALIDO`.
- Monto no puede superar saldo disponible: `saldoPendiente - sum(abonos PENDIENTE)`; exceso → **422** `MONTO_EXCEDE_SALDO`.
- **EFECTIVO:** estado `APROBADO` al crear; aplica a cuotas de inmediato.
- **TRANSFERENCIA / NEQUI:** estado `PENDIENTE`; **no** alteran saldo hasta aprobación.

## RN-07 Aplicación a cuotas (waterfall)

- Al aprobarse, el abono se distribuye en orden ascendente de `numero_cuota`.
- Por cada cuota: se paga hasta agotar saldo de cuota o monto del abono.
- Estados de cuota: `PAGADA` si cubierta; `PARCIAL` si pago parcial y no vencida; puede marcarse `VENCIDA` en parcial si fecha vencimiento < hoy.

## RN-08 Aprobación administrativa

- Solo abonos `PENDIENTE` pueden aprobarse o rechazarse.
- Aprobación valida que el monto no supere saldo pendiente actual.
- Vendedor en endpoints admin → **403**.

## RN-09 Auditoría mínima

- `registrado_en` en abonos y entidades principales.
- `aprobado_por_id` y `decidido_en` en decisiones de abono.

## Escenario de referencia UAT (RUN_ID vigente)

| Paso | Regla ejercitada | Resultado esperado |
|------|------------------|-------------------|
| Venta 600k / 6 cuotas | RN-04 | 6 cuotas de 100k |
| Abono efectivo 100k | RN-06, RN-07 | Saldo 500k; cuota 1 PAGADA |
| Transferencia 50k | RN-06 | PENDIENTE; saldo sigue 500k |
| Aprobación admin 50k | RN-08, RN-07 | Saldo 450k; cuota 2 PARCIAL 50k |