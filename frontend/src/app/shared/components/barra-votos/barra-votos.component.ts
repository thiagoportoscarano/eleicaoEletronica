import { Component, computed, input } from '@angular/core';
import { IonItem, IonLabel, IonNote, IonProgressBar } from '@ionic/angular/standalone';
import { CandidatoVotos } from '../../../core/models';

/**
 * Candidato com votos e barra proporcional (apuração e resultado).
 *   <app-barra-votos [candidato]="c" [total]="cargo.total_votos" [vencedor]="cargo.vencedor?.candidato_id === c.candidato_id" />
 */
@Component({
  selector: 'app-barra-votos',
  standalone: true,
  imports: [IonItem, IonLabel, IonNote, IonProgressBar],
  template: `
    <ion-item lines="none">
      <ion-label>
        <h3>{{ candidato().numero }} · {{ candidato().nome }} @if (vencedor()) { 🏆 }</h3>
        <p>{{ candidato().partido }}</p>
        <ion-progress-bar [value]="proporcao()" [color]="vencedor() ? 'success' : 'primary'" />
      </ion-label>
      <ion-note slot="end">{{ candidato().votos }} ({{ percentual() }}%)</ion-note>
    </ion-item>
  `,
})
export class BarraVotosComponent {
  candidato = input.required<CandidatoVotos>();
  total = input.required<number>();
  vencedor = input(false);

  proporcao = computed(() => (this.total() > 0 ? this.candidato().votos / this.total() : 0));
  percentual = computed(() => (this.proporcao() * 100).toFixed(1));
}
