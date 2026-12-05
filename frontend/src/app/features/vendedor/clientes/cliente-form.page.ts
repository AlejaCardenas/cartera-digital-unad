import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonInput,
  IonItem,
  IonList,
  IonSpinner,
  IonText,
} from '@ionic/angular/standalone';
import { ClientesService } from '../../../core/services/clientes.service';

@Component({
  selector: 'app-cliente-form',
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
    IonButton,
    IonSpinner,
    IonText,
  ],
  templateUrl: './cliente-form.page.html',
  styleUrl: './cliente-form.page.scss',
})
export class ClienteFormPage {
  private readonly fb = inject(FormBuilder);
  private readonly clientesService = inject(ClientesService);
  private readonly router = inject(Router);

  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    identificacion: ['', Validators.required],
    nombre: ['', Validators.required],
    apellidos: ['', Validators.required],
    telefono: ['', Validators.required],
    correo: [''],
    direccion: [''],
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const raw = this.form.getRawValue();
    const payload = {
      ...raw,
      correo: raw.correo?.trim() || undefined,
      direccion: raw.direccion?.trim() || undefined,
    };
    this.loading.set(true);
    this.error.set(null);
    this.clientesService.crear(payload).subscribe({
      next: (c) => {
        void this.router.navigate(['/vendedor/clientes', c.id]);
      },
      error: () => {
        this.loading.set(false);
        this.error.set('No se pudo registrar el cliente.');
      },
    });
  }
}