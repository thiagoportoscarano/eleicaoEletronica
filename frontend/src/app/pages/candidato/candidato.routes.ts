import { Routes } from '@angular/router';

/** Filhas de /candidato. O primeiro segmento de cada rota é uma aba (layout/abas.ts). */
const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'sobre' },
  { path: 'sobre', loadComponent: () => import('../sobre/sobre.page').then((m) => m.SobrePage) },
];

export default routes;
