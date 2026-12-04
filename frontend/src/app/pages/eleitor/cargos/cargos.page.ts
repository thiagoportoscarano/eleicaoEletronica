import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonBadge, IonContent, IonItem, IonLabel, IonList, IonNote, IonSpinner, ViewWillEnter,
} from '@ionic/angular/standalone';
import { CargoCandidatos, Eleicao } from '../../../core/models';
import { EleicoesService } from '../../../core/services/eleicoes.service';
import { VotacaoService } from '../../../core/services/votacao.service';
import { ErroApi } from '../../../core/utils/erros';
import { AppHeaderComponent, ErroConexaoComponent, EstadoVazioComponent, SituacaoChipComponent } from '../../../shared';

/**
 * CARGOS (início do Eleitor) — responsável: Integrante 4
 *
 * Endpoints: GET /eleicoes/atual · GET /eleicoes/{id}/cargos
 *
 * TODO:
 *  [ ] Se a eleição não estiver ABERTA: aviso ("A votação ainda não começou" / "encerrada") e cargos bloqueados
 *  [ ] Cargo com ja_votou → badge "Votado" e sem navegação
 *  [ ] Tocar no cargo pendente → /eleitor/votar/{cargo}
 *  [ ] Quando todos votados: mensagem + atalho para o comprovante
 */
@Component({
  selector: 'app-cargos',
  standalone: true,
  imports: [
    RouterLink, AppHeaderComponent, ErroConexaoComponent, EstadoVazioComponent, SituacaoChipComponent,
    IonContent, IonList, IonItem, IonLabel, IonBadge, IonNote, IonSpinner,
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

  ionViewWillEnter() {
    this.carregar();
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
