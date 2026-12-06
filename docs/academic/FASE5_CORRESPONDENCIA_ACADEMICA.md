# Correspondencia académica Fase 3 / Fase 4 ↔ implementación

**Fuentes incorporadas al repo:**  
`docs/academic/source/F3_202337121_46.pdf`, `F4_46.pdf`, guía Fase 5.  
**Proyecto:** solo `cartera-digital-unad`.  
**Fecha verificación:** 2026-12-06.

## 1. Historias (Fase 3/4 / Jira) vs implementación

| Código académico | Título (Fase 4) | Rol | Criterio UAT (síntesis) | Implementación | Estado |
|------------------|-----------------|-----|-------------------------|----------------|--------|
| HU-A1 / SCRUM-1 | Iniciar sesión | Vendedor (también admin) | Acceso válido; error si inválido | `/login` | **CUMPLE** |
| HU-A2 / SCRUM-2 | Registrar cliente | Vendedor | Obligatorios + confirmación | `/vendedor/clientes/nuevo` → detalle | **CUMPLE** |
| HU-A3 / SCRUM-3 | Consultar clientes | Vendedor | Lista y datos | listado + detalle | **CUMPLE** |
| HU-A4 / SCRUM-4 | Registrar venta a crédito | Vendedor | Valor, cuotas, resumen | simular + confirmar | **CUMPLE** |
| HU-A5 / SCRUM-5 | Consultar ventas y saldos | Vendedor | Cliente, venta, saldo | `/vendedor/ventas` | **CUMPLE** |
| HU-A6 / SCRUM-6 | Consultar cuotas | Vendedor | Fecha, valor, estado | `/ventas/:id/cuotas` + overview | **CUMPLE** |
| HU-A7 / SCRUM-7 | Registrar abono | Vendedor | Validar monto; confirmar; pendiente | formulario con confirmación | **CUMPLE** |
| HU-A8 / SCRUM-8 | Consultar abonos | **Comerciante/Administrador** | Cliente, fecha, valor, estado | `/admin/abonos` historial tabular | **CUMPLE** (ajustado) |

**Hallazgo corregido:** en la reestructuración previa, SCRUM-8 se expuso también como historial de vendedor. Según Fase 4, HU-A8 es de supervisión del **Comerciante/Administrador**. Se reetiquetó y tabularizó `/admin/abonos` como historial oficial SCRUM-8; se conservó el historial del vendedor como apoyo operativo (fuera del criterio evaluable de HU-A8).

## 2. Quince pantallas / estados Figma (Fase 4)

| # | Pantalla / estado Figma | Ruta / comportamiento actual | Correspondencia |
|---|-------------------------|------------------------------|-----------------|
| 1 | HU-A1 Inicio de sesión | `/login` portal partido | Alineada |
| 2 | HU-A2 Registrar cliente | formulario clientes | Funcional; visual portal |
| 3 | HU-A3 Listado clientes | lista clientes | Funcional |
| 4 | HU-A4 Registrar venta | venta + resumen simulación | Funcional |
| 5 | HU-A5 Ventas y saldos | lista ventas | Funcional |
| 6 | HU-A6 Detalle cuotas | tabla cuotas | Funcional |
| 7 | HU-A7 Registrar abono | formulario + confirmación | Funcional |
| 8 | HU-A8 Consulta abonos (admin) | historial admin | **Ajustada** |
| 9 | Cliente registrado | navegación a detalle tras alta | Cubierta |
| 10 | Venta registrada | detalle venta post-alta | Cubierta |
| 11 | Abono registrado | listado/historial post-alta | Cubierta |
| 12 | Credenciales incorrectas | alert en login | Cubierta |
| 13 | Campos obligatorios | validación formularios | Cubierta |
| 14 | Monto inválido | validación abono vs saldo / API | Cubierta |
| 15 | Detalle del cliente | `/vendedor/clientes/:id` | Cubierta |

Diferencias visuales menores (tokens Ionic residuales en formularios) **no bloquean** el alcance académico documentado.

## 3. Correcciones aplicadas en esta verificación

1. UI admin: título/menú **Historial de abonos**, rol **Comerciante/Administrador**, tabla Cliente/Fecha/Valor/Estado.
2. Documentación de backlog y trazabilidad alineada a Fase 4 (HU-A8 = SCRUM-8 admin).
3. Entregables Fase 5: póster, resumen ES/EN, guion demo, comentarios Jira.
