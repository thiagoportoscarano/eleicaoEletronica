import { Component, input, output } from '@angular/core';
import { IonButton, IonIcon, IonText } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cloudOfflineOutline, refreshOutline } from 'ionicons/icons';

/**
 * Falha ao carregar dados, com botão "Tentar novamente".
 *   @if (erro()) { <app-erro-conexao [mensagem]="erro()!" (tentarNovamente)="carregar()" /> }
 */
@Component({
  selector: 'app-erro-conexao',
  standalone: true,
  imports: [IonIcon, IonText, IonButton],
  template: `
    <div class="erro ion-padding ion-text-center">
      <ion-icon name="cloud-offline-outline" color="danger" />
      <ion-text color="danger"><p>{{ mensagem() }}</p></ion-text>
      <ion-button fill="outline" (click)="tentarNovamente.emit()">
        <ion-icon slot="start" name="refresh-outline" /> Tentar novamente
      </ion-button>
    </div>
  `,
  styles: `
    .erro { margin-top: 15vh; }
    ion-icon[name='cloud-offline-outline'] { font-size: 64px; }
  `,
})
export class ErroConexaoComponent {
  mensagem = input('Não foi possível conectar ao servidor.');
  tentarNovamente = output<void>();

  constructor() {
    addIcons({ cloudOfflineOutline, refreshOutline });
  }
}
