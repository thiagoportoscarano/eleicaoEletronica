import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonFab, IonFabButton, IonIcon, IonList, IonSpinner, ViewWillEnter } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { add } from 'ionicons/icons';
import { Candidato } from '../../../core/models';
import { CandidatosService } from '../../../core/services/candidatos.service';
import { EleicoesService } from '../../../core/services/eleicoes.service';
import { ErroApi } from '../../../core/utils/erros';
import { AppHeaderComponent, CandidatoItemComponent, ErroConexaoComponent, EstadoVazioComponent } from '../../../shared';

/**
 * LISTA DE CANDIDATOS — responsável: Integrante 3
 *
 * Endpoints: GET /eleicoes/atual · GET /candidatos?eleicao_id= · DELETE /candidatos/{id}
 *
 * TODO:
 *  [ ] Agrupar por cargo (ou ion-segment para filtrar por cargo)
 *  [ ] Tocar → /chefe/candidatos/{id}
 *  [ ] Excluir com ConfirmarService (só com eleição AGENDADA)
 *  [ ] Esconder o botão "+" quando a eleição não estiver AGENDADA
 */
@Component({
  selector: 'app-candidatos',
  standalone: true,
  imports: [
    RouterLink, AppHeaderComponent, CandidatoItemComponent, ErroConexaoComponent, EstadoVazioComponent,
    IonContent, IonList, IonSpinner, IonFab, IonFabButton, IonIcon,
  ],
  templateUrl: './candidatos.page.html',
})
export class CandidatosPage implements ViewWillEnter {
  private eleicoes = inject(EleicoesService);
  private service = inject(CandidatosService);

  carregando = signal(true);
  erro = signal<string | null>(null);
  candidatos = signal<Candidato[]>([]);

  constructor() {
    addIcons({ add });
  }

  ionViewWillEnter() {
    this.carregar();
  }

  carregar() {
    this.carregando.set(true);
    this.erro.set(null);
    // TODO (Integrante 3): filtrar pela eleição atual → this.service.listar({ eleicaoId })
    this.service.listar().subscribe({
      next: (lista) => { this.candidatos.set(lista); this.carregando.set(false); },
      error: (e: ErroApi) => { this.erro.set(e.mensagem); this.carregando.set(false); },
    });
  }
}
