import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonBadge, IonButton, IonContent, IonItem, IonLabel, IonList, IonNote, IonSpinner, ViewWillEnter,
} from '@ionic/angular/standalone';
import { CargoCandidatos, Eleicao } from '../../../core/models';
import { EleicoesService } from '../../../core/services/eleicoes.service';
import { VotacaoService } from '../../../core/services/votacao.service';
import { ErroApi } from '../../../core/utils/erros';
import { AppHeaderComponent, ErroConexaoComponent, EstadoVazioComponent, SituacaoChipComponent } from '../../../shared';

/**
 * CARGOS (início do Eleitor)
 *
 * Endpoints: GET /eleicoes/atual · GET /eleicoes/{id}/cargos
 */
@Component({
  selector: 'app-cargos',
  standalone: true,
  imports: [
    RouterLink, AppHeaderComponent, ErroConexaoComponent, EstadoVazioComponent, SituacaoChipComponent,
    IonContent, IonList, IonItem, IonLabel, IonBadge, IonNote, IonSpinner, IonButton,
  ],
  templateUrl: './cargos.page.html',
})
export class CargosPage implements ViewWillEnter {
  private eleicoes = inject(EleicoesService);
  private votacao = inject(VotacaoService);

  carregando = signal(true);
  erro = signal<string | null>(null);
  eleicao = signal<Eleicao | null>(null);
  cargos = signal<CargoCandidatos[]>([]);

  aberta = computed(() => this.eleicao()?.situacao === 'ABERTA');

  todosVotados = computed(() => this.cargos().length > 0 && this.cargos().every((c) => c.ja_votou));

  aviso = computed(() => {
    switch (this.eleicao()?.situacao) {
      case 'AGENDADA': return 'A votação ainda não começou. Aguarde o Chefe da Seção abrir a eleição.';
      case 'ENCERRADA': return 'A votação foi encerrada. Não é mais possível votar.';
      default: return null;
    }
  });

  ionViewWillEnter() {
    this.carregar();
  }

  /** Só dá para entrar num cargo se a eleição está ABERTA e o eleitor ainda não votou nele. */
  podeVotar(c: CargoCandidatos) {
    return this.aberta() && !c.ja_votou;
  }

  carregar() {
    this.carregando.set(true);
    this.erro.set(null);
    this.eleicoes.atual().subscribe({
      next: (e) => {
        this.eleicao.set(e);
        this.votacao.cargos(e.id).subscribe({
          next: (c) => { this.cargos.set(c); this.carregando.set(false); },
          error: (err: ErroApi) => { this.erro.set(err.mensagem); this.carregando.set(false); },
        });
      },
      error: (e: ErroApi) => {
        this.carregando.set(false);
        if (e.status === 404) this.eleicao.set(null);
        else this.erro.set(e.mensagem);
      },
    });
  }
}
