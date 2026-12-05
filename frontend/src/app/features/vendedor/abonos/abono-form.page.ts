import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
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
  IonSelect,
  IonSelectOption,
  IonSpinner,
  IonText,
  IonTextarea,
} from '@ionic/angular/standalone';
import { VentasService } from '../../../core/services/ventas.service';
import { MedioPago } from '../../../core/models';
import { todayIso } from '../../../shared/utils/format';

@Component({
  selector: 'app-abono-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonList,
    IonItem,
    IonInput,
    IonSelect,
    IonSelectOption,
    IonTextarea,
    IonButton,
    IonSpinner,
    IonNote,
    IonText,
  ],
  templateUrl: './abono-form.page.html',
  styleUrl: './abono-form.page.scss',
})
export class AbonoFormPage {
  private readonly fb = inject(FormBuilder);
  private readonly ventasService = inject(VentasService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly ventaId = this.route.snapshot.paramMap.get('id') ?? '';
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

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

  submit(): void {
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
      next: () => void this.router.navigate(['/vendedor/ventas', this.ventaId, 'abonos']),
      error: () => {
        this.loading.set(false);
        this.error.set('No se pudo registrar el abono.');
      },
    });
  }
}