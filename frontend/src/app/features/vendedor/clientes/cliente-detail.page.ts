import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonSpinner, IonText } from '@ionic/angular/standalone';
import { ClientesService } from '../../../core/services/clientes.service';
import { Cliente } from '../../../core/models';

@Component({
  selector: 'app-cliente-detail',
  standalone: true,
  imports: [RouterLink, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonSpinner, IonText],
  templateUrl: './cliente-detail.page.html',
  styleUrl: './cliente-detail.page.scss',
})
export class ClienteDetailPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly clientesService = inject(ClientesService);

  readonly cliente = signal<Cliente | null>(null);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.error.set('Cliente no encontrado.');
      this.loading.set(false);
      return;
    }
    this.clientesService.obtener(id).subscribe({
      next: (c) => {
        this.cliente.set(c);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('No fue posible cargar el cliente.');
        this.loading.set(false);
      },
    });
  }
}