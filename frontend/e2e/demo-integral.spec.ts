import { test, expect } from '@playwright/test';
import path from 'path';
import fs from 'fs';

const base = process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:18200';
const vendorEmail = process.env.E2E_VENDEDOR_EMAIL || 'vendedor.a@example.test';
const vendorPassword = process.env.E2E_VENDEDOR_PASSWORD || '';
const adminEmail = process.env.E2E_ADMIN_EMAIL || 'admin.unad@example.test';
const adminPassword = process.env.E2E_ADMIN_PASSWORD || '';

const evidenceDir = path.resolve(
  process.env.E2E_EVIDENCE_DIR || path.join(__dirname, '../../evidence/current-e2e'),
);

async function shot(page: import('@playwright/test').Page, name: string) {
  fs.mkdirSync(evidenceDir, { recursive: true });
  await page.screenshot({ path: path.join(evidenceDir, name), fullPage: true });
}

async function login(page: import('@playwright/test').Page, email: string, password: string) {
  await page.goto(`${base}/login`);
  await page.locator('input[formcontrolname="email"]').fill(email);
  await page.locator('input[formcontrolname="password"]').fill(password);
  await page.getByRole('button', { name: 'Iniciar sesión' }).click();
}

test.describe('Demo integral académica', () => {
  test.skip(!vendorPassword || !adminPassword, 'Credenciales E2E no configuradas');

  test('flujo vendedor + admin con capturas SCRUM 1-8', async ({ page }) => {
    test.setTimeout(180_000);
    const id = `88${Date.now().toString().slice(-8)}`;

    await page.goto(`${base}/login`);
    await expect(page.getByText('CARTERA DIGITAL')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Inicio de sesión' })).toBeVisible();
    await shot(page, '01-login.png');

    await page.getByRole('button', { name: 'Probar acceso inválido' }).click();
    await expect(page.getByRole('alert')).toContainText(/Credenciales inválidas/i, { timeout: 10000 });
    await shot(page, '02-login-error.png');

    await login(page, vendorEmail, vendorPassword);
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
    await expect(page.getByRole('heading', { name: /Nueva venta/i })).toBeVisible();
    const clienteSelect = page.locator('select[formcontrolname="clienteId"]');
    const clienteOption = clienteSelect.locator('option', { hasText: 'Cliente E2E' }).last();
    await expect(clienteOption).toBeAttached({ timeout: 15000 });
    const clienteValue = await clienteOption.getAttribute('value');
    await clienteSelect.selectOption(clienteValue!);
    await page.locator('ion-input[formcontrolname="descripcion"] input').fill('Venta E2E 600000');
    await page.locator('ion-input[formcontrolname="valorTotal"] input').fill('600000');
    await page.locator('ion-input[formcontrolname="numeroCuotas"] input').fill('6');
    await page.getByRole('button', { name: /Simular/i }).click();
    await expect(page.getByText(/Resumen de simulación/i)).toBeVisible({ timeout: 15000 });
    await shot(page, '06-venta-resumen.png');
    await page.getByRole('button', { name: /Confirmar y registrar venta/i }).click();
    await page.waitForURL(/\/vendedor\/ventas\/[0-9a-f-]{36}/i, { timeout: 15000 });
    await shot(page, '07-venta-detalle.png');

    const ventaUrl = page.url().replace(/\/$/, '');
    expect(ventaUrl).toMatch(/\/vendedor\/ventas\/[0-9a-f-]{36}$/i);
    await page.goto(`${ventaUrl}/cuotas`);
    await shot(page, '08-cuotas.png');

    await page.goto(`${base}/vendedor/cuotas`);
    await expect(page.getByRole('heading', { name: /Consulta de cuotas/i })).toBeVisible();
    await shot(page, '08b-cuotas-overview.png');

    await page.goto(`${ventaUrl}/abono/nuevo`);
    await expect(page.getByText(/Saldo pendiente/i)).toBeVisible({ timeout: 10000 });
    await page.locator('ion-input[formcontrolname="valor"] input').fill('100000');
    await page.getByRole('button', { name: /Continuar/i }).click();
    await expect(page.getByText(/Confirma el registro/i)).toBeVisible({ timeout: 10000 });
    await shot(page, '09-abono-confirm.png');
    await page.getByRole('button', { name: /Confirmar registro/i }).click();
    await page.waitForURL(/\/vendedor\/ventas\/[0-9a-f-]{36}\/abonos/i, { timeout: 15000 });
    await shot(page, '10-abono-efectivo-ok.png');

    await page.goto(`${ventaUrl}/abono/nuevo`);
    await expect(page.getByText(/Saldo pendiente/i)).toBeVisible({ timeout: 10000 });
    await page.locator('ion-input[formcontrolname="valor"] input').fill('50000');
    await page.locator('select[formcontrolname="medioPago"]').selectOption('TRANSFERENCIA');
    await page.getByRole('button', { name: /Continuar/i }).click();
    await page.getByRole('button', { name: /Confirmar registro/i }).click();
    await page.waitForURL(/\/vendedor\/abonos/, { timeout: 15000 });
    await shot(page, '11-abono-pendiente.png');

    await page.goto(`${base}/vendedor/abonos`);
    await expect(page.getByRole('heading', { name: /Historial de abonos/i })).toBeVisible();
    await expect(page.getByText(/Cliente E2E|E2E/i).first()).toBeVisible({ timeout: 10000 });
    await shot(page, '12-historial-abonos.png');

    await page.goto(ventaUrl);
    await shot(page, '13-saldo-500000.png');

    await page.evaluate(() => localStorage.clear());
    await login(page, adminEmail, adminPassword);
    await page.waitForURL(/\/admin/, { timeout: 15000 });
    await expect(page.getByRole('heading', { name: /comerciante|administrador/i })).toBeVisible({
      timeout: 10000,
    });
    await shot(page, '14-admin-dashboard.png');
    await page.goto(`${base}/admin/abonos`);
    await expect(page.getByRole('heading', { name: /Historial de abonos/i })).toBeVisible();
    await expect(page.locator('table.data-table th', { hasText: 'Cliente' })).toBeVisible();
    await expect(page.locator('table.data-table th', { hasText: 'Fecha' })).toBeVisible();
    await expect(page.locator('table.data-table th', { hasText: 'Valor' })).toBeVisible();
    await expect(page.locator('table.data-table th', { hasText: 'Estado' })).toBeVisible();
    await shot(page, '15-admin-abonos.png');
    const aprobar = page.getByRole('button', { name: /Aprobar/i }).first();
    if (await aprobar.count()) {
      await aprobar.click();
      await page.waitForTimeout(1000);
      await shot(page, '16-abono-aprobado.png');
    }
  });
});
