import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { IonButton, IonSpinner, IonText } from '@ionic/angular/standalone';
import { AbonosService } from '../../../core/services/abonos.service';
import { Abono, EstadoAbono } from '../../../core/models';
import { EstadoAbonoBadgeComponent } from '../../../shared/components/estado-abono-badge/estado-abono-badge.component';
import { formatCurrency, formatDate } from '../../../shared/utils/format';

@Component({
  selector: 'app-abono-historial',
  standalone: true,
  imports: [
    RouterLink,
    FormsModule,
    IonButton,
    IonSpinner,
    IonText,
    EstadoAbonoBadgeComponent,
  ],
  templateUrl: './abono-historial.page.html',
  styleUrl: './abono-historial.page.scss',
})
export class AbonoHistorialPage implements OnInit {
  private readonly abonosService = inject(AbonosService);

  readonly abonos = signal<Abono[]>([]);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly filtroEstado = signal<EstadoAbono | ''>('');
  readonly formatCurrency = formatCurrency;
  readonly formatDate = formatDate;

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.loading.set(true);
    this.error.set(null);
    this.abonosService.historial(this.filtroEstado() || undefined).subscribe({
      next: (data) => {
        this.abonos.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('No fue posible cargar el historial de abonos.');
        this.loading.set(false);
      },
    });
  }

  onFiltroChange(value: EstadoAbono | ''): void {
    this.filtroEstado.set(value);
    this.cargar();
  }
}
