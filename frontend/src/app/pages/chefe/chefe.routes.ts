import { Routes } from '@angular/router';

/** Filhas de /chefe. O primeiro segmento de cada rota é uma aba (layout/abas.ts). */
const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'painel' },
  {
    path: 'painel',
    children: [
      { path: '', loadComponent: () => import('./painel/painel.page').then((m) => m.PainelPage) },
      { path: 'eleicao/nova', loadComponent: () => import('./eleicao-form/eleicao-form.page').then((m) => m.EleicaoFormPage) },
      { path: 'eleicao/:id', loadComponent: () => import('./eleicao-form/eleicao-form.page').then((m) => m.EleicaoFormPage) },
    ],
  },
  {
    path: 'eleitores',
    children: [
      { path: '', loadComponent: () => import('./eleitores/eleitores.page').then((m) => m.EleitoresPage) },
      { path: 'novo', loadComponent: () => import('./eleitor-form/eleitor-form.page').then((m) => m.EleitorFormPage) },
      { path: ':id', loadComponent: () => import('./eleitor-form/eleitor-form.page').then((m) => m.EleitorFormPage) },
    ],
  },
  {
    path: 'candidatos',
    children: [
      { path: '', loadComponent: () => import('./candidatos/candidatos.page').then((m) => m.CandidatosPage) },
      { path: 'novo', loadComponent: () => import('./candidato-form/candidato-form.page').then((m) => m.CandidatoFormPage) },
      { path: ':id', loadComponent: () => import('./candidato-form/candidato-form.page').then((m) => m.CandidatoFormPage) },
    ],
  },
  { path: 'apuracao', loadComponent: () => import('../apuracao/apuracao.page').then((m) => m.ApuracaoPage) },
  { path: 'sobre', loadComponent: () => import('../sobre/sobre.page').then((m) => m.SobrePage) },
];

export default routes;
