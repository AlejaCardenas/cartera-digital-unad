# Guía de acceso público temporal (Cloudflare Tunnel)

Solución **gratuita y temporal** para sustentación UNAD. No requiere cuenta Cloudflare (Quick Tunnel → `*.trycloudflare.com`).

## Arquitectura

```
Navegador (compañeros/tutor)
        │
        ▼
https://xxxx.trycloudflare.com   ← cloudflared (solo este puerto)
        │
        ▼
ng serve :18200 (modo tunnel)
   ├─ UI Angular
   └─ /api/*  ──proxy──►  Spring Boot :18081 ──► PostgreSQL :15433 (solo localhost)
```

PostgreSQL **no** se publica. El backend permanece en `127.0.0.1`.

## Arranque

```bash
cd /ruta/al/repo/cartera-digital-unad

# Binario local (recomendado si brew/Xcode no está disponible):
# mkdir -p infrastructure/bin
# curl -fsSL -o /tmp/cf.tgz https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-darwin-arm64.tgz
# tar -xzf /tmp/cf.tgz -C infrastructure/bin && chmod +x infrastructure/bin/cloudflared

./scripts/start-public-tunnel.sh
```

El script escribe el enlace en `infrastructure/tunnel/public-url.txt` y `DEMO_PUBLIC.md`.

## Detener

```bash
./scripts/stop-public-tunnel.sh
```

## Credenciales ficticias

Ver `infrastructure/tunnel/DEMO_PUBLIC.md` (generado al iniciar) o `.demo-credentials.local`.

## Mantener activo durante la sustentación

1. Deje el Mac encendido y despierto (desactive suspensión o conecte corriente).
2. No cierre la terminal donde se inició el script (o use los PIDs en `infrastructure/tunnel/`).
3. Compruebe la URL vigente: `cat infrastructure/tunnel/public-url.txt`.
4. Si la URL deja de responder: `./scripts/stop-public-tunnel.sh && ./scripts/start-public-tunnel.sh` (se genera un enlace nuevo).

## Notas

- La URL cambia en cada reinicio del Quick Tunnel.
- El navegador usa mismo origen (`/api` vía proxy). El backend admite además `https://*.trycloudflare.com` por si el `Origin` público llega a Spring.
- PostgreSQL (`15433`) y el backend (`18081`) permanecen solo en localhost.
- Solo datos y usuarios ficticios (`*.example.test`).
