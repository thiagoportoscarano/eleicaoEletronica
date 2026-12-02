import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiConfigService } from '../config/api.config';
import { Eleicao, EleicaoIn, EleicaoUpdate, Situacao } from '../models';

/** routers/eleicoes.py */
@Injectable({ providedIn: 'root' })
export class EleicoesService {
  private http = inject(HttpClient);
  private api = inject(ApiConfigService);

  /** GET /eleicoes?situacao= */
  listar(situacao?: Situacao): Observable<Eleicao[]> {
    const params = situacao ? new HttpParams().set('situacao', situacao) : undefined;
    return this.http.get<Eleicao[]>(this.api.url('/eleicoes'), { params });
  }

  /** GET /eleicoes/atual: a ABERTA; senão a próxima AGENDADA; senão a última ENCERRADA. 404 se não houver nenhuma. */
  atual(): Observable<Eleicao> {
    return this.http.get<Eleicao>(this.api.url('/eleicoes/atual'));
  }

  /** GET /eleicoes/{id} */
  obter(id: number): Observable<Eleicao> {
    return this.http.get<Eleicao>(this.api.url(`/eleicoes/${id}`));
  }

  /** POST /eleicoes (Chefe). Nasce AGENDADA. */
  criar(dados: EleicaoIn): Observable<Eleicao> {
    return this.http.post<Eleicao>(this.api.url('/eleicoes'), dados);
  }

  /** PUT /eleicoes/{id} (Chefe, só AGENDADA) */
  atualizar(id: number, dados: EleicaoUpdate): Observable<Eleicao> {
    return this.http.put<Eleicao>(this.api.url(`/eleicoes/${id}`), dados);
  }

  /** POST /eleicoes/{id}/abrir (Chefe): AGENDADA → ABERTA. 409 se não houver candidatos. */
  abrir(id: number): Observable<Eleicao> {
    return this.http.post<Eleicao>(this.api.url(`/eleicoes/${id}/abrir`), {});
  }

  /** POST /eleicoes/{id}/encerrar (Chefe): ABERTA → ENCERRADA */
  encerrar(id: number): Observable<Eleicao> {
    return this.http.post<Eleicao>(this.api.url(`/eleicoes/${id}/encerrar`), {});
  }
}
