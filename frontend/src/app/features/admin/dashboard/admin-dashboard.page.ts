import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonCol, IonGrid, IonRow, IonSpinner } from '@ionic/angular/standalone';
import { AdminAbonosService } from '../../../core/services/admin-abonos.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterLink, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonSpinner],
  templateUrl: './admin-dashboard.page.html',
  styleUrl: './admin-dashboard.page.scss',
})
export class AdminDashboardPage implements OnInit {
  private readonly adminAbonos = inject(AdminAbonosService);

  readonly loading = signal(true);
  readonly pendientes = signal(0);
  readonly total = signal(0);

  ngOnInit(): void {
    this.adminAbonos.listar().subscribe({
      next: (list) => {
        this.total.set(list.length);
        this.pendientes.set(list.filter((a) => a.estado === 'PENDIENTE').length);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }
}