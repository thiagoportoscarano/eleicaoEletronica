import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiConfigService } from '../config/api.config';
import { CargoCandidatos, MeusVotos, VotoIn, VotoOut } from '../models';

/** routers/votacao.py (só Eleitor) */
@Injectable({ providedIn: 'root' })
export class VotacaoService {
  private http = inject(HttpClient);
  private api = inject(ApiConfigService);

  /** GET /eleicoes/{id}/cargos: candidatos por cargo + ja_votou */
  cargos(eleicaoId: number): Observable<CargoCandidatos[]> {
    return this.http.get<CargoCandidatos[]>(this.api.url(`/eleicoes/${eleicaoId}/cargos`));
  }

  /** GET /eleicoes/{id}/meus-votos: só os cargos, nunca em quem votou */
  meusVotos(eleicaoId: number): Observable<MeusVotos> {
    return this.http.get<MeusVotos>(this.api.url(`/eleicoes/${eleicaoId}/meus-votos`));
  }

  /**
   * POST /eleicoes/{id}/votos
   * 409 "A eleição não está aberta" | 409 "Você já votou para o cargo..."
   * Chame só depois do confirmar-dialog; o voto é irreversível.
   */
  votar(eleicaoId: number, candidatoId: number): Observable<VotoOut> {
    const corpo: VotoIn = { candidato_id: candidatoId, confirmado: true };
    return this.http.post<VotoOut>(this.api.url(`/eleicoes/${eleicaoId}/votos`), corpo);
  }
}
