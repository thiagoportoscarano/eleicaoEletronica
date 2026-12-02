import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiConfigService } from '../config/api.config';
import { Eleitor, EleitorIn, EleitorUpdate } from '../models';

/** routers/eleitores.py (todas as rotas são só do Chefe) */
@Injectable({ providedIn: 'root' })
export class EleitoresService {
  private http = inject(HttpClient);
  private api = inject(ApiConfigService);

  /** GET /eleitores?busca= (filtra por nome) */
  listar(busca?: string): Observable<Eleitor[]> {
    const params = busca?.trim() ? new HttpParams().set('busca', busca.trim()) : undefined;
    return this.http.get<Eleitor[]>(this.api.url('/eleitores'), { params });
  }

  /** GET /eleitores/{id} */
  obter(id: number): Observable<Eleitor> {
    return this.http.get<Eleitor>(this.api.url(`/eleitores/${id}`));
  }

  /** POST /eleitores. 409 se o login já existir. */
  criar(dados: EleitorIn): Observable<Eleitor> {
    return this.http.post<Eleitor>(this.api.url('/eleitores'), dados);
  }

  /** PUT /eleitores/{id} */
  atualizar(id: number, dados: EleitorUpdate): Observable<Eleitor> {
    return this.http.put<Eleitor>(this.api.url(`/eleitores/${id}`), dados);
  }

  /** DELETE /eleitores/{id}. 409 se o eleitor já votou. */
  excluir(id: number): Observable<void> {
    return this.http.delete<void>(this.api.url(`/eleitores/${id}`));
  }
}
