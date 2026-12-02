import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiConfigService } from '../config/api.config';
import { Candidato, CandidatoIn, CandidatoUpdate, Cargo } from '../models';

/** routers/candidatos.py (leitura: qualquer logado; escrita: Chefe, com eleição AGENDADA) */
@Injectable({ providedIn: 'root' })
export class CandidatosService {
  private http = inject(HttpClient);
  private api = inject(ApiConfigService);

  /** GET /candidatos?eleicao_id=&cargo= */
  listar(filtro: { eleicaoId?: number; cargo?: Cargo } = {}): Observable<Candidato[]> {
    let params = new HttpParams();
    if (filtro.eleicaoId != null) params = params.set('eleicao_id', filtro.eleicaoId);
    if (filtro.cargo) params = params.set('cargo', filtro.cargo);
    return this.http.get<Candidato[]>(this.api.url('/candidatos'), { params });
  }

  /** GET /candidatos/{id} */
  obter(id: number): Observable<Candidato> {
    return this.http.get<Candidato>(this.api.url(`/candidatos/${id}`));
  }

  /** POST /candidatos. 409 se login ou número (no cargo) repetido. */
  criar(dados: CandidatoIn): Observable<Candidato> {
    return this.http.post<Candidato>(this.api.url('/candidatos'), dados);
  }

  /** PUT /candidatos/{id} */
  atualizar(id: number, dados: CandidatoUpdate): Observable<Candidato> {
    return this.http.put<Candidato>(this.api.url(`/candidatos/${id}`), dados);
  }

  /** DELETE /candidatos/{id} */
  excluir(id: number): Observable<void> {
    return this.http.delete<void>(this.api.url(`/candidatos/${id}`));
  }
}
