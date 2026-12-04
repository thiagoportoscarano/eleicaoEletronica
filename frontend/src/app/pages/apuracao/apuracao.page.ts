import { Component, inject } from '@angular/core';
import { IonContent, IonNote } from '@ionic/angular/standalone';
import { ApuracaoService } from '../../core/services/apuracao.service';
import { EleicoesService } from '../../core/services/eleicoes.service';
import { AppHeaderComponent } from '../../shared';

/**
 * APURAÇÃO E RESULTADO (compartilhada por Chefe e Eleitor) — responsável: Integrante 5
 *
 * Endpoints: GET /eleicoes/atual · GET /eleicoes/{id}/apuracao · GET /eleicoes/{id}/resultado
 *
 * TODO:
 *  [ ] AGENDADA → estado-vazio "A votação ainda não começou"
 *  [ ] ABERTA → apuracao.acompanhar(id) (polling 5 s); cancelar em ionViewWillLeave
 *  [ ] ENCERRADA → apuracao.resultado(id): vencedor por cargo; se empate, mostrar "Empate"
 *  [ ] Cada cargo: título + total_votos + <app-barra-votos> por candidato
 */
@Component({
  selector: 'app-apuracao',
  standalone: true,
  imports: [AppHeaderComponent, IonContent, IonNote],
  template: `
    <app-header titulo="Apuração" />
    <ion-content class="ion-padding">
      <ion-note>TODO (Integrante 5): apuração parcial (polling) e resultado final.</ion-note>
    </ion-content>
  `,
})
export class ApuracaoPage {
  private eleicoes = inject(EleicoesService);
  private apuracao = inject(ApuracaoService);
}
