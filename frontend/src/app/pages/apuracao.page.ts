import { Component, viewChild } from '@angular/core';
import { IonContent, ViewWillEnter, ViewWillLeave } from '@ionic/angular/standalone';
import { AppHeaderComponent } from '../../shared';
import { PainelApuracaoComponent } from '../../shared/components/painel-apuracao/painel-apuracao.component';

/**
 * APURAÇÃO E RESULTADO (compartilhada por Chefe e Eleitor)
 *
 * Endpoints: GET /eleicoes/atual · GET /eleicoes/{id}/apuracao · GET /eleicoes/{id}/resultado
 * A lógica (polling de 5 s, resultado final, empate) fica em PainelApuracaoComponent.
 */
@Component({
  selector: 'app-apuracao',
  standalone: true,
  imports: [AppHeaderComponent, IonContent, PainelApuracaoComponent],
  template: `
    <app-header titulo="Apuração" />
    <ion-content>
      <app-painel-apuracao />
    </ion-content>
  `,
})
export class ApuracaoPage implements ViewWillEnter, ViewWillLeave {
  private painel = viewChild.required(PainelApuracaoComponent);

  ionViewWillEnter() {
    this.painel().iniciar();
  }

  ionViewWillLeave() {
    this.painel().parar();
  }
}
