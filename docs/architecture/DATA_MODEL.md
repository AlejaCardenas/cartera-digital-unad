# Modelo de datos — Cartera Digital UNAD

Fuente canónica de esquema: `backend/src/main/resources/db/migration/V1__schema.sql`.

## Diagrama entidad-relación (lógico)

```mermaid
erDiagram
  USUARIOS ||--o{ CLIENTES : "vendedor_id"
  USUARIOS ||--o{ VENTAS : "vendedor_id"
  CLIENTES ||--o{ VENTAS : "cliente_id"
  VENTAS ||--|{ CUOTAS : "venta_id"
  VENTAS ||--o{ ABONOS : "venta_id"
  USUARIOS ||--o{ ABONOS : "vendedor_id"
  USUARIOS ||--o{ ABONOS : "aprobado_por_id"
  ABONOS ||--o{ APLICACIONES_ABONO : "abono_id"
  CUOTAS ||--o{ APLICACIONES_ABONO : "cuota_id"
```

## Tablas

### `usuarios`

| Columna | Tipo | Notas |
|---------|------|--------|
| `id` | UUID PK | |
| `nombre` | varchar(120) | |
| `email` | varchar(180) UNIQUE | Login |
| `password_hash` | varchar(255) | BCrypt |
| `rol` | varchar(30) | `VENDEDOR`, `ADMINISTRADOR` |
| `estado` | varchar(20) | `ACTIVO` (semilla) |
| `creado_en` | timestamptz | |

### `clientes`

| Columna | Tipo | Notas |
|---------|------|--------|
| `id` | UUID PK | |
| `identificacion` | varchar(40) | Única por vendedor |
| `nombre`, `apellidos` | varchar(80) | |
| `telefono` | varchar(30) | Requerido en API |
| `correo`, `direccion` | opcionales | |
| `vendedor_id` | UUID FK → usuarios | Aislamiento por vendedor |
| `registrado_en` | timestamptz | |

**Restricción:** `UNIQUE (vendedor_id, identificacion)`.

### `ventas`

| Columna | Tipo | Notas |
|---------|------|--------|
| `valor_total` | numeric(14,2) | > 0 |
| `numero_cuotas` | int | > 0, máx. 60 en API |
| `periodicidad` | varchar(20) | `MENSUAL`, `QUINCENAL` |
| `fecha_inicio_pagos` | date | |
| `estado` | varchar(20) | `PENDIENTE`, `PARCIAL`, `PAGADA` |
| `valor_abonado` | numeric(14,2) | Acumulado abonos aprobados |
| `version` | bigint | Optimistic lock |

**Derivado en API:** `saldoPendiente = valorTotal - valorAbonado`.

### `cuotas`

| Columna | Tipo | Notas |
|---------|------|--------|
| `numero_cuota` | int | Orden de aplicación de abonos |
| `fecha_vencimiento` | date | Según periodicidad |
| `valor` | numeric(14,2) | Suma del plan = `valor_total` |
| `valor_pagado` | numeric(14,2) | |
| `estado` | varchar(20) | `PENDIENTE`, `PARCIAL`, `PAGADA`, `VENCIDA` |

### `abonos`

| Columna | Tipo | Notas |
|---------|------|--------|
| `valor` | numeric(14,2) | > 0 |
| `medio_pago` | varchar(30) | `EFECTIVO`, `TRANSFERENCIA`, `NEQUI` |
| `estado` | varchar(20) | `PENDIENTE`, `APROBADO`, `RECHAZADO` |
| `fecha` | date | Fecha del pago |
| `referencia`, `observacion` | opcionales | |
| `aprobado_por_id`, `decidido_en` | | Si aprobado/rechazado |

### `aplicaciones_abono`

Distribución del monto de un abono **aprobado** entre cuotas (waterfall por número de cuota).

## Enumeraciones (dominio Java)

- **Rol:** `VENDEDOR`, `ADMINISTRADOR`
- **MedioPago:** `EFECTIVO`, `TRANSFERENCIA`, `NEQUI`
- **EstadoAbono:** `PENDIENTE`, `APROBADO`, `RECHAZADO`
- **EstadoCuota:** `PENDIENTE`, `PARCIAL`, `PAGADA`, `VENCIDA`
- **EstadoVenta:** `PENDIENTE`, `PARCIAL`, `PAGADA`
- **Periodicidad:** `QUINCENAL`, `MENSUAL`

## Evidencia de persistencia (UAT)

El flujo canónico UAT confirma estados de cuotas tras abonos (p. ej. cuota 1 PAGADA, parcialidades según abonos). Artefactos SQL de laboratorio están en el respaldo técnico externo.