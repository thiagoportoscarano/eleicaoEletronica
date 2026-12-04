import { Component, inject } from '@angular/core';
import { IonContent, IonNote } from '@ionic/angular/standalone';
import { EleicoesService } from '../../../core/services/eleicoes.service';
import { VotacaoService } from '../../../core/services/votacao.service';
import { AppHeaderComponent } from '../../../shared';

/**
 * COMPROVANTE — responsável: Integrante 4
 *
 * Endpoints: GET /eleicoes/atual · GET /eleicoes/{id}/meus-votos
 *
 * TODO:
 *  [ ] Listar cargos_votados (✓) e cargos_pendentes, usando rotuloCargo()
 *  [ ] Deixar claro que o sistema não revela em quem o eleitor votou
 *  [ ] Estados: carregando / erro-conexao / estado-vazio (sem eleição)
 */
@Component({
  selector: 'app-comprovante',
  standalone: true,
  imports: [AppHeaderComponent, IonContent, IonNote],
  template: `
    <app-header titulo="Comprovante" />
    <ion-content class="ion-padding">
      <ion-note>TODO (Integrante 4): cargos votados e pendentes.</ion-note>
    </ion-content>
  `,
})
export class ComprovantePage {
  private eleicoes = inject(EleicoesService);
  private votacao = inject(VotacaoService);
}
