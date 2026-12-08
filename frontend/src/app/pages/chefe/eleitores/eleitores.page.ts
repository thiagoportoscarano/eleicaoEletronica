import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonButton, IonContent, IonFab, IonFabButton, IonIcon, IonItem, IonLabel, IonList, IonSearchbar, IonSpinner, ViewWillEnter,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { add, trashOutline } from 'ionicons/icons';
import { Eleitor } from '../../../core/models';
import { EleitoresService } from '../../../core/services/eleitores.service';
import { ErroApi } from '../../../core/utils/erros';
import { AppHeaderComponent, AvisoService, ConfirmarService, ErroConexaoComponent, EstadoVazioComponent } from '../../../shared';

/**
 * LISTA DE ELEITORES — responsável: Integrante 3
 *
 * Endpoints: GET /eleitores?busca= · DELETE /eleitores/{id}
 */
@Component({
  selector: 'app-eleitores',
  standalone: true,
  imports: [
    RouterLink, AppHeaderComponent, ErroConexaoComponent, EstadoVazioComponent,
    IonButton, IonContent, IonSearchbar, IonList, IonItem, IonLabel, IonSpinner, IonFab, IonFabButton, IonIcon,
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
  /** Último texto buscado, para a lista não perder o filtro ao recarregar. */
  private busca = '';

  constructor() {
    addIcons({ add, trashOutline });
  }

  ionViewWillEnter() {
    this.carregar();
  }

  buscar(texto: string | null | undefined) {
    this.busca = texto ?? '';
    this.carregar();
  }

  carregar() {
    this.carregando.set(true);
    this.erro.set(null);
    this.service.listar(this.busca).subscribe({
      next: (lista) => { this.eleitores.set(lista); this.carregando.set(false); },
      error: (e: ErroApi) => { this.erro.set(e.mensagem); this.carregando.set(false); },
    });
  }

  async excluir(eleitor: Eleitor, evento: Event) {
    // A lixeira fica dentro do link da linha: é preciso barrar o roteador e o <a> do ion-item.
    evento.stopPropagation();
    evento.preventDefault();
    const ok = await this.confirmar.perguntar({
      titulo: 'Excluir eleitor',
      mensagem: `Excluir ${eleitor.nome}?`,
      textoConfirmar: 'Excluir',
      perigoso: true,
    });
    if (!ok) return;
    this.service.excluir(eleitor.id).subscribe({
      next: () => { this.aviso.sucesso('Eleitor excluído.'); this.carregar(); },
      error: (e: ErroApi) => this.aviso.erro(e.mensagem), // ex.: 409 "já votou"
    });
  }
}
