import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonButton, IonSpinner, IonText } from '@ionic/angular/standalone';
import { VentasService } from '../../../core/services/ventas.service';
import { Cuota } from '../../../core/models';
import { formatCurrency, formatDate } from '../../../shared/utils/format';

@Component({
  selector: 'app-venta-cuotas',
  standalone: true,
  imports: [RouterLink, IonButton, IonSpinner, IonText],
  templateUrl: './venta-cuotas.page.html',
  styleUrl: './venta-cuotas.page.scss',
})
export class VentaCuotasPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly ventasService = inject(VentasService);

  readonly cuotas = signal<Cuota[]>([]);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly ventaId = this.route.snapshot.paramMap.get('id') ?? '';
  readonly formatCurrency = formatCurrency;
  readonly formatDate = formatDate;

  ngOnInit(): void {
    if (!this.ventaId) {
      this.error.set('Venta no encontrada.');
      this.loading.set(false);
      return;
    }
    this.ventasService.listarCuotas(this.ventaId).subscribe({
      next: (data) => {
        this.cuotas.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('No fue posible cargar las cuotas.');
        this.loading.set(false);
      },
    });
  }
}