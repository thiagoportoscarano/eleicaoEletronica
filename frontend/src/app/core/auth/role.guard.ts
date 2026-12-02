import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Perfil } from '../models';
import { AuthService } from './auth.service';

/**
 * Exige o perfil declarado na rota:
 *   { path: 'chefe', canActivate: [authGuard, roleGuard], data: { perfis: ['CHEFE'] } }
 *
 * Quem tenta abrir a área de outro perfil volta para a própria área.
 * (A proteção de verdade continua na API, que responde 403.)
 */
export const roleGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const permitidos = (route.data['perfis'] as Perfil[] | undefined) ?? [];
  const perfil = auth.perfil();

  if (perfil && permitidos.includes(perfil)) return true;
  return inject(Router).parseUrl(auth.homeDoPerfil(perfil));
};
