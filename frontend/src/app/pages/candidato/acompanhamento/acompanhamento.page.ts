import { Component, inject } from '@angular/core';
import { IonContent, IonNote } from '@ionic/angular/standalone';
import { AuthService } from '../../../core/auth/auth.service';
import { ApuracaoService } from '../../../core/services/apuracao.service';
import { EleicoesService } from '../../../core/services/eleicoes.service';
import { AppHeaderComponent } from '../../../shared';

/**
 * ACOMPANHAMENTO DO CANDIDATO — responsável: Integrante 5
 *
 * Endpoints: GET /eleicoes/atual · GET /eleicoes/{id}/apuracao · GET /eleicoes/{id}/resultado
 * (o back já devolve só o cargo do candidato logado)
 *
 * TODO:
 *  [ ] Mesmo comportamento da ApuracaoPage, destacando o próprio candidato (auth.usuario().nome)
 *  [ ] Dica: dá para reaproveitar a lógica da ApuracaoPage (ou extrair um componente)
 */
@Component({
  selector: 'app-acompanhamento',
  standalone: true,
  imports: [AppHeaderComponent, IonContent, IonNote],
  template: `
    <app-header titulo="Meu cargo" />
    <ion-content class="ion-padding">
      <p>Olá, {{ auth.usuario()?.nome }}.</p>
      <ion-note>TODO (Integrante 5): votos do seu cargo.</ion-note>
    </ion-content>
  `,
})
export class AcompanhamentoPage {
  protected auth = inject(AuthService);
  private eleicoes = inject(EleicoesService);
  private apuracao = inject(ApuracaoService);
}
