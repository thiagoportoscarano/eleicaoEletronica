import { inject } from '@angular/core';
import { Routes } from '@angular/router';
import { authGuard, jaLogadoGuard } from './core/auth/auth.guard';
import { AuthService } from './core/auth/auth.service';
import { roleGuard } from './core/auth/role.guard';
import { ABAS_CANDIDATO, ABAS_CHEFE, ABAS_ELEITOR } from './layout/abas';

const tabsLayout = () => import('./layout/tabs-layout.component').then((m) => m.TabsLayoutComponent);

/**
 * Rotas principais. Cada perfil tem sua área com abas e rotas filhas carregadas sob demanda.
 * authGuard exige login; roleGuard exige o perfil de data.perfis.
 */
export const routes: Routes = [
  // Raiz: manda para a área do perfil logado (ou para o login)
  { path: '', pathMatch: 'full', redirectTo: () => inject(AuthService).homeDoPerfil() },

  {
    path: 'login',
    canActivate: [jaLogadoGuard],
    loadComponent: () => import('./pages/login/login.page').then((m) => m.LoginPage),
  },
  {
    // "Sobre" também acessível antes do login
    path: 'sobre',
    loadComponent: () => import('./pages/sobre/sobre.page').then((m) => m.SobrePage),
  },

  {
    path: 'chefe',
    canActivate: [authGuard, roleGuard],
    data: { perfis: ['CHEFE'], abas: ABAS_CHEFE },
    loadComponent: tabsLayout,
    loadChildren: () => import('./pages/chefe/chefe.routes'),
  },
  {
    path: 'eleitor',
    canActivate: [authGuard, roleGuard],
    data: { perfis: ['ELEITOR'], abas: ABAS_ELEITOR },
    loadComponent: tabsLayout,
    loadChildren: () => import('./pages/eleitor/eleitor.routes'),
  },
  {
    path: 'candidato',
    canActivate: [authGuard, roleGuard],
    data: { perfis: ['CANDIDATO'], abas: ABAS_CANDIDATO },
    loadComponent: tabsLayout,
    loadChildren: () => import('./pages/candidato/candidato.routes'),
  },

  { path: '**', redirectTo: '' },
];
