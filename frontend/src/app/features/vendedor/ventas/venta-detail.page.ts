import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonSpinner, IonText } from '@ionic/angular/standalone';
import { VentasService } from '../../../core/services/ventas.service';
import { Venta } from '../../../core/models';
import { formatCurrency, formatDate } from '../../../shared/utils/format';

@Component({
  selector: 'app-venta-detail',
  standalone: true,
  imports: [RouterLink, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonSpinner, IonText],
  templateUrl: './venta-detail.page.html',
  styleUrl: './venta-detail.page.scss',
})
export class VentaDetailPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly ventasService = inject(VentasService);

  readonly venta = signal<Venta | null>(null);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly formatCurrency = formatCurrency;
  readonly formatDate = formatDate;

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.error.set('Venta no encontrada.');
      this.loading.set(false);
      return;
    }
    this.ventasService.obtener(id).subscribe({
      next: (v) => {
        this.venta.set(v);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('No fue posible cargar la venta.');
        this.loading.set(false);
      },
    });
  }
}