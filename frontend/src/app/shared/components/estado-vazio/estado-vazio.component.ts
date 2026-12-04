import { Component, input } from '@angular/core';
import { IonIcon, IonText } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { fileTrayOutline } from 'ionicons/icons';

/** <app-estado-vazio mensagem="Nenhum eleitor cadastrado." /> */
@Component({
  selector: 'app-estado-vazio',
  standalone: true,
  imports: [IonIcon, IonText],
  template: `
    <div class="vazio ion-padding ion-text-center">
      <ion-icon [name]="icone()" />
      <ion-text color="medium"><p>{{ mensagem() }}</p></ion-text>
      <ng-content />
    </div>
  `,
  styles: `
    .vazio { margin-top: 15vh; }
    ion-icon { font-size: 64px; color: var(--ion-color-medium); }
  `,
})
export class EstadoVazioComponent {
  mensagem = input('Nenhum dado encontrado.');
  icone = input('file-tray-outline');

  constructor() {
    addIcons({ fileTrayOutline });
  }
}
