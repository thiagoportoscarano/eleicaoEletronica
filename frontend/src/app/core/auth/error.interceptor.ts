import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { ErroApi, extrairMensagem } from '../utils/erros';
import { AuthService } from './auth.service';

/**
 * Centraliza o tratamento de erros HTTP:
 *  - converte qualquer erro em ErroApi { status, mensagem } (as pages só exibem e.mensagem);
 *  - 401 fora do login = sessão vencida → limpa o token e volta ao login com aviso.
 *
 * Erros de regra (409 eleição fechada, 409 voto repetido, 404...) seguem para a page,
 * que decide como mostrar (mensagem, estado-vazio etc.).
 */
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);

  return next(req).pipe(
    catchError((erro: HttpErrorResponse) => {
      const ehLogin = req.url.endsWith('/auth/login');
      if (erro.status === 401 && !ehLogin && auth.logado()) {
        auth.logout('Sua sessão expirou. Faça login novamente.');
      }
      return throwError(() => new ErroApi(erro.status, extrairMensagem(erro)));
    }),
  );
};
