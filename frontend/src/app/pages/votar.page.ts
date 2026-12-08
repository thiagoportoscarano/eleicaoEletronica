import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonContent, IonNote, IonSpinner, NavController, ViewWillEnter } from '@ionic/angular/standalone';
import { Candidato, Cargo, CargoCandidatos, Eleicao, rotuloCargo } from '../../../core/models';
import { EleicoesService } from '../../../core/services/eleicoes.service';
import { VotacaoService } from '../../../core/services/votacao.service';
import { ErroApi } from '../../../core/utils/erros';
import {
  AppHeaderComponent, AvisoService, CargoCardComponent, ConfirmarService, ErroConexaoComponent, EstadoVazioComponent,
} from '../../../shared';

/**
 * VOTAR EM UM CARGO
 *
 * Rota: /eleitor/votar/:cargo
 * Endpoints: GET /eleicoes/atual · GET /eleicoes/{id}/cargos · POST /eleicoes/{id}/votos
 *
 * Sigilo: a tela não guarda em quem o eleitor votou (nem em variável, nem em storage).
 */
@Component({
  selector: 'app-votar',
  standalone: true,
  imports: [
    AppHeaderComponent, CargoCardComponent, ErroConexaoComponent, EstadoVazioComponent,
    IonContent, IonNote, IonSpinner,
  ],
  template: `
    <app-header [titulo]="rotulo()" voltarPara="/eleitor/votar" />
    <ion-content>
      @if (carregando()) {
        <div class="ion-text-center ion-padding"><ion-spinner /></div>
      } @else if (erro()) {
        <app-erro-conexao [mensagem]="erro()!" (tentarNovamente)="carregar()" />
      } @else if (!eleicao() || !cargoAtual()) {
        <app-estado-vazio mensagem="Cargo não encontrado nesta eleição." />
      } @else {
        @if (aviso()) {
          <div class="ion-padding-horizontal ion-padding-top">
            <ion-note color="warning">{{ aviso() }}</ion-note>
          </div>
        }
        <app-cargo-card [cargo]="cargoAtual()!" [bloqueado]="bloqueado()" (escolher)="votar($event)" />
      }
    </ion-content>
  `,
})
export class VotarPage implements ViewWillEnter {
  private eleicoes = inject(EleicoesService);
  private votacao = inject(VotacaoService);
  private confirmar = inject(ConfirmarService);
  private aviso$ = inject(AvisoService);
  private nav = inject(NavController);
  private rota = inject(ActivatedRoute);

  cargo = signal<Cargo | null>(null);
  rotulo = computed(() => (this.cargo() ? rotuloCargo(this.cargo()!) : 'Votar'));

  carregando = signal(true);
  erro = signal<string | null>(null);
  eleicao = signal<Eleicao | null>(null);
  cargoAtual = signal<CargoCandidatos | null>(null);
  /** true enquanto o voto está sendo enviado: evita toque duplo. */
  enviando = signal(false);

  bloqueado = computed(() => this.eleicao()?.situacao !== 'ABERTA' || this.enviando());

  aviso = computed(() => {
    if (this.cargoAtual()?.ja_votou) return 'Você já votou neste cargo.';
    switch (this.eleicao()?.situacao) {
      case 'AGENDADA': return 'A votação ainda não começou.';
      case 'ENCERRADA': return 'A votação foi encerrada.';
      default: return null;
    }
  });

  ionViewWillEnter() {
    this.cargo.set(this.rota.snapshot.paramMap.get('cargo') as Cargo | null);
    this.carregar();
  }

  carregar() {
    this.carregando.set(true);
    this.erro.set(null);
    this.eleicoes.atual().subscribe({
      next: (e) => {
        this.eleicao.set(e);
        this.votacao.cargos(e.id).subscribe({
          next: (lista) => {
            this.cargoAtual.set(lista.find((c) => c.cargo === this.cargo()) ?? null);
            this.carregando.set(false);
          },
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

  async votar(candidato: Candidato) {
    const eleicao = this.eleicao();
    if (!eleicao || this.enviando()) return;

    const ok = await this.confirmar.perguntar({
      titulo: 'Confirmar voto',
      mensagem: `Confirmar voto em ${candidato.numero} - ${candidato.nome} (${candidato.partido})? Depois de confirmado, o voto não pode ser alterado.`,
      textoConfirmar: 'Votar',
    });
    if (!ok) return;

    this.enviando.set(true);
    this.votacao.votar(eleicao.id, candidato.id).subscribe({
      next: (resp) => {
        this.enviando.set(false);
        this.aviso$.sucesso(resp.mensagem);
        this.nav.navigateBack('/eleitor/votar');
      },
      error: (err: ErroApi) => {
        this.enviando.set(false);
        this.aviso$.erro(err.mensagem);
        // 409: "eleição não está aberta" ou "já votou" → recarrega para refletir o estado real
        if (err.status === 409) this.carregar();
      },
    });
  }
}
