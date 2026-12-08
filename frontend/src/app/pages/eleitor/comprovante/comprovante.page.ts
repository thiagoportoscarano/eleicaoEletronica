import { Component, inject, signal } from '@angular/core';
import {
  IonCard, IonCardContent, IonContent, IonIcon, IonItem, IonLabel, IonList, IonListHeader, IonSpinner, ViewWillEnter,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { checkmarkCircle, ellipseOutline, lockClosedOutline } from 'ionicons/icons';
import { MeusVotos, rotuloCargo } from '../../../core/models';
import { EleicoesService } from '../../../core/services/eleicoes.service';
import { VotacaoService } from '../../../core/services/votacao.service';
import { ErroApi } from '../../../core/utils/erros';
import { AppHeaderComponent, ErroConexaoComponent, EstadoVazioComponent } from '../../../shared';

/**
 * COMPROVANTE
 *
 * Endpoints: GET /eleicoes/atual · GET /eleicoes/{id}/meus-votos
 */
@Component({
  selector: 'app-comprovante',
  standalone: true,
  imports: [
    AppHeaderComponent, ErroConexaoComponent, EstadoVazioComponent,
    IonContent, IonSpinner, IonList, IonListHeader, IonItem, IonLabel, IonIcon, IonCard, IonCardContent,
  ],
  template: `
    <app-header titulo="Comprovante" />
    <ion-content>
      @if (carregando()) {
        <div class="ion-text-center ion-padding"><ion-spinner /></div>
      } @else if (erro()) {
        <app-erro-conexao [mensagem]="erro()!" (tentarNovamente)="carregar()" />
      } @else if (!votos() || (votos()!.cargos_votados.length === 0 && votos()!.cargos_pendentes.length === 0)) {
        <app-estado-vazio mensagem="Nenhum cargo disponível nesta eleição." />
      } @else {
        @let v = votos()!;
        <ion-card>
          <ion-card-content>
            <ion-icon name="lock-closed-outline" /> Por causa do sigilo do voto, o aplicativo mostra
            apenas em quais cargos você já votou. Ele não guarda nem revela em quem você votou.
          </ion-card-content>
        </ion-card>

        <ion-list>
          <ion-list-header>Cargos votados</ion-list-header>
          @for (c of v.cargos_votados; track c) {
            <ion-item>
              <ion-icon slot="start" name="checkmark-circle" color="success" />
              <ion-label>{{ rotulo(c) }}</ion-label>
            </ion-item>
          } @empty {
            <ion-item><ion-label color="medium">Você ainda não votou em nenhum cargo.</ion-label></ion-item>
          }

          <ion-list-header>Cargos pendentes</ion-list-header>
          @for (c of v.cargos_pendentes; track c) {
            <ion-item>
              <ion-icon slot="start" name="ellipse-outline" color="medium" />
              <ion-label>{{ rotulo(c) }}</ion-label>
            </ion-item>
          } @empty {
            <ion-item><ion-label color="medium">Nenhum cargo pendente.</ion-label></ion-item>
          }
        </ion-list>
      }
    </ion-content>
  `,
})
export class ComprovantePage implements ViewWillEnter {
  private eleicoes = inject(EleicoesService);
  private votacao = inject(VotacaoService);

  rotulo = rotuloCargo;

  carregando = signal(true);
  erro = signal<string | null>(null);
  votos = signal<MeusVotos | null>(null);

  constructor() {
    addIcons({ checkmarkCircle, ellipseOutline, lockClosedOutline });
  }

  ionViewWillEnter() {
    this.carregar();
  }

  carregar() {
    this.carregando.set(true);
    this.erro.set(null);
    this.eleicoes.atual().subscribe({
      next: (e) => {
        this.votacao.meusVotos(e.id).subscribe({
          next: (v) => { this.votos.set(v); this.carregando.set(false); },
          error: (err: ErroApi) => { this.erro.set(err.mensagem); this.carregando.set(false); },
        });
      },
      error: (e: ErroApi) => {
        this.carregando.set(false);
        if (e.status === 404) this.votos.set(null); // nenhuma eleição → estado vazio
        else this.erro.set(e.mensagem);
      },
    });
  }
}
