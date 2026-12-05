import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonSpinner,
  IonText,
} from '@ionic/angular/standalone';
import { VentasService } from '../../../core/services/ventas.service';
import { Venta } from '../../../core/models';
import { formatCurrency, formatDate } from '../../../shared/utils/format';

@Component({
  selector: 'app-venta-list',
  standalone: true,
  imports: [RouterLink, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonButton, IonSpinner, IonText],
  templateUrl: './venta-list.page.html',
  styleUrl: './venta-list.page.scss',
})
export class VentaListPage implements OnInit {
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
        this.error.set('No fue posible cargar las ventas.');
        this.loading.set(false);
      },
    });
  }
}