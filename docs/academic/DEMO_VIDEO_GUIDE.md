# Guion de demostración (máx. 4 minutos)

**Portal:** `http://127.0.0.1:18200/login`  
**Usuarios demo:** `vendedor.a@example.test` · `admin.unad@example.test` (claves en `.demo-credentials.local`)  
**Objetivo:** mostrar las ocho historias desde el portal web.

| Tiempo | Historia | Acción en pantalla | Qué decir |
|--------|----------|--------------------|-----------|
| 0:00–0:25 | HU-A1 | Login inválido → mensaje; login vendedor OK | “Acceso con validación de credenciales.” |
| 0:25–0:50 | HU-A2 / A3 | Nuevo cliente → lista/detalle | “Registro con datos obligatorios y consulta.” |
| 0:50–1:40 | HU-A4 / A5 | Nueva venta: valor, 6 cuotas, simular, confirmar; ver saldo | “Venta a crédito con resumen y saldo pendiente.” |
| 1:40–2:10 | HU-A6 | Abrir cuotas | “Cada cuota muestra fecha, valor y estado.” |
| 2:10–2:55 | HU-A7 | Abono efectivo con confirmación; abono transferencia pendiente | “Se valida el monto y se indica estado pendiente.” |
| 2:55–3:40 | HU-A8 | Cerrar sesión; entrar como admin; Historial de abonos | “El comerciante/administrador consulta cliente, fecha, valor y estado.” |
| 3:40–4:00 | Cierre | Aprobar pendiente si aplica; mostrar saldo | “Ciclo completo validado en entorno TRL 4.” |

**Notas de grabación:** resolución ≥1280×720; no mostrar `.demo-credentials.local`; narrar en español; evitar paneles de DevTools.
