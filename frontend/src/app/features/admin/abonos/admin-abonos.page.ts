import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonButton, IonSpinner, IonText } from '@ionic/angular/standalone';
import { AdminAbonosService } from '../../../core/services/admin-abonos.service';
import { Abono, EstadoAbono } from '../../../core/models';
import { EstadoAbonoBadgeComponent } from '../../../shared/components/estado-abono-badge/estado-abono-badge.component';
import { formatCurrency, formatDate } from '../../../shared/utils/format';

@Component({
  selector: 'app-admin-abonos',
  standalone: true,
  imports: [FormsModule, IonButton, IonSpinner, IonText, EstadoAbonoBadgeComponent],
  templateUrl: './admin-abonos.page.html',
  styleUrl: './admin-abonos.page.scss',
})
export class AdminAbonosPage implements OnInit {
  private readonly adminAbonos = inject(AdminAbonosService);

  readonly abonos = signal<Abono[]>([]);
  readonly loading = signal(true);
  readonly actionId = signal<string | null>(null);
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
    this.adminAbonos.listar(this.filtroEstado() || undefined).subscribe({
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

  aprobar(id: string): void {
    this.actionId.set(id);
    this.adminAbonos.aprobar(id).subscribe({
      next: () => {
        this.actionId.set(null);
        this.cargar();
      },
      error: () => {
        this.actionId.set(null);
        this.error.set('No se pudo aprobar el abono.');
      },
    });
  }

  rechazar(id: string): void {
    this.actionId.set(id);
    this.adminAbonos.rechazar(id).subscribe({
      next: () => {
        this.actionId.set(null);
        this.cargar();
      },
      error: () => {
        this.actionId.set(null);
        this.error.set('No se pudo rechazar el abono.');
      },
    });
  }
}
