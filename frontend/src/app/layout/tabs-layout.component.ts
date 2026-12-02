import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonIcon, IonLabel, IonTabBar, IonTabButton, IonTabs } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  barChartOutline, checkboxOutline, homeOutline, informationCircleOutline,
  peopleOutline, personCircleOutline, receiptOutline, trendingUpOutline,
} from 'ionicons/icons';
import { Aba } from './abas';

/**
 * Menu em abas. É o mesmo componente para os três perfis:
 * as abas vêm do `data.abas` da rota (ver app.routes.ts e layout/abas.ts).
 */
@Component({
  selector: 'app-tabs-layout',
  standalone: true,
  imports: [IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel],
  template: `
    <ion-tabs>
      <ion-tab-bar slot="bottom">
        @for (aba of abas; track aba.tab) {
          <ion-tab-button [tab]="aba.tab">
            <ion-icon [name]="aba.icone" />
            <ion-label>{{ aba.rotulo }}</ion-label>
          </ion-tab-button>
        }
      </ion-tab-bar>
    </ion-tabs>
  `,
})
export class TabsLayoutComponent {
  abas: Aba[] = inject(ActivatedRoute).snapshot.data['abas'] ?? [];

  constructor() {
    addIcons({
      homeOutline, peopleOutline, personCircleOutline, barChartOutline, informationCircleOutline,
      checkboxOutline, receiptOutline, trendingUpOutline,
    });
  }
}
