import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import {
  IonApp,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonMenu,
  IonMenuButton,
  IonSplitPane,
  IonTitle,
  IonToolbar,
  MenuController,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  homeOutline,
  peopleOutline,
  cartOutline,
  cardOutline,
  calendarOutline,
  cashOutline,
  logOutOutline,
  menuOutline,
} from 'ionicons/icons';
import { AuthService } from '../../core/services/auth.service';

addIcons({
  homeOutline,
  peopleOutline,
  cartOutline,
  cardOutline,
  calendarOutline,
  cashOutline,
  logOutOutline,
  menuOutline,
});

@Component({
  selector: 'app-seller-shell',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    IonApp,
    IonSplitPane,
    IonMenu,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonIcon,
    IonMenuButton,
  ],
  templateUrl: './seller-shell.component.html',
  styleUrl: './seller-shell.component.scss',
})
export class SellerShellComponent {
  private readonly auth = inject(AuthService);
  private readonly menu = inject(MenuController);

  readonly user = this.auth.currentUser;

  async cerrarMenu(): Promise<void> {
    await this.menu.close('seller-menu');
  }

  logout(): void {
    this.auth.logout();
  }
}