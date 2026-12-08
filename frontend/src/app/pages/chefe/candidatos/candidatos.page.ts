import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonButton, IonContent, IonFab, IonFabButton, IonIcon, IonList, IonListHeader, IonSpinner, ViewWillEnter,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { add, trashOutline } from 'ionicons/icons';
import { Candidato, CARGOS, Eleicao } from '../../../core/models';
import { CandidatosService } from '../../../core/services/candidatos.service';
import { EleicoesService } from '../../../core/services/eleicoes.service';
import { ErroApi } from '../../../core/utils/erros';
import { AppHeaderComponent, AvisoService, CandidatoItemComponent, ConfirmarService, ErroConexaoComponent, EstadoVazioComponent } from '../../../shared';

/**
 * LISTA DE CANDIDATOS — responsável: Integrante 3
 *
 * Endpoints: GET /eleicoes/atual · GET /candidatos?eleicao_id= · DELETE /candidatos/{id}
 */
@Component({
  selector: 'app-candidatos',
  standalone: true,
  imports: [
    RouterLink, AppHeaderComponent, CandidatoItemComponent, ErroConexaoComponent, EstadoVazioComponent,
    IonButton, IonContent, IonList, IonListHeader, IonSpinner, IonFab, IonFabButton, IonIcon,
  ],
  templateUrl: './candidatos.page.html',
})
export class CandidatosPage implements ViewWillEnter {
  private eleicoes = inject(EleicoesService);
  private service = inject(CandidatosService);
  private confirmar = inject(ConfirmarService);
  private aviso = inject(AvisoService);

  carregando = signal(true);
  erro = signal<string | null>(null);
  candidatos = signal<Candidato[]>([]);
  eleicao = signal<Eleicao | null>(null);

  /** Cadastro, edição e exclusão só valem com a eleição AGENDADA. */
  editavel = computed(() => this.eleicao()?.situacao === 'AGENDADA');
  grupos = computed(() =>
    CARGOS.map((c) => ({ ...c, candidatos: this.candidatos().filter((x) => x.cargo === c.valor) }))
      .filter((g) => g.candidatos.length > 0),
  );

  constructor() {
    addIcons({ add, trashOutline });
  }

  ionViewWillEnter() {
    this.carregar();
  }

  carregar() {
    this.carregando.set(true);
    this.erro.set(null);
    this.eleicoes.atual().subscribe({
      next: (e) => {
        this.eleicao.set(e);
        this.service.listar({ eleicaoId: e.id }).subscribe({
          next: (lista) => { this.candidatos.set(lista); this.carregando.set(false); },
          error: (err: ErroApi) => this.falhar(err),
        });
      },
      error: (e: ErroApi) => {
        if (e.status !== 404) return this.falhar(e);
        this.eleicao.set(null); // nenhuma eleição cadastrada
        this.candidatos.set([]);
        this.carregando.set(false);
      },
    });
  }

  async excluir(candidato: Candidato, evento: Event) {
    evento.stopPropagation(); // não abrir a edição ao tocar na lixeira
    const ok = await this.confirmar.perguntar({
      titulo: 'Excluir candidato',
      mensagem: `Excluir ${candidato.nome}?`,
      textoConfirmar: 'Excluir',
      perigoso: true,
    });
    if (!ok) return;
    this.service.excluir(candidato.id).subscribe({
      next: () => { this.aviso.sucesso('Candidato excluído.'); this.carregar(); },
      error: (e: ErroApi) => this.aviso.erro(e.mensagem),
    });
  }

  private falhar(e: ErroApi) {
    this.erro.set(e.mensagem);
    this.carregando.set(false);
  }
}
