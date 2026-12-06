import { test, expect } from '@playwright/test';

/**
 * Recorrido integral de demostración (requiere API en :18081 y datos semilla).
 * Marque test.skip como false cuando el backend esté disponible en CI/local.
 */
const apiDisponible = process.env['E2E_API_READY'] === 'true';

test.describe('Cartera Digital UNAD — humo E2E', () => {
  test('muestra login y navega al área vendedor cuando la API responde', async ({ page }) => {
    test.skip(!apiDisponible, 'Defina E2E_API_READY=true cuando el backend esté arriba.');

    await page.goto('/login');
    await expect(page.getByRole('heading', { name: 'Inicio de sesión' })).toBeVisible();

    await page.locator('input[formcontrolname="email"]').fill('vendedor.a@example.test');
    await page.locator('input[formcontrolname="password"]').fill(process.env['E2E_VENDEDOR_PASSWORD'] ?? 'demo');
    await page.getByRole('button', { name: 'Iniciar sesión' }).click();

    await expect(page.getByText('Panel del vendedor')).toBeVisible({ timeout: 15_000 });
  });

  test('carga pantalla de login sin API', async ({ page }) => {
    await page.goto('/login');
    await expect(page.getByRole('button', { name: 'Iniciar sesión' })).toBeVisible();
    await expect(page.getByText('CARTERA DIGITAL')).toBeVisible();
  });
});
