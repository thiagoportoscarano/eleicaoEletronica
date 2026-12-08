import { Component, OnDestroy, inject, input, signal } from '@angular/core';
import {
  IonBadge, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonList, IonNote, IonSpinner,
} from '@ionic/angular/standalone';
import { Subscription } from 'rxjs';
import { Apuracao, Eleicao, Resultado } from '../../../core/models';
import { ApuracaoService } from '../../../core/services/apuracao.service';
import { EleicoesService } from '../../../core/services/eleicoes.service';
import { ErroApi } from '../../../core/utils/erros';
import { BarraVotosComponent } from '../barra-votos/barra-votos.component';
import { ErroConexaoComponent } from '../erro-conexao/erro-conexao.component';
import { EstadoVazioComponent } from '../estado-vazio/estado-vazio.component';
import { SituacaoChipComponent } from '../situacao-chip/situacao-chip.component';

/**
 * Apuração (parcial) e resultado final, usada pela ApuracaoPage e pelo AcompanhamentoPage.
 *
 * O Ionic guarda as páginas em cache ao trocar de aba, então ngOnDestroy NÃO roda ao sair da tela.
 * Por isso a página que usa este componente chama iniciar() em ionViewWillEnter
 * e parar() em ionViewWillLeave (e o ngOnDestroy abaixo é só uma segurança).
 *
 *   AGENDADA  → aviso "a votação não começou"
 *   ABERTA    → apuracao.acompanhar() (polling a cada 5 s)
 *   ENCERRADA → resultado final (vencedor por cargo ou "Empate")
 */
@Component({
  selector: 'app-painel-apuracao',
  standalone: true,
  imports: [
    BarraVotosComponent, ErroConexaoComponent, EstadoVazioComponent, SituacaoChipComponent,
    IonBadge, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonList, IonNote, IonSpinner,
  ],
  template: `
    @if (carregando()) {
      <div class="ion-text-center ion-padding"><ion-spinner /></div>
    } @else if (erro()) {
      <app-erro-conexao [mensagem]="erro()!" (tentarNovamente)="iniciar()" />
    } @else if (!eleicao()) {
      <app-estado-vazio mensagem="Nenhuma eleição cadastrada." />
    } @else if (eleicao()!.situacao === 'AGENDADA') {
      <app-estado-vazio mensagem="A votação ainda não começou." />
    } @else {
      <div class="ion-padding-horizontal ion-padding-top">
        <app-situacao-chip [situacao]="eleicao()!.situacao" />
        @if (eleicao()!.situacao === 'ABERTA') {
          <ion-note>Atualiza a cada 5 segundos</ion-note>
        }
      </div>

      @if (resultadoFinal(); as r) {
        @for (c of r.cargos; track c.cargo) {
          <ion-card>
            <ion-card-header>
              <ion-card-title>{{ c.rotulo }}</ion-card-title>
              <ion-card-subtitle>{{ c.total_votos }} voto(s)</ion-card-subtitle>
            </ion-card-header>
            <ion-card-content>
              @if (c.empate) {
                <ion-badge color="warning">Empate</ion-badge>
              } @else if (c.vencedor) {
                <ion-badge color="success">Vencedor: {{ c.vencedor.nome }}</ion-badge>
              } @else {
                <ion-badge color="medium">Sem votos</ion-badge>
              }
              <ion-list lines="none">
                @for (cand of c.candidatos; track cand.candidato_id) {
                  <div [class.destaque]="ehDestaque(cand.nome)">
                    <app-barra-votos
                      [candidato]="cand"
                      [total]="c.total_votos"
                      [vencedor]="c.vencedor?.candidato_id === cand.candidato_id" />
                  </div>
                }
              </ion-list>
            </ion-card-content>
          </ion-card>
        } @empty {
          <app-estado-vazio mensagem="Nenhum cargo para exibir." />
        }
      } @else if (parcial(); as p) {
        @for (c of p.cargos; track c.cargo) {
          <ion-card>
            <ion-card-header>
              <ion-card-title>{{ c.rotulo }}</ion-card-title>
              <ion-card-subtitle>{{ c.total_votos }} voto(s)</ion-card-subtitle>
            </ion-card-header>
            <ion-card-content>
              <ion-list lines="none">
                @for (cand of c.candidatos; track cand.candidato_id) {
                  <div [class.destaque]="ehDestaque(cand.nome)">
                    <app-barra-votos [candidato]="cand" [total]="c.total_votos" />
                  </div>
                }
              </ion-list>
            </ion-card-content>
          </ion-card>
        } @empty {
          <app-estado-vazio mensagem="Nenhum cargo para exibir." />
        }
      }
    }
  `,
  styles: `
    .destaque {
      border-left: 4px solid var(--ion-color-primary);
      background: rgba(var(--ion-color-primary-rgb), 0.08);
      border-radius: 4px;
    }
  `,
})
export class PainelApuracaoComponent implements OnDestroy {
  private eleicoes = inject(EleicoesService);
  private apuracao = inject(ApuracaoService);

  /** Nome do candidato a destacar nas barras (usado na tela "Meu cargo"). */
  destacar = input<string | null>(null);

  carregando = signal(true);
  erro = signal<string | null>(null);
  eleicao = signal<Eleicao | null>(null);
  parcial = signal<Apuracao | null>(null);
  resultadoFinal = signal<Resultado | null>(null);

  private subs = new Subscription();

  ehDestaque(nome: string) {
    const d = this.destacar();
    return !!d && d === nome;
  }

  /** Chame em ionViewWillEnter. */
  iniciar() {
    this.parar();
    this.carregando.set(true);
    this.erro.set(null);
    this.parcial.set(null);
    this.resultadoFinal.set(null);

    this.subs.add(
      this.eleicoes.atual().subscribe({
        next: (e) => {
          this.eleicao.set(e);
          if (e.situacao === 'ABERTA') this.acompanhar(e.id);
          else if (e.situacao === 'ENCERRADA') this.carregarResultado(e.id);
          else this.carregando.set(false); // AGENDADA
        },
        error: (e: ErroApi) => {
          this.carregando.set(false);
          if (e.status === 404) this.eleicao.set(null);
          else this.erro.set(e.mensagem);
        },
      }),
    );
  }

  /** Chame em ionViewWillLeave: cancela o polling. */
  parar() {
    this.subs.unsubscribe();
    this.subs = new Subscription();
  }

  ngOnDestroy() {
    this.parar();
  }

  private acompanhar(id: number) {
    this.subs.add(
      this.apuracao.acompanhar(id).subscribe({
        next: (ap) => {
          this.parcial.set(ap);
          this.erro.set(null);
          this.carregando.set(false);
          if (ap.situacao === 'ENCERRADA') {
            // O Chefe encerrou enquanto a tela estava aberta: troca para o resultado final.
            this.parar();
            this.eleicao.update((e) => (e ? { ...e, situacao: 'ENCERRADA' } : e));
            this.carregarResultado(id);
          }
        },
        error: (e: ErroApi) => {
          this.parar();
          this.carregando.set(false);
          this.erro.set(e.mensagem);
        },
      }),
    );
  }

  private carregarResultado(id: number) {
    this.subs.add(
      this.apuracao.resultado(id).subscribe({
        next: (r) => { this.resultadoFinal.set(r); this.carregando.set(false); },
        error: (e: ErroApi) => { this.erro.set(e.mensagem); this.carregando.set(false); },
      }),
    );
  }
}
