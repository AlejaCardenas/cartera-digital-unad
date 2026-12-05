import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonCol, IonGrid, IonRow, IonSpinner } from '@ionic/angular/standalone';
import { forkJoin } from 'rxjs';
import { ClientesService } from '../../../core/services/clientes.service';
import { VentasService } from '../../../core/services/ventas.service';
import { formatCurrency } from '../../../shared/utils/format';

@Component({
  selector: 'app-vendedor-dashboard',
  standalone: true,
  imports: [RouterLink, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonSpinner],
  templateUrl: './vendedor-dashboard.page.html',
  styleUrl: './vendedor-dashboard.page.scss',
})
export class VendedorDashboardPage implements OnInit {
  private readonly clientesService = inject(ClientesService);
  private readonly ventasService = inject(VentasService);

  readonly loading = signal(true);
  readonly totalClientes = signal(0);
  readonly totalVentas = signal(0);
  readonly saldoCartera = signal(0);
  readonly formatCurrency = formatCurrency;

  ngOnInit(): void {
    forkJoin({
      clientes: this.clientesService.listar(),
      ventas: this.ventasService.listar(),
    }).subscribe({
      next: ({ clientes, ventas }) => {
        this.totalClientes.set(clientes.length);
        this.totalVentas.set(ventas.length);
        this.saldoCartera.set(ventas.reduce((s, v) => s + (v.saldoPendiente ?? 0), 0));
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }
}