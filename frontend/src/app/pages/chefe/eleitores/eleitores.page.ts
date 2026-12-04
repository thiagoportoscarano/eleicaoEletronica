import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonContent, IonFab, IonFabButton, IonIcon, IonItem, IonLabel, IonList, IonSearchbar, IonSpinner, ViewWillEnter,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { add } from 'ionicons/icons';
import { Eleitor } from '../../../core/models';
import { EleitoresService } from '../../../core/services/eleitores.service';
import { ErroApi } from '../../../core/utils/erros';
import { AppHeaderComponent, AvisoService, ConfirmarService, ErroConexaoComponent, EstadoVazioComponent } from '../../../shared';

/**
 * LISTA DE ELEITORES — responsável: Integrante 3
 *
 * Endpoints: GET /eleitores?busca= · DELETE /eleitores/{id}
 *
 * TODO:
 *  [ ] Busca por nome (ion-searchbar com debounce) → carregar(busca)
 *  [ ] Tocar no eleitor → /chefe/eleitores/{id}
 *  [ ] Excluir (ion-item-sliding ou botão) com ConfirmarService (perigoso)
 *      409 "já votou" → AvisoService.erro(e.mensagem)
 */
@Component({
  selector: 'app-eleitores',
  standalone: true,
  imports: [
    RouterLink, AppHeaderComponent, ErroConexaoComponent, EstadoVazioComponent,
    IonContent, IonSearchbar, IonList, IonItem, IonLabel, IonSpinner, IonFab, IonFabButton, IonIcon,
  ],
  templateUrl: './eleitores.page.html',
})
export class EleitoresPage implements ViewWillEnter {
  private service = inject(EleitoresService);
  private confirmar = inject(ConfirmarService);
  private aviso = inject(AvisoService);

  carregando = signal(true);
  erro = signal<string | null>(null);
  eleitores = signal<Eleitor[]>([]);

  constructor() {
    addIcons({ add });
  }

  ionViewWillEnter() {
    this.carregar();
  }

  carregar(busca?: string) {
    this.carregando.set(true);
    this.erro.set(null);
    this.service.listar(busca).subscribe({
      next: (lista) => { this.eleitores.set(lista); this.carregando.set(false); },
      error: (e: ErroApi) => { this.erro.set(e.mensagem); this.carregando.set(false); },
    });
  }

  async excluir(eleitor: Eleitor) {
    // TODO (Integrante 3)
  }
}
