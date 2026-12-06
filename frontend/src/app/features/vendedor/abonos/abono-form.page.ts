import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonInput,
  IonItem,
  IonList,
  IonNote,
  IonSpinner,
  IonText,
  IonTextarea,
} from '@ionic/angular/standalone';
import { VentasService } from '../../../core/services/ventas.service';
import { MedioPago, Venta } from '../../../core/models';
import { formatCurrency, todayIso } from '../../../shared/utils/format';

@Component({
  selector: 'app-abono-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonList,
    IonItem,
    IonInput,
    IonTextarea,
    IonButton,
    IonSpinner,
    IonNote,
    IonText,
  ],
  templateUrl: './abono-form.page.html',
  styleUrl: './abono-form.page.scss',
})
export class AbonoFormPage implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly ventasService = inject(VentasService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly ventaId = this.route.snapshot.paramMap.get('id') ?? '';
  readonly venta = signal<Venta | null>(null);
  readonly loading = signal(false);
  readonly loadingVenta = signal(true);
  readonly error = signal<string | null>(null);
  readonly confirmado = signal(false);
  readonly formatCurrency = formatCurrency;

  readonly form = this.fb.nonNullable.group({
    valor: [0, [Validators.required, Validators.min(1)]],
    medioPago: ['EFECTIVO' as MedioPago, Validators.required],
    fecha: [todayIso(), Validators.required],
    referencia: [''],
    observacion: [''],
  });

  get esPendiente(): boolean {
    const medio = this.form.controls.medioPago.value;
    return medio === 'TRANSFERENCIA' || medio === 'NEQUI';
  }

  ngOnInit(): void {
    if (!this.ventaId) {
      this.error.set('Venta no encontrada.');
      this.loadingVenta.set(false);
      return;
    }
    this.ventasService.obtener(this.ventaId).subscribe({
      next: (v) => {
        this.venta.set(v);
        this.loadingVenta.set(false);
      },
      error: () => {
        this.error.set('No fue posible cargar la venta.');
        this.loadingVenta.set(false);
      },
    });
  }

  pedirConfirmacion(): void {
    this.error.set(null);
    if (!this.ventaId || this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const valor = Number(this.form.controls.valor.value);
    const saldo = this.venta()?.saldoPendiente ?? 0;
    if (valor > saldo) {
      this.error.set(
        `El monto supera el saldo pendiente (${this.formatCurrency(saldo)}).`,
      );
      return;
    }
    this.confirmado.set(true);
  }

  cancelarConfirmacion(): void {
    this.confirmado.set(false);
  }

  submit(): void {
    if (!this.confirmado()) {
      this.pedirConfirmacion();
      return;
    }
    if (!this.ventaId || this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const raw = this.form.getRawValue();
    const payload = {
      valor: Number(raw.valor),
      medioPago: raw.medioPago,
      fecha: raw.fecha,
      referencia: raw.referencia?.trim() || undefined,
      observacion: raw.observacion?.trim() || undefined,
    };
    this.loading.set(true);
    this.error.set(null);
    this.ventasService.registrarAbono(this.ventaId, payload).subscribe({
      next: (abono) => {
        this.loading.set(false);
        if (abono.estado === 'PENDIENTE') {
          void this.router.navigate(['/vendedor/abonos'], {
            queryParams: { registrado: 'pendiente' },
          });
        } else {
          void this.router.navigate(['/vendedor/ventas', this.ventaId, 'abonos']);
        }
      },
      error: (err) => {
        this.loading.set(false);
        this.confirmado.set(false);
        const code = err?.error?.code as string | undefined;
        if (code === 'MONTO_EXCEDE_SALDO') {
          this.error.set('El monto supera el saldo disponible.');
        } else if (code === 'MONTO_INVALIDO') {
          this.error.set('El monto debe ser mayor que cero.');
        } else {
          this.error.set('No se pudo registrar el abono.');
        }
      },
    });
  }
}
