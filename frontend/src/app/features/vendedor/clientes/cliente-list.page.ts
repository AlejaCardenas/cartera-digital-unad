import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonIcon,
  IonInput,
  IonItem,
  IonList,
  IonSpinner,
  IonText,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { personOutline, searchOutline } from 'ionicons/icons';
import { ClientesService } from '../../../core/services/clientes.service';
import { Cliente } from '../../../core/models';

addIcons({ personOutline, searchOutline });

@Component({
  selector: 'app-cliente-list',
  standalone: true,
  imports: [
    RouterLink,
    ReactiveFormsModule,
    IonItem,
    IonInput,
    IonIcon,
    IonList,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonButton,
    IonSpinner,
    IonText,
  ],
  templateUrl: './cliente-list.page.html',
  styleUrl: './cliente-list.page.scss',
})
export class ClienteListPage implements OnInit {
  private readonly clientesService = inject(ClientesService);

  readonly busqueda = new FormControl('', { nonNullable: true });
  readonly clientes = signal<Cliente[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.busqueda.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        switchMap((q) => {
          this.loading.set(true);
          this.error.set(null);
          return this.clientesService.listar(q);
        }),
      )
      .subscribe({
        next: (data) => {
          this.clientes.set(data);
          this.loading.set(false);
        },
        error: () => {
          this.error.set('No fue posible cargar los clientes.');
          this.loading.set(false);
        },
      });
    this.busqueda.setValue('');
  }
}