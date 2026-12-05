import { Component, Input } from '@angular/core';
import { EstadoAbono } from '../../../core/models';

@Component({
  selector: 'app-estado-abono-badge',
  standalone: true,
  template: `<span class="badge" [attr.data-estado]="estado">{{ etiqueta }}</span>`,
  styles: `
    .badge {
      display: inline-block;
      padding: 0.2rem 0.55rem;
      border-radius: 999px;
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.02em;
    }
    .badge[data-estado='APROBADO'] {
      background: rgba(46, 125, 79, 0.15);
      color: var(--cdu-success);
    }
    .badge[data-estado='PENDIENTE'] {
      background: rgba(212, 160, 23, 0.18);
      color: var(--cdu-pending);
    }
    .badge[data-estado='RECHAZADO'] {
      background: rgba(198, 40, 40, 0.12);
      color: var(--cdu-error);
    }
  `,
})
export class EstadoAbonoBadgeComponent {
  @Input({ required: true }) estado!: EstadoAbono;

  get etiqueta(): string {
    switch (this.estado) {
      case 'APROBADO':
        return 'Aprobado';
      case 'PENDIENTE':
        return 'Pendiente';
      case 'RECHAZADO':
        return 'Rechazado';
      default:
        return this.estado;
    }
  }
}