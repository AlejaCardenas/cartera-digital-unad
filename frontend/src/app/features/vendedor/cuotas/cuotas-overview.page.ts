import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton, IonSpinner, IonText } from '@ionic/angular/standalone';
import { VentasService } from '../../../core/services/ventas.service';
import { Venta } from '../../../core/models';
import { formatCurrency, formatDate } from '../../../shared/utils/format';

@Component({
  selector: 'app-cuotas-overview',
  standalone: true,
  imports: [RouterLink, IonButton, IonSpinner, IonText],
  templateUrl: './cuotas-overview.page.html',
  styleUrl: './cuotas-overview.page.scss',
})
export class CuotasOverviewPage implements OnInit {
  private readonly ventasService = inject(VentasService);

  readonly ventas = signal<Venta[]>([]);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly formatCurrency = formatCurrency;
  readonly formatDate = formatDate;

  ngOnInit(): void {
    this.ventasService.listar().subscribe({
      next: (data) => {
        this.ventas.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('No fue posible cargar las ventas para consultar cuotas.');
        this.loading.set(false);
      },
    });
  }
}
