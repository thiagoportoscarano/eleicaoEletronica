import { Component, input } from '@angular/core';
import { IonBadge, IonItem, IonLabel } from '@ionic/angular/standalone';

/** Qualquer objeto com nome, número e partido (Candidato ou CandidatoVotos). */
export interface CandidatoResumo {
  nome: string;
  numero: number;
  partido: string;
}

/**
 * Linha de candidato. Conteúdo extra pode ser projetado no fim (ex.: botões de editar/excluir).
 *   <app-candidato-item [candidato]="c" [botao]="true" (click)="...">
 *     <ion-button slot="end">Editar</ion-button>
 *   </app-candidato-item>
 */
@Component({
  selector: 'app-candidato-item',
  standalone: true,
  imports: [IonItem, IonLabel, IonBadge],
  template: `
    <ion-item [button]="botao()" [detail]="false" [disabled]="desabilitado()">
      <ion-badge slot="start" color="primary">{{ candidato().numero }}</ion-badge>
      <ion-label>
        <h2>{{ candidato().nome }}</h2>
        <p>{{ candidato().partido }}</p>
      </ion-label>
      <ng-content />
    </ion-item>
  `,
})
export class CandidatoItemComponent {
  candidato = input.required<CandidatoResumo>();
  botao = input(false);
  desabilitado = input(false);
}
