import { Routes } from '@angular/router';

/** Filhas de /eleitor. */
const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'votar' },
  {
    path: 'votar',
    children: [
      { path: '', loadComponent: () => import('./cargos/cargos.page').then((m) => m.CargosPage) },
      { path: ':cargo', loadComponent: () => import('./votar/votar.page').then((m) => m.VotarPage) },
    ],
  },
  { path: 'comprovante', loadComponent: () => import('./comprovante/comprovante.page').then((m) => m.ComprovantePage) },
  { path: 'apuracao', loadComponent: () => import('../apuracao/apuracao.page').then((m) => m.ApuracaoPage) },
  { path: 'sobre', loadComponent: () => import('../sobre/sobre.page').then((m) => m.SobrePage) },
];

export default routes;
