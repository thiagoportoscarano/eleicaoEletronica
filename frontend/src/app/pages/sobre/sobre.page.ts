import { Component, inject } from '@angular/core';
import { IonAvatar, IonContent, IonItem, IonLabel, IonList, IonListHeader, IonText } from '@ionic/angular/standalone';
import { AuthService } from '../../core/auth/auth.service';
import { AppHeaderComponent } from '../../shared/components/app-header/app-header.component';
import { INTEGRANTES } from './integrantes';

@Component({
  selector: 'app-sobre',
  standalone: true,
  imports: [AppHeaderComponent, IonContent, IonList, IonListHeader, IonItem, IonLabel, IonAvatar, IonText],
  template: `
    <app-header titulo="Sobre" [voltarPara]="auth.logado() ? null : '/login'" />
    <ion-content class="ion-padding">
      <h2>Sistema de Simulação de Eleição Eletrônica</h2>
      <ion-text color="medium">
        <p>Trabalho de Front-End (Ionic + Angular) integrado à API FastAPI do trabalho de Back-End.</p>
      </ion-text>

      <ion-list>
        <ion-list-header><ion-label>Integrantes</ion-label></ion-list-header>
        @for (i of integrantes; track i.nome) {
          <ion-item>
            <ion-avatar slot="start" class="inicial">{{ i.nome.charAt(0) }}</ion-avatar>
            <ion-label>
              <h2>{{ i.nome }}</h2>
              @if (i.ra) { <p>RA {{ i.ra }}</p> }
              <p>{{ i.papel }}</p>
            </ion-label>
          </ion-item>
        }
      </ion-list>
    </ion-content>
  `,
  styles: `
    .inicial {
      display: flex; align-items: center; justify-content: center;
      background: var(--ion-color-primary); color: var(--ion-color-primary-contrast); font-weight: 600;
    }
  `,
})
export class SobrePage {
  protected auth = inject(AuthService);
  integrantes = INTEGRANTES;
}
