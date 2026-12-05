import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonSpinner, IonText } from '@ionic/angular/standalone';
import { VentasService } from '../../../core/services/ventas.service';
import { Abono } from '../../../core/models';
import { EstadoAbonoBadgeComponent } from '../../../shared/components/estado-abono-badge/estado-abono-badge.component';
import { formatCurrency, formatDate } from '../../../shared/utils/format';

@Component({
  selector: 'app-abono-list',
  standalone: true,
  imports: [
    RouterLink,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton,
    IonSpinner,
    IonText,
    EstadoAbonoBadgeComponent,
  ],
  templateUrl: './abono-list.page.html',
  styleUrl: './abono-list.page.scss',
})
export class AbonoListPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly ventasService = inject(VentasService);

  readonly abonos = signal<Abono[]>([]);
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
    this.ventasService.listarAbonos(this.ventaId).subscribe({
      next: (data) => {
        this.abonos.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('No fue posible cargar los abonos.');
        this.loading.set(false);
      },
    });
  }
}