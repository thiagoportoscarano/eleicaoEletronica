import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonButton, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonContent, IonSpinner,
  ViewWillEnter,
} from '@ionic/angular/standalone';
import { Observable } from 'rxjs';
import { Eleicao } from '../../../core/models';
import { EleicoesService } from '../../../core/services/eleicoes.service';
import { ErroApi } from '../../../core/utils/erros';
import { AppHeaderComponent, ConfirmarService, AvisoService, ErroConexaoComponent, EstadoVazioComponent, SituacaoChipComponent } from '../../../shared';

/**
 * PAINEL DO CHEFE — responsável: Integrante 2
 *
 * Endpoints: GET /eleicoes/atual · POST /eleicoes/{id}/abrir · POST /eleicoes/{id}/encerrar
 */
@Component({
  selector: 'app-painel',
  standalone: true,
  imports: [
    RouterLink, AppHeaderComponent, ErroConexaoComponent, EstadoVazioComponent, SituacaoChipComponent,
    IonContent, IonSpinner, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonButton,
  ],
  templateUrl: './painel.page.html',
})
export class PainelPage implements ViewWillEnter {
  private eleicoes = inject(EleicoesService);
  private confirmar = inject(ConfirmarService);
  private aviso = inject(AvisoService);

  carregando = signal(true);
  erro = signal<string | null>(null);
  eleicao = signal<Eleicao | null>(null);
  /** true enquanto abre/encerra: evita toque duplo. */
  processando = signal(false);

  /** Roda toda vez que a aba aparece (o Ionic mantém a page em cache). */
  ionViewWillEnter() {
    this.carregar();
  }

  carregar() {
    this.carregando.set(true);
    this.erro.set(null);
    this.eleicoes.atual().subscribe({
      next: (e) => { this.eleicao.set(e); this.carregando.set(false); },
      error: (e: ErroApi) => {
        this.carregando.set(false);
        if (e.status === 404) this.eleicao.set(null); // nenhuma eleição cadastrada → estado vazio
        else this.erro.set(e.mensagem);
      },
    });
  }

  async abrir(eleicao: Eleicao) {
    const ok = await this.confirmar.perguntar({
      titulo: 'Abrir votação',
      mensagem: 'Os eleitores poderão votar e os candidatos não poderão mais ser alterados.',
      textoConfirmar: 'Abrir',
    });
    if (ok) this.mudarSituacao(this.eleicoes.abrir(eleicao.id), 'Votação aberta.');
  }

  async encerrar(eleicao: Eleicao) {
    const ok = await this.confirmar.perguntar({
      titulo: 'Encerrar votação',
      mensagem: 'Nenhum voto novo será aceito. Não é possível reabrir.',
      textoConfirmar: 'Encerrar',
      perigoso: true,
    });
    if (ok) this.mudarSituacao(this.eleicoes.encerrar(eleicao.id), 'Votação encerrada.');
  }

  /** '2026-12-07' → '07/12/2026' (sem Date, para não mudar de dia por fuso). */
  dataBr(data: string) {
    return data.split('-').reverse().join('/');
  }

  private mudarSituacao(acao: Observable<Eleicao>, sucesso: string) {
    this.processando.set(true);
    acao.subscribe({
      next: (e) => {
        this.processando.set(false);
        this.eleicao.set(e);
        this.aviso.sucesso(sucesso);
      },
      error: (err: ErroApi) => {
        this.processando.set(false);
        this.aviso.erro(err.mensagem); // ex.: 409 "sem candidatos cadastrados"
        this.carregar();
      },
    });
  }
}
