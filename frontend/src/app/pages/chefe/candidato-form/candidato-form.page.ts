import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import {
  IonButton, IonContent, IonInput, IonItem, IonList, IonSelect, IonSelectOption, IonSpinner, NavController,
  ViewWillEnter,
} from '@ionic/angular/standalone';
import { switchMap, tap } from 'rxjs';
import { Cargo, CARGOS, Eleicao } from '../../../core/models';
import { CandidatosService } from '../../../core/services/candidatos.service';
import { EleicoesService } from '../../../core/services/eleicoes.service';
import { ErroApi } from '../../../core/utils/erros';
import { AppHeaderComponent, AvisoService, ErroConexaoComponent } from '../../../shared';

/**
 * CADASTRO / EDIÇÃO DE CANDIDATO — responsável: Integrante 3
 *
 * Rotas: /chefe/candidatos/novo  e  /chefe/candidatos/:id
 * Endpoints: POST /candidatos · PUT /candidatos/{id} · GET /candidatos/{id} · GET /eleicoes/atual
 */
@Component({
  selector: 'app-candidato-form',
  standalone: true,
  imports: [
    ReactiveFormsModule, AppHeaderComponent, ErroConexaoComponent,
    IonContent, IonList, IonItem, IonInput, IonSelect, IonSelectOption, IonButton, IonSpinner,
  ],
  templateUrl: './candidato-form.page.html',
})
export class CandidatoFormPage implements ViewWillEnter {
  private service = inject(CandidatosService);
  private eleicoes = inject(EleicoesService);
  private aviso = inject(AvisoService);
  private nav = inject(NavController);
  id = Number(inject(ActivatedRoute).snapshot.paramMap.get('id')) || null;
  cargos = CARGOS;

  // A API não devolve o login do candidato: na edição, login e senha vazios mantêm os atuais.
  private obrigatorioNoCadastro = this.id ? [] : [Validators.required];

  form = inject(FormBuilder).group({
    nome: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(120)]],
    login: ['', [Validators.minLength(3), Validators.maxLength(60), ...this.obrigatorioNoCadastro]],
    senha: ['', [Validators.minLength(4), Validators.maxLength(100), ...this.obrigatorioNoCadastro]],
    numero: [null as number | null, [Validators.required, Validators.min(1), Validators.max(99999), Validators.pattern(/^\d+$/)]],
    partido: ['', [Validators.required, Validators.maxLength(40)]],
    cargo: [null as Cargo | null, Validators.required],
  });

  carregando = signal(true);
  salvando = signal(false);
  erroCarga = signal<string | null>(null);
  erro = signal<string | null>(null);
  /** Eleição do candidato (edição) ou a atual (cadastro). */
  eleicao = signal<Eleicao | null>(null);
  bloqueado = signal(false);

  ionViewWillEnter() {
    this.carregar();
  }

  carregar() {
    this.form.reset();
    this.form.enable();
    this.eleicao.set(null);
    this.bloqueado.set(false);
    this.erro.set(null);
    this.erroCarga.set(null);
    this.carregando.set(true);

    const eleicao$ = this.id
      ? this.service.obter(this.id).pipe(
          tap((c) => this.form.patchValue({ nome: c.nome, numero: c.numero, partido: c.partido, cargo: c.cargo })),
          switchMap((c) => this.eleicoes.obter(c.eleicao_id)),
        )
      : this.eleicoes.atual();

    eleicao$.subscribe({
      next: (e) => {
        this.eleicao.set(e);
        if (e.situacao !== 'AGENDADA') this.bloquear();
        this.carregando.set(false);
      },
      error: (e: ErroApi) => {
        this.carregando.set(false);
        if (!this.id && e.status === 404) this.bloquear(); // nenhuma eleição cadastrada
        else this.erroCarga.set(e.mensagem);
      },
    });
  }

  salvar() {
    const v = this.form.getRawValue();
    this.form.patchValue({ // só espaços não vale
      nome: v.nome?.trim() ?? '',
      login: v.login?.trim() ?? '',
      partido: v.partido?.trim() ?? '',
    });
    const eleicao = this.eleicao();
    if (this.form.invalid || !eleicao) {
      this.form.markAllAsTouched();
      return;
    }
    const f = this.form.getRawValue();
    const dados = { nome: f.nome!, numero: Number(f.numero), partido: f.partido!, cargo: f.cargo! };
    this.salvando.set(true);
    this.erro.set(null);
    const acao = this.id
      ? this.service.atualizar(this.id, {
          ...dados,
          ...(f.login ? { login: f.login } : {}),
          ...(f.senha ? { senha: f.senha } : {}),
        })
      : this.service.criar({ ...dados, login: f.login!, senha: f.senha!, eleicao_id: eleicao.id });
    acao.subscribe({
      next: () => {
        this.salvando.set(false);
        this.aviso.sucesso('Candidato salvo.');
        this.nav.navigateBack('/chefe/candidatos');
      },
      error: (e: ErroApi) => { this.salvando.set(false); this.erro.set(e.mensagem); }, // ex.: 409 número/login repetido
    });
  }

  private bloquear() {
    this.form.disable();
    this.bloqueado.set(true);
  }
}
