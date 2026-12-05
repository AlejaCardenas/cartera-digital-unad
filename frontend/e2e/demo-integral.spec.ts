import { test, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';

const base = process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:18200';
const vendorEmail = process.env.E2E_VENDEDOR_EMAIL || 'vendedor.a@example.test';
const vendorPassword = process.env.E2E_VENDEDOR_PASSWORD || '';
const adminEmail = process.env.E2E_ADMIN_EMAIL || 'admin.unad@example.test';
const adminPassword = process.env.E2E_ADMIN_PASSWORD || '';

const evidenceDir =
  process.env.E2E_EVIDENCE_DIR ||
  path.resolve(__dirname, '../../evidence/current-e2e');

async function shot(page: import('@playwright/test').Page, name: string) {
  fs.mkdirSync(evidenceDir, { recursive: true });
  await page.screenshot({ path: path.join(evidenceDir, name), fullPage: true });
}

test.describe('Demo integral académica', () => {
  test.skip(!vendorPassword || !adminPassword, 'Credenciales E2E no configuradas');

  test('flujo vendedor + admin con capturas', async ({ page }) => {
    const id = `88${Date.now().toString().slice(-8)}`;

    await page.goto(`${base}/login`);
    await expect(page.getByText('Cartera Digital UNAD')).toBeVisible();
    await shot(page, '01-login.png');

    await page.locator('ion-input[formcontrolname="email"] input').fill('bad@example.test');
    await page.locator('ion-input[formcontrolname="password"] input').fill('wrong');
    await page.getByRole('button', { name: 'Ingresar' }).click();
    await expect(page.getByText(/Credenciales/i)).toBeVisible({ timeout: 10000 });
    await shot(page, '02-login-error.png');

    await page.locator('ion-input[formcontrolname="email"] input').fill(vendorEmail);
    await page.locator('ion-input[formcontrolname="password"] input').fill(vendorPassword);
    await page.getByRole('button', { name: 'Ingresar' }).click();
    await page.waitForURL(/\/vendedor/, { timeout: 15000 });
    await shot(page, '03-dashboard-vendedor.png');

    await page.goto(`${base}/vendedor/clientes/nuevo`);
    await page.locator('ion-input[formcontrolname="identificacion"] input').fill(id);
    await page.locator('ion-input[formcontrolname="nombre"] input').fill('Cliente');
    await page.locator('ion-input[formcontrolname="apellidos"] input').fill('E2E');
    await page.locator('ion-input[formcontrolname="telefono"] input').fill('3001234567');
    await shot(page, '04-cliente-form.png');
    await page.getByRole('button', { name: /Registrar|Guardar|Crear/i }).click();
    await page.waitForURL(/\/vendedor\/clientes/, { timeout: 15000 });
    await shot(page, '05-clientes-list.png');

    await page.goto(`${base}/vendedor/ventas/nueva`);
    await page.waitForTimeout(1000);
    await page.locator('ion-select[formcontrolname="clienteId"]').click();
    await page.getByText(/Cliente E2E|E2E/).first().click();
    await page.locator('ion-input[formcontrolname="descripcion"] input').fill('Venta E2E 600000');
    await page.locator('ion-input[formcontrolname="valorTotal"] input').fill('600000');
    await page.locator('ion-input[formcontrolname="numeroCuotas"] input').fill('6');
    await page.getByRole('button', { name: /Simular/i }).click();
    await expect(page.getByText(/Resumen de simulación/i)).toBeVisible({ timeout: 10000 });
    await shot(page, '06-venta-resumen.png');
    await page.getByRole('button', { name: /Confirmar y registrar venta/i }).click();
    await page.waitForURL(/\/vendedor\/ventas\//, { timeout: 15000 });
    await shot(page, '07-venta-detalle.png');

    const ventaUrl = page.url();
    await page.goto(`${ventaUrl}/cuotas`);
    await shot(page, '08-cuotas.png');

    await page.goto(`${ventaUrl.replace(/\/$/, '')}/abono/nuevo`.replace('/cuotas', ''));
    // normalize path
    const baseVenta = ventaUrl.replace(/\/$/, '');
    await page.goto(`${baseVenta}/abono/nuevo`);
    await page.locator('ion-input[formcontrolname="valor"] input').fill('100000');
    await page.locator('ion-select[formcontrolname="medioPago"]').click();
    await page.getByText('EFECTIVO', { exact: true }).click();
    await shot(page, '09-abono-efectivo-form.png');
    await page.getByRole('button', { name: /Registrar|Guardar|Confirmar/i }).click();
    await page.waitForTimeout(1500);
    await shot(page, '10-abono-efectivo-ok.png');

    await page.goto(`${baseVenta}/abono/nuevo`);
    await page.locator('ion-input[formcontrolname="valor"] input').fill('50000');
    await page.locator('ion-select[formcontrolname="medioPago"]').click();
    await page.getByText('TRANSFERENCIA', { exact: true }).click();
    await page.getByRole('button', { name: /Registrar|Guardar|Confirmar/i }).click();
    await page.waitForTimeout(1500);
    await shot(page, '11-abono-pendiente.png');

    await page.goto(baseVenta);
    await shot(page, '12-saldo-500000.png');

    // logout via menu if present
    const logout = page.getByRole('button', { name: /Cerrar sesión|Salir/i });
    if (await logout.count()) {
      await logout.click();
    } else {
      await page.evaluate(() => localStorage.clear());
      await page.goto(`${base}/login`);
    }

    await page.locator('ion-input[formcontrolname="email"] input').fill(adminEmail);
    await page.locator('ion-input[formcontrolname="password"] input').fill(adminPassword);
    await page.getByRole('button', { name: 'Ingresar' }).click();
    await page.waitForURL(/\/admin/, { timeout: 15000 });
    await shot(page, '13-admin-dashboard.png');
    await page.goto(`${base}/admin/abonos`);
    await shot(page, '14-admin-abonos.png');
    const aprobar = page.getByRole('button', { name: /Aprobar/i }).first();
    if (await aprobar.count()) {
      await aprobar.click();
      await page.waitForTimeout(1000);
      await shot(page, '15-abono-aprobado.png');
    }
  });
});
