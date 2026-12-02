import { Component, inject, input } from '@angular/core';
import {
  IonBackButton, IonButton, IonButtons, IonHeader, IonIcon, IonTitle, IonToolbar,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logOutOutline } from 'ionicons/icons';
import { AuthService } from '../../../core/auth/auth.service';
import { ConfirmarService } from '../confirmar-dialog/confirmar.service';

/**
 * Cabeçalho padrão de todas as telas.
 *   <app-header titulo="Eleitores" />
 *   <app-header titulo="Novo eleitor" voltarPara="/chefe/eleitores" />
 */
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonButton, IonIcon],
  template: `
    <ion-header [translucent]="true">
      <ion-toolbar color="primary">
        @if (voltarPara()) {
          <ion-buttons slot="start">
            <ion-back-button [defaultHref]="voltarPara()!" text="" />
          </ion-buttons>
        }
        <ion-title>{{ titulo() }}</ion-title>
        @if (mostrarSair() && auth.logado()) {
          <ion-buttons slot="end">
            <ion-button (click)="sair()" aria-label="Sair">
              <ion-icon slot="icon-only" name="log-out-outline" />
            </ion-button>
          </ion-buttons>
        }
      </ion-toolbar>
    </ion-header>
  `,
})
export class AppHeaderComponent {
  titulo = input.required<string>();
  /** Rota de volta. Se informado, mostra o botão voltar. */
  voltarPara = input<string | null>(null);
  mostrarSair = input(true);

  protected auth = inject(AuthService);
  private confirmar = inject(ConfirmarService);

  constructor() {
    addIcons({ logOutOutline });
  }

  async sair() {
    if (await this.confirmar.perguntar({ titulo: 'Sair', mensagem: 'Deseja sair da sua conta?', textoConfirmar: 'Sair' })) {
      await this.auth.logout();
    }
  }
}
