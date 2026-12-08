import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import {
  IonButton, IonContent, IonInput, IonItem, IonList, IonSelect, IonSelectOption, IonSpinner, NavController,
  ViewWillEnter,
} from '@ionic/angular/standalone';
import { Eleicao, EleicaoIn } from '../../../core/models';
import { EleicoesService } from '../../../core/services/eleicoes.service';
import { ErroApi } from '../../../core/utils/erros';
import { AppHeaderComponent, AvisoService, ErroConexaoComponent } from '../../../shared';

/** 'HH:MM' tem largura fixa, então dá para comparar como texto. */
function horarios(grupo: AbstractControl): ValidationErrors | null {
  const { hora_abertura: ini, hora_encerramento: fim } = grupo.value;
  return ini && fim && fim <= ini ? { horarios: true } : null;
}

/**
 * CADASTRO / EDIÇÃO DE ELEIÇÃO — responsável: Integrante 2
 *
 * Rotas: /chefe/painel/eleicao/nova  e  /chefe/painel/eleicao/:id
 * Endpoints: POST /eleicoes · PUT /eleicoes/{id} · GET /eleicoes/{id}
 */
@Component({
  selector: 'app-eleicao-form',
  standalone: true,
  imports: [
    ReactiveFormsModule, AppHeaderComponent, ErroConexaoComponent,
    IonContent, IonList, IonItem, IonInput, IonSelect, IonSelectOption, IonButton, IonSpinner,
  ],
  templateUrl: './eleicao-form.page.html',
})
export class EleicaoFormPage implements ViewWillEnter {
  private eleicoes = inject(EleicoesService);
  private aviso = inject(AvisoService);
  private nav = inject(NavController);
  /** null = cadastro; número = edição */
  id = Number(inject(ActivatedRoute).snapshot.paramMap.get('id')) || null;

  form = inject(FormBuilder).nonNullable.group(
    {
      titulo: ['', Validators.maxLength(150)],
      data: ['', Validators.required],
      turno: [1 as 1 | 2, Validators.required],
      hora_abertura: ['08:00', Validators.required],
      hora_encerramento: ['17:00', Validators.required],
    },
    { validators: horarios },
  );

  carregando = signal(false);
  salvando = signal(false);
  /** Falha ao carregar os dados para edição. */
  erroCarga = signal<string | null>(null);
  /** Falha ao salvar. */
  erro = signal<string | null>(null);
  bloqueado = signal(false);

  ionViewWillEnter() {
    this.carregar();
  }

  carregar() {
    this.form.reset();
    this.form.enable();
    this.bloqueado.set(false);
    this.erro.set(null);
    this.erroCarga.set(null);
    if (!this.id) return;

    this.carregando.set(true);
    this.eleicoes.obter(this.id).subscribe({
      next: (e) => { this.preencher(e); this.carregando.set(false); },
      error: (e: ErroApi) => { this.erroCarga.set(e.mensagem); this.carregando.set(false); },
    });
  }

  salvar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const dados: EleicaoIn = { ...v, titulo: v.titulo.trim() };
    this.salvando.set(true);
    this.erro.set(null);
    const acao = this.id ? this.eleicoes.atualizar(this.id, dados) : this.eleicoes.criar(dados);
    acao.subscribe({
      next: () => {
        this.salvando.set(false);
        this.aviso.sucesso('Eleição salva.');
        this.nav.navigateBack('/chefe/painel');
      },
      error: (e: ErroApi) => { this.salvando.set(false); this.erro.set(e.mensagem); },
    });
  }

  private preencher(e: Eleicao) {
    this.form.setValue({
      titulo: e.titulo ?? '',
      data: e.data,
      turno: e.turno as 1 | 2,
      hora_abertura: e.hora_abertura.slice(0, 5),
      hora_encerramento: e.hora_encerramento.slice(0, 5),
    });
    if (e.situacao !== 'AGENDADA') {
      this.form.disable();
      this.bloqueado.set(true);
    }
  }
}
