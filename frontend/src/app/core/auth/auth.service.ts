import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, from, switchMap, map } from 'rxjs';
import { ApiConfigService } from '../config/api.config';
import { LoginIn, Perfil, TokenOut, Usuario } from '../models';
import { TokenStorage } from './token.storage';

/** Página inicial de cada perfil (usada no login e nos guards). */
export const HOME_DO_PERFIL: Record<Perfil, string> = {
  CHEFE: '/chefe',
  ELEITOR: '/eleitor',
  CANDIDATO: '/candidato',
};

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private api = inject(ApiConfigService);
  private storage = inject(TokenStorage);
  private router = inject(Router);

  /** Sessão atual em memória (null = deslogado). */
  private sessao = signal<TokenOut | null>(null);

  readonly logado = computed(() => this.sessao() !== null);
  readonly usuario = computed<Usuario | null>(() => this.sessao()?.usuario ?? null);
  readonly perfil = computed<Perfil | null>(() => this.sessao()?.perfil ?? null);
  readonly token = computed<string | null>(() => this.sessao()?.access_token ?? null);

  /** Chamado uma vez na inicialização: recupera a sessão salva no aparelho. */
  async restaurarSessao(): Promise<void> {
    this.sessao.set(await this.storage.ler());
  }

  /** POST /auth/login → salva a sessão e devolve o perfil. */
  login(dados: LoginIn): Observable<Perfil> {
    return this.http.post<TokenOut>(this.api.url('/auth/login'), dados).pipe(
      switchMap((resp) => from(this.storage.salvar(resp)).pipe(map(() => resp))),
      map((resp) => {
        this.sessao.set(resp);
        return resp.perfil;
      }),
    );
  }

  /** GET /auth/me (útil para validar o token ao abrir o app). */
  me(): Observable<Usuario> {
    return this.http.get<Usuario>(this.api.url('/auth/me'));
  }

  async logout(aviso?: string): Promise<void> {
    this.sessao.set(null);
    await this.storage.limpar();
    await this.router.navigate(['/login'], aviso ? { queryParams: { aviso } } : {});
  }

  homeDoPerfil(perfil: Perfil | null = this.perfil()): string {
    return perfil ? HOME_DO_PERFIL[perfil] : '/login';
  }
}
