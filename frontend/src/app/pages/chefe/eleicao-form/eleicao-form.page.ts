import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonContent, IonNote } from '@ionic/angular/standalone';
import { EleicoesService } from '../../../core/services/eleicoes.service';
import { AppHeaderComponent } from '../../../shared';

/**
 * CADASTRO / EDIÇÃO DE ELEIÇÃO — responsável: Integrante 2
 *
 * Rotas: /chefe/painel/eleicao/nova  e  /chefe/painel/eleicao/:id
 * Endpoints: POST /eleicoes · PUT /eleicoes/{id} · GET /eleicoes/{id}
 *
 * TODO:
 *  [ ] Formulário reativo: titulo (opcional), data, turno (1|2), hora_abertura, hora_encerramento
 *      (ion-datetime ou ion-input type="date"/"time"; enviar 'AAAA-MM-DD' e 'HH:MM')
 *  [ ] Validar encerramento > abertura (o back também valida e devolve 422)
 *  [ ] Se tiver :id, carregar com obter(id) e salvar com atualizar() (só AGENDADA)
 *  [ ] Sucesso: AvisoService.sucesso() e voltar para /chefe/painel
 *  [ ] Erro: mostrar e.mensagem (vem pronto do error.interceptor)
 */
@Component({
  selector: 'app-eleicao-form',
  standalone: true,
  imports: [AppHeaderComponent, IonContent, IonNote],
  template: `
    <app-header [titulo]="id ? 'Editar eleição' : 'Nova eleição'" voltarPara="/chefe/painel" />
    <ion-content class="ion-padding">
      <ion-note>TODO (Integrante 2): formulário da eleição.</ion-note>
    </ion-content>
  `,
})
export class EleicaoFormPage {
  private eleicoes = inject(EleicoesService);
  /** null = cadastro; número = edição */
  id = Number(inject(ActivatedRoute).snapshot.paramMap.get('id')) || null;
}
