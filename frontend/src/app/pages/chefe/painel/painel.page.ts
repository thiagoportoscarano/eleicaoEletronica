import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonButton, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonContent, IonSpinner,
  ViewWillEnter,
} from '@ionic/angular/standalone';
import { Eleicao } from '../../../core/models';
import { EleicoesService } from '../../../core/services/eleicoes.service';
import { ErroApi } from '../../../core/utils/erros';
import { AppHeaderComponent, ConfirmarService, AvisoService, ErroConexaoComponent, EstadoVazioComponent, SituacaoChipComponent } from '../../../shared';

/**
 * PAINEL DO CHEFE — responsável: Integrante 2
 *
 * Endpoints: GET /eleicoes/atual · POST /eleicoes/{id}/abrir · POST /eleicoes/{id}/encerrar
 *
 * TODO:
 *  [ ] Mostrar dados da eleição atual (título, data, turno, horários, situação)
 *  [ ] Botão "Editar" (só AGENDADA) → /chefe/painel/eleicao/{id}
 *  [ ] Botão "Abrir votação" (só AGENDADA) com ConfirmarService → abrir()
 *      (409 se não houver candidatos: mostrar e.mensagem)
 *  [ ] Botão "Encerrar votação" (só ABERTA) com ConfirmarService (perigoso: true) → encerrar()
 *  [ ] Atalho para a apuração quando ABERTA/ENCERRADA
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

  async abrir() {
    // TODO (Integrante 2): confirmar e chamar this.eleicoes.abrir(id)
  }

  async encerrar() {
    // TODO (Integrante 2): confirmar (perigoso) e chamar this.eleicoes.encerrar(id)
  }
}
