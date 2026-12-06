/**
 * Modo túnel público temporal (Cloudflare):
 * apiBaseUrl vacío → el navegador llama al mismo origen (/api/...),
 * y el proxy de ng serve reenvía al backend local 127.0.0.1:18081.
 * No expone PostgreSQL ni el puerto del backend directamente.
 */
export const environment = {
  production: false,
  apiBaseUrl: '',
};
