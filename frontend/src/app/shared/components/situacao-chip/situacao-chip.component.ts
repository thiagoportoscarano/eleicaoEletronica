import { Component, computed, input } from '@angular/core';
import { IonChip, IonLabel } from '@ionic/angular/standalone';
import { Situacao } from '../../../core/models';

const CORES: Record<Situacao, string> = {
  AGENDADA: 'warning',
  ABERTA: 'success',
  ENCERRADA: 'medium',
};

/** <app-situacao-chip [situacao]="eleicao.situacao" /> */
@Component({
  selector: 'app-situacao-chip',
  standalone: true,
  imports: [IonChip, IonLabel],
  template: `<ion-chip [color]="cor()"><ion-label>{{ situacao() }}</ion-label></ion-chip>`,
})
export class SituacaoChipComponent {
  situacao = input.required<Situacao>();
  cor = computed(() => CORES[this.situacao()]);
}
