# Cartera Digital: aplicación web para la gestión de ventas a crédito de pequeños comerciantes

Prototipo académico **TRL 4** — Proyecto de Ingeniería II (UNAD), grupo **202337121_46**, Fase 5.

Repositorio: https://github.com/AlejaCardenas/cartera-digital-unad

## Problema

Los pequeños comerciantes suelen registrar ventas a crédito, cuotas y abonos en papel o hojas de cálculo, con riesgo de errores y poca visibilidad del saldo pendiente.

## Solución

Aplicación web que permite al **vendedor** autenticarse, gestionar clientes, registrar ventas a crédito con plan de cuotas, registrar abonos y consultar saldos; y al **comerciante/administrador** consultar el historial de abonos y aprobar transferencias pendientes.

## Funcionalidades

1. Inicio de sesión con validación de credenciales  
2. Registro y consulta de clientes  
3. Registro de ventas a crédito con resumen  
4. Consulta de saldos y cuotas  
5. Registro de abonos (efectivo y transferencia pendiente)  
6. Historial de abonos para el administrador  

## Tecnologías

Java 21 · Spring Boot · PostgreSQL · Angular 20 · Ionic 8 · Docker · JWT

## Arquitectura

Portal web → API REST (JWT) → PostgreSQL.  
Detalle: [`docs/arquitectura.md`](docs/arquitectura.md)

## Instalación

```bash
cp .env.example .env
./scripts/start-infra.sh
./scripts/start-backend.sh
./scripts/start-frontend.sh
```

Guía completa: [`docs/instalacion.md`](docs/instalacion.md)  
Portal local: http://127.0.0.1:18200/login

## Resultados de validación

Las **ocho historias** (SCRUM-1…SCRUM-8) fueron validadas con UAT API y pruebas de interfaz (**PASS**).  
Corrida de referencia: `UNAD-20261206T152932Z`.

- Matriz: [`docs/matriz-historias.md`](docs/matriz-historias.md)  
- Informe de pruebas: [`docs/informe-pruebas.md`](docs/informe-pruebas.md)  
- Validación TRL 4: [`docs/validacion-trl4.md`](docs/validacion-trl4.md)  
- Guía de demostración: [`docs/guia-demostracion.md`](docs/guia-demostracion.md)

> Las ocho historias están finalizadas (34 puntos de historia). Los sprints 2 y 3 quedaron pendientes de cierre administrativo en Jira.

## Capturas representativas

![Inicio de sesión](evidencias/09-poster/01-inicio-sesion.png)

![Listado de clientes](evidencias/09-poster/02-listado-clientes.png)

![Historial de abonos (administrador)](evidencias/09-poster/06-historial-administrador.png)

Selección para póster: [`evidencias/09-poster/`](evidencias/09-poster/). Índice completo: [`evidencias/README.md`](evidencias/README.md)

## Enlaces

| Recurso | URL |
|---------|-----|
| Jira académico | https://unadproyectocarteradigital.atlassian.net |
| Prototipo Figma | https://www.figma.com/design/sp8RO98hdGNKEK4jWscUIS/Cartera-Digital---Prototipos-UNAD |
| Evidencias | [`evidencias/`](evidencias/) |

## Alcance

Prototipo educativo. Datos de demostración ficticios (`@example.test`). No utilizar como sistema de producción.
