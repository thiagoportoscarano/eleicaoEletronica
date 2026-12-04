import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonContent, IonNote } from '@ionic/angular/standalone';
import { CARGOS } from '../../../core/models';
import { CandidatosService } from '../../../core/services/candidatos.service';
import { EleicoesService } from '../../../core/services/eleicoes.service';
import { AppHeaderComponent } from '../../../shared';

/**
 * CADASTRO / EDIÇÃO DE CANDIDATO — responsável: Integrante 3
 *
 * Rotas: /chefe/candidatos/novo  e  /chefe/candidatos/:id
 * Endpoints: POST /candidatos · PUT /candidatos/{id} · GET /candidatos/{id} · GET /eleicoes/atual
 *
 * TODO:
 *  [ ] Formulário: nome, login, senha, numero (1-99999), partido, cargo (ion-select com CARGOS)
 *  [ ] eleicao_id = id da eleição atual (GET /eleicoes/atual) no cadastro
 *  [ ] Só permitir salvar com a eleição AGENDADA (senão, formulário desabilitado + aviso)
 *  [ ] 409 número/login repetido → mostrar e.mensagem
 */
@Component({
  selector: 'app-candidato-form',
  standalone: true,
  imports: [AppHeaderComponent, IonContent, IonNote],
  template: `
    <app-header [titulo]="id ? 'Editar candidato' : 'Novo candidato'" voltarPara="/chefe/candidatos" />
    <ion-content class="ion-padding">
      <ion-note>TODO (Integrante 3): formulário do candidato.</ion-note>
    </ion-content>
  `,
})
export class CandidatoFormPage {
  private service = inject(CandidatosService);
  private eleicoes = inject(EleicoesService);
  id = Number(inject(ActivatedRoute).snapshot.paramMap.get('id')) || null;
  cargos = CARGOS;
}
