import { Component, input, output } from '@angular/core';
import {
  IonBadge, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonList, IonNote,
} from '@ionic/angular/standalone';
import { Candidato, CargoCandidatos } from '../../../core/models';
import { CandidatoItemComponent } from '../candidato-item/candidato-item.component';

/**
 * Um cargo com seus candidatos (tela de votação).
 *   <app-cargo-card [cargo]="c" [bloqueado]="!eleicaoAberta" (escolher)="confirmarVoto(c, $event)" />
 * Cargos com ja_votou = true aparecem bloqueados.
 */
@Component({
  selector: 'app-cargo-card',
  standalone: true,
  imports: [IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonBadge, IonNote, CandidatoItemComponent],
  template: `
    <ion-card>
      <ion-card-header>
        <ion-card-title>
          {{ cargo().rotulo }}
          @if (cargo().ja_votou) { <ion-badge color="success">Voto registrado</ion-badge> }
        </ion-card-title>
      </ion-card-header>
      <ion-card-content>
        @if (cargo().candidatos.length === 0) {
          <ion-note>Nenhum candidato para este cargo.</ion-note>
        } @else {
          <ion-list lines="full">
            @for (c of cargo().candidatos; track c.id) {
              <app-candidato-item
                [candidato]="c"
                [botao]="true"
                [desabilitado]="cargo().ja_votou || bloqueado()"
                (click)="selecionar(c)" />
            }
          </ion-list>
        }
      </ion-card-content>
    </ion-card>
  `,
})
export class CargoCardComponent {
  cargo = input.required<CargoCandidatos>();
  /** true quando a eleição não está ABERTA. */
  bloqueado = input(false);
  escolher = output<Candidato>();

  selecionar(c: Candidato) {
    if (!this.cargo().ja_votou && !this.bloqueado()) this.escolher.emit(c);
  }
}
