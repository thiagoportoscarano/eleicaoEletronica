import { Routes } from '@angular/router';

/** Filhas de /candidato. */
const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'acompanhamento' },
  {
    path: 'acompanhamento',
    loadComponent: () => import('./acompanhamento/acompanhamento.page').then((m) => m.AcompanhamentoPage),
  },
  { path: 'sobre', loadComponent: () => import('../sobre/sobre.page').then((m) => m.SobrePage) },
];

export default routes;
