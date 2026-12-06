# Comentarios y evidencias para actualizar Jira (manual)

No se modifica Jira automáticamente. Copiar cada bloque en la incidencia correspondiente.

## SCRUM-1 / HU-A1 — Inicio de sesión
**Estado sugerido:** Done  
**Comentario:** Validado en portal académico. Acceso con credenciales válidas y mensaje de error con inválidas.  
**Evidencia:** `evidence/UNAD-20261206T152932Z/05-e2e/01-login.png`, `02-login-error.png`; API `02-sprint1/A1-*`.

## SCRUM-2 / HU-A2 — Registro de clientes
**Estado sugerido:** Done  
**Comentario:** Formulario con validación de campos obligatorios y confirmación vía detalle del cliente creado.  
**Evidencia:** `05-e2e/04-cliente-form.png`, `05-clientes-list.png`; API `A2-*`.

## SCRUM-3 / HU-A3 — Consulta de clientes
**Estado sugerido:** Done  
**Comentario:** Listado y consulta de datos del cliente del vendedor autenticado.  
**Evidencia:** `05-e2e/05-clientes-list.png`; API `A3-*`.

## SCRUM-4 / HU-A4 — Registro de ventas a crédito
**Estado sugerido:** Done  
**Comentario:** Ingreso de valor y cuotas, simulación con resumen y registro persistente.  
**Evidencia:** `05-e2e/06-venta-resumen.png`, `07-venta-detalle.png`; API `A4-*`.

## SCRUM-5 / HU-A5 — Consulta de ventas y saldos
**Estado sugerido:** Done  
**Comentario:** Consulta de cliente, venta y saldo pendiente en listado/detalle.  
**Evidencia:** `05-e2e/07-venta-detalle.png`, `13-saldo-500000.png`; API `A5-*`.

## SCRUM-6 / HU-A6 — Consulta de cuotas
**Estado sugerido:** Done  
**Comentario:** Tabla de cuotas con fecha, valor y estado.  
**Evidencia:** `05-e2e/08-cuotas.png`, `08b-cuotas-overview.png`; API `A6-*`.

## SCRUM-7 / HU-A7 — Registro de abonos
**Estado sugerido:** Done  
**Comentario:** Validación de monto, confirmación de registro e indicación de estado PENDIENTE para transferencia.  
**Evidencia:** `05-e2e/09-abono-confirm.png`, `10-abono-efectivo-ok.png`, `11-abono-pendiente.png`; API `A7-*`.

## SCRUM-8 / HU-A8 — Consulta historial de abonos
**Estado sugerido:** Done  
**Comentario:** Disponible para rol **Comerciante/Administrador** en `/admin/abonos`. Muestra cliente, fecha, valor y estado (Fase 4).  
**Evidencia:** `05-e2e/15-admin-abonos.png`, `16-abono-aprobado.png`; API `A8-admin-list.json` / historial admin.
