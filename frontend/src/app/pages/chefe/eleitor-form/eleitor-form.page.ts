import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonContent, IonNote } from '@ionic/angular/standalone';
import { EleitoresService } from '../../../core/services/eleitores.service';
import { AppHeaderComponent } from '../../../shared';

/**
 * CADASTRO / EDIÇÃO DE ELEITOR — responsável: Integrante 3
 *
 * Rotas: /chefe/eleitores/novo  e  /chefe/eleitores/:id
 * Endpoints: POST /eleitores · PUT /eleitores/{id} · GET /eleitores/{id}
 *
 * TODO:
 *  [ ] Formulário: nome (2-120), login (3-60), senha (4-100; na edição, opcional)
 *  [ ] Edição: carregar com obter(id); só enviar senha se preenchida
 *  [ ] 409 login repetido → mostrar e.mensagem
 *  [ ] Sucesso → AvisoService.sucesso() e voltar para /chefe/eleitores
 */
@Component({
  selector: 'app-eleitor-form',
  standalone: true,
  imports: [AppHeaderComponent, IonContent, IonNote],
  template: `
    <app-header [titulo]="id ? 'Editar eleitor' : 'Novo eleitor'" voltarPara="/chefe/eleitores" />
    <ion-content class="ion-padding">
      <ion-note>TODO (Integrante 3): formulário do eleitor.</ion-note>
    </ion-content>
  `,
})
export class EleitorFormPage {
  private service = inject(EleitoresService);
  id = Number(inject(ActivatedRoute).snapshot.paramMap.get('id')) || null;
}
