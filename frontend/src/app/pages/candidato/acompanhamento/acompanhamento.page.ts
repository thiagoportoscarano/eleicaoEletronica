import { Component, inject, viewChild } from '@angular/core';
import { IonContent, IonText, ViewWillEnter, ViewWillLeave } from '@ionic/angular/standalone';
import { AuthService } from '../../../core/auth/auth.service';
import { AppHeaderComponent } from '../../../shared';
import { PainelApuracaoComponent } from '../../../shared/components/painel-apuracao/painel-apuracao.component';

/**
 * ACOMPANHAMENTO DO CANDIDATO ("Meu cargo")
 *
 * Endpoints: GET /eleicoes/atual · GET /eleicoes/{id}/apuracao · GET /eleicoes/{id}/resultado
 * O back já devolve só o cargo do candidato logado; aqui reaproveitamos o PainelApuracaoComponent
 * e destacamos o próprio candidato.
 */
@Component({
  selector: 'app-acompanhamento',
  standalone: true,
  imports: [AppHeaderComponent, IonContent, IonText, PainelApuracaoComponent],
  template: `
    <app-header titulo="Meu cargo" />
    <ion-content>
      <ion-text color="medium">
        <p class="ion-padding-horizontal">Olá, {{ auth.usuario()?.nome }}. Acompanhe os votos do seu cargo.</p>
      </ion-text>
      <app-painel-apuracao [destacar]="auth.usuario()?.nome ?? null" />
    </ion-content>
  `,
})
export class AcompanhamentoPage implements ViewWillEnter, ViewWillLeave {
  protected auth = inject(AuthService);
  private painel = viewChild.required(PainelApuracaoComponent);

  ionViewWillEnter() {
    this.painel().iniciar();
  }

  ionViewWillLeave() {
    this.painel().parar();
  }
}
