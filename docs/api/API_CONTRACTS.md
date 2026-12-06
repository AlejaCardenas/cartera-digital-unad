# Contratos API REST — Cartera Digital UNAD

- **Base URL local:** `http://127.0.0.1:18081`
- **Autenticación:** JWT Bearer (salvo login)
- **Formato error:** `ErrorResponse` `{ timestamp, status, code, message, details? }`
- **OpenAPI:** `/api-docs` — UI en `/swagger-ui.html`

## Auth — `/api/auth`

### `POST /api/auth/login`

**Body:** `{ "email": string, "password": string }`  
**200:** `{ "token": string, "expiresInMs": number }`  
**401:** credenciales inválidas

### `GET /api/auth/me`

**Auth:** Bearer  
**200:** `{ "id": uuid, "nombre": string, "email": string, "rol": "VENDEDOR"|"ADMINISTRADOR" }`

## Clientes — `/api/clientes` (vendedor)

### `POST /api/clientes` → 201

**Body (ClienteRequest):**

```json
{
  "identificacion": "string",
  "nombre": "string",
  "apellidos": "string",
  "telefono": "string",
  "correo": "string|null",
  "direccion": "string|null"
}
```

**201:** ClienteResponse con `id`, datos y metadatos.

**400** validación | **409** identificación duplicada para el vendedor

### `GET /api/clientes?q=` 

Lista clientes del vendedor; filtro opcional `q` por texto.

### `GET /api/clientes/{id}`

**200** detalle | **404** no encontrado o no pertenece al vendedor

## Ventas — `/api/ventas` (vendedor)

### `POST /api/ventas/simular` → 200

**Body (VentaRequest):**

```json
{
  "clienteId": "uuid",
  "descripcion": "string",
  "valorTotal": 600000,
  "numeroCuotas": 6,
  "periodicidad": "MENSUAL",
  "fechaInicioPagos": "2026-12-20"
}
```

**200:** `{ "sumaCuotas": decimal, "cuotas": [ { "numeroCuota", "fechaVencimiento", "valor" } ] }`

### `POST /api/ventas` → 201

Mismo body; persiste venta + cuotas.

### `GET /api/ventas` | `GET /api/ventas/{id}`

VentaResponse incluye `valorTotal`, `valorAbonado`, `saldoPendiente`, `estado`, lista `cuotas` en detalle.

### `GET /api/ventas/{id}/cuotas`

Lista `CuotaResponse`: `numeroCuota`, `fechaVencimiento`, `valor`, `valorPagado`, `estado`.

## Abonos de venta — `/api/ventas/{id}/abonos` (vendedor)

### `POST` → 201

**Body (AbonoRequest):**

```json
{
  "valor": 100000,
  "medioPago": "EFECTIVO",
  "fecha": "2026-12-05",
  "referencia": "opcional",
  "observacion": "opcional"
}
```

**MedioPago:** `EFECTIVO` | `TRANSFERENCIA` | `NEQUI`

**201 AbonoResponse:** `id`, `ventaId`, `valor`, `medioPago`, `estado`, `fecha`, etc.

### `GET /api/ventas/{id}/abonos`

Historial de abonos de la venta.

## Admin — `/api/admin/abonos` (administrador)

### `GET /api/admin/abonos?estado=PENDIENTE`

Lista global (filtro opcional por estado).

### `PATCH /api/admin/abonos/{id}/aprobar` → 200

Aprueba abono pendiente y aplica a cuotas.

### `PATCH /api/admin/abonos/{id}/rechazar` → 200

Rechaza sin impacto en saldo.

**403** si no es administrador.

## Códigos de error de negocio (muestra)

| code | HTTP | Contexto |
|------|------|----------|
| `CLIENTE_NOT_FOUND` | 404 | Cliente ajeno o inexistente |
| `VENTA_NOT_FOUND` | 404 | Venta ajena |
| `MONTO_EXCEDE_SALDO` | 422 | Abono mayor que disponible |
| `MONTO_INVALIDO` | 400 | valor ≤ 0 |
| `VENTA_PAGADA` | 409 | Venta cerrada |
| `ABONO_NO_PENDIENTE` | 409 | Doble decisión |
| `FORBIDDEN` | 403 | Rol incorrecto |

## Evidencia contractual

Resumen de aceptación: `evidencias/08-validacion-funcional/uat-summary.json`. Artefactos JSON detallados en respaldo técnico externo.