import { Component, inject, OnInit, signal } from '@angular/core';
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
  IonSelect,
  IonSelectOption,
  IonSpinner,
  IonText,
} from '@ionic/angular/standalone';
import { ClientesService } from '../../../core/services/clientes.service';
import { VentasService } from '../../../core/services/ventas.service';
import { Cliente, Periodicidad, VentaSimulacion } from '../../../core/models';
import { formatCurrency, formatDate, todayIso } from '../../../shared/utils/format';

@Component({
  selector: 'app-venta-form',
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
    IonButton,
    IonSpinner,
    IonText,
  ],
  templateUrl: './venta-form.page.html',
  styleUrl: './venta-form.page.scss',
})
export class VentaFormPage implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly clientesService = inject(ClientesService);
  private readonly ventasService = inject(VentasService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly clientes = signal<Cliente[]>([]);
  readonly simulacion = signal<VentaSimulacion | null>(null);
  readonly loadingSim = signal(false);
  readonly saving = signal(false);
  readonly error = signal<string | null>(null);
  readonly formatCurrency = formatCurrency;
  readonly formatDate = formatDate;

  readonly form = this.fb.nonNullable.group({
    clienteId: ['', Validators.required],
    descripcion: ['', Validators.required],
    valorTotal: [0, [Validators.required, Validators.min(1)]],
    numeroCuotas: [1, [Validators.required, Validators.min(1), Validators.max(60)]],
    periodicidad: ['MENSUAL' as Periodicidad, Validators.required],
    fechaInicioPagos: [todayIso(), Validators.required],
  });

  ngOnInit(): void {
    this.clientesService.listar().subscribe({
      next: (list) => {
        this.clientes.set(list);
        const pre = this.route.snapshot.queryParamMap.get('clienteId');
        if (pre) {
          this.form.patchValue({ clienteId: pre });
        }
      },
    });
  }

  private payload() {
    const v = this.form.getRawValue();
    return {
      ...v,
      valorTotal: Number(v.valorTotal),
      numeroCuotas: Number(v.numeroCuotas),
    };
  }

  simular(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loadingSim.set(true);
    this.error.set(null);
    this.ventasService.simular(this.payload()).subscribe({
      next: (s) => {
        this.simulacion.set(s);
        this.loadingSim.set(false);
      },
      error: () => {
        this.error.set('No se pudo simular el plan de cuotas.');
        this.loadingSim.set(false);
      },
    });
  }

  confirmar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    this.error.set(null);
    this.ventasService.crear(this.payload()).subscribe({
      next: (v) => void this.router.navigate(['/vendedor/ventas', v.id]),
      error: () => {
        this.saving.set(false);
        this.error.set('No se pudo registrar la venta.');
      },
    });
  }
}