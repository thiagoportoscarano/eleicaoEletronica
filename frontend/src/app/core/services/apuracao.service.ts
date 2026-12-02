import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, switchMap, timer } from 'rxjs';
import { ApiConfigService } from '../config/api.config';
import { Apuracao, Resultado } from '../models';

/** routers/apuracao.py (Candidato recebe só o próprio cargo) */
@Injectable({ providedIn: 'root' })
export class ApuracaoService {
  private http = inject(HttpClient);
  private api = inject(ApiConfigService);

  /** GET /eleicoes/{id}/apuracao (parcial). 409 enquanto AGENDADA. */
  apuracao(eleicaoId: number): Observable<Apuracao> {
    return this.http.get<Apuracao>(this.api.url(`/eleicoes/${eleicaoId}/apuracao`));
  }

  /**
   * Apuração atualizada por polling (padrão: a cada 5 s).
   * Lembre de cancelar a inscrição ao sair da tela (ionViewWillLeave / takeUntilDestroyed).
   */
  acompanhar(eleicaoId: number, intervaloMs = 5000): Observable<Apuracao> {
    return timer(0, intervaloMs).pipe(switchMap(() => this.apuracao(eleicaoId)));
  }

  /** GET /eleicoes/{id}/resultado. 409 até a eleição ser ENCERRADA. */
  resultado(eleicaoId: number): Observable<Resultado> {
    return this.http.get<Resultado>(this.api.url(`/eleicoes/${eleicaoId}/resultado`));
  }
}
