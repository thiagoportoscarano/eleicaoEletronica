import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonContent, IonNote } from '@ionic/angular/standalone';
import { Cargo, rotuloCargo } from '../../../core/models';
import { EleicoesService } from '../../../core/services/eleicoes.service';
import { VotacaoService } from '../../../core/services/votacao.service';
import { AppHeaderComponent, AvisoService, ConfirmarService } from '../../../shared';

/**
 * VOTAR EM UM CARGO — responsável: Integrante 4
 *
 * Rota: /eleitor/votar/:cargo
 * Endpoints: GET /eleicoes/atual · GET /eleicoes/{id}/cargos · POST /eleicoes/{id}/votos
 *
 * TODO:
 *  [ ] Carregar o cargo da rota e mostrar com <app-cargo-card [cargo]="..." [bloqueado]="situacao !== 'ABERTA'" (escolher)="votar($event)" />
 *  [ ] votar(candidato): ConfirmarService ("Confirmar voto em 12 - Fulano?") → votacao.votar(eleicaoId, candidato.id)
 *  [ ] Sucesso: AvisoService.sucesso(resp.mensagem) e voltar para /eleitor/votar
 *  [ ] 409 "eleição não está aberta" / "já votou" → AvisoService.erro(e.mensagem) e recarregar
 *  [ ] NÃO guardar em quem o eleitor votou (sigilo)
 */
@Component({
  selector: 'app-votar',
  standalone: true,
  imports: [AppHeaderComponent, IonContent, IonNote],
  template: `
    <app-header [titulo]="rotulo" voltarPara="/eleitor/votar" />
    <ion-content class="ion-padding">
      <ion-note>TODO (Integrante 4): candidatos do cargo com app-cargo-card + confirmação.</ion-note>
    </ion-content>
  `,
})
export class VotarPage {
  private eleicoes = inject(EleicoesService);
  private votacao = inject(VotacaoService);
  private confirmar = inject(ConfirmarService);
  private aviso = inject(AvisoService);

  cargo = inject(ActivatedRoute).snapshot.paramMap.get('cargo') as Cargo;
  rotulo = rotuloCargo(this.cargo);
}
