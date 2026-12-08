import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import {
  IonButton, IonContent, IonInput, IonItem, IonList, IonSpinner, NavController, ViewWillEnter,
} from '@ionic/angular/standalone';
import { EleitoresService } from '../../../core/services/eleitores.service';
import { ErroApi } from '../../../core/utils/erros';
import { AppHeaderComponent, AvisoService, ErroConexaoComponent } from '../../../shared';

/**
 * CADASTRO / EDIÇÃO DE ELEITOR — responsável: Integrante 3
 *
 * Rotas: /chefe/eleitores/novo  e  /chefe/eleitores/:id
 * Endpoints: POST /eleitores · PUT /eleitores/{id} · GET /eleitores/{id}
 */
@Component({
  selector: 'app-eleitor-form',
  standalone: true,
  imports: [
    ReactiveFormsModule, AppHeaderComponent, ErroConexaoComponent,
    IonContent, IonList, IonItem, IonInput, IonButton, IonSpinner,
  ],
  templateUrl: './eleitor-form.page.html',
})
export class EleitorFormPage implements ViewWillEnter {
  private service = inject(EleitoresService);
  private aviso = inject(AvisoService);
  private nav = inject(NavController);
  id = Number(inject(ActivatedRoute).snapshot.paramMap.get('id')) || null;

  form = inject(FormBuilder).nonNullable.group({
    nome: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(120)]],
    login: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(60)]],
    // na edição a senha é opcional (vazia = mantém a atual)
    senha: ['', [Validators.minLength(4), Validators.maxLength(100), ...(this.id ? [] : [Validators.required])]],
  });

  carregando = signal(false);
  salvando = signal(false);
  erroCarga = signal<string | null>(null);
  erro = signal<string | null>(null);

  ionViewWillEnter() {
    this.carregar();
  }

  carregar() {
    this.form.reset();
    this.erro.set(null);
    this.erroCarga.set(null);
    if (!this.id) return;

    this.carregando.set(true);
    this.service.obter(this.id).subscribe({
      next: (e) => { this.form.patchValue({ nome: e.nome, login: e.login }); this.carregando.set(false); },
      error: (e: ErroApi) => { this.erroCarga.set(e.mensagem); this.carregando.set(false); },
    });
  }

  salvar() {
    const { nome, login } = this.form.getRawValue();
    this.form.patchValue({ nome: nome.trim(), login: login.trim() }); // só espaços não vale
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { senha, ...dados } = this.form.getRawValue();
    this.salvando.set(true);
    this.erro.set(null);
    const acao = this.id
      ? this.service.atualizar(this.id, senha ? { ...dados, senha } : dados)
      : this.service.criar({ ...dados, senha });
    acao.subscribe({
      next: () => {
        this.salvando.set(false);
        this.aviso.sucesso('Eleitor salvo.');
        this.nav.navigateBack('/chefe/eleitores');
      },
      error: (e: ErroApi) => { this.salvando.set(false); this.erro.set(e.mensagem); }, // ex.: 409 login repetido
    });
  }
}
