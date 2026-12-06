import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { LoginPage } from './features/auth/login/login.page';
import { SellerShellComponent } from './layouts/seller-shell/seller-shell.component';
import { AdminShellComponent } from './layouts/admin-shell/admin-shell.component';
import { VendedorDashboardPage } from './features/vendedor/dashboard/vendedor-dashboard.page';
import { ClienteListPage } from './features/vendedor/clientes/cliente-list.page';
import { ClienteFormPage } from './features/vendedor/clientes/cliente-form.page';
import { ClienteDetailPage } from './features/vendedor/clientes/cliente-detail.page';
import { VentaListPage } from './features/vendedor/ventas/venta-list.page';
import { VentaFormPage } from './features/vendedor/ventas/venta-form.page';
import { VentaDetailPage } from './features/vendedor/ventas/venta-detail.page';
import { VentaCuotasPage } from './features/vendedor/ventas/venta-cuotas.page';
import { AbonoListPage } from './features/vendedor/abonos/abono-list.page';
import { AbonoFormPage } from './features/vendedor/abonos/abono-form.page';
import { AbonoHistorialPage } from './features/vendedor/abonos/abono-historial.page';
import { CuotasOverviewPage } from './features/vendedor/cuotas/cuotas-overview.page';
import { AdminDashboardPage } from './features/admin/dashboard/admin-dashboard.page';
import { AdminAbonosPage } from './features/admin/abonos/admin-abonos.page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login', component: LoginPage },
  {
    path: 'vendedor',
    component: SellerShellComponent,
    canActivate: [authGuard, roleGuard(['VENDEDOR'])],
    children: [
      { path: '', component: VendedorDashboardPage },
      { path: 'clientes', component: ClienteListPage },
      { path: 'clientes/nuevo', component: ClienteFormPage },
      { path: 'clientes/:id', component: ClienteDetailPage },
      { path: 'ventas', component: VentaListPage },
      { path: 'ventas/nueva', component: VentaFormPage },
      { path: 'ventas/:id', component: VentaDetailPage },
      { path: 'ventas/:id/cuotas', component: VentaCuotasPage },
      { path: 'ventas/:id/abonos', component: AbonoListPage },
      { path: 'ventas/:id/abono/nuevo', component: AbonoFormPage },
      { path: 'cuotas', component: CuotasOverviewPage },
      { path: 'abonos', component: AbonoHistorialPage },
    ],
  },
  {
    path: 'admin',
    component: AdminShellComponent,
    canActivate: [authGuard, roleGuard(['ADMINISTRADOR'])],
    children: [
      { path: '', component: AdminDashboardPage },
      { path: 'abonos', component: AdminAbonosPage },
    ],
  },
  { path: '**', redirectTo: 'login' },
];