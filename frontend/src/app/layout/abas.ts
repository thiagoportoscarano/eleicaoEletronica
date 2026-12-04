/**
 * Abas (menu inferior) de cada perfil.
 * `tab` precisa ser igual ao `path` da rota filha em pages/<perfil>/<perfil>.routes.ts.
 * Nomes de ícones: https://ionic.io/ionicons (registre novos ícones em tabs-layout.component.ts).
 */
export interface Aba {
  tab: string;
  rotulo: string;
  icone: string;
}

export const ABAS_CHEFE: Aba[] = [
  { tab: 'painel', rotulo: 'Painel', icone: 'home-outline' },
  { tab: 'eleitores', rotulo: 'Eleitores', icone: 'people-outline' },
  { tab: 'candidatos', rotulo: 'Candidatos', icone: 'person-circle-outline' },
  { tab: 'apuracao', rotulo: 'Apuração', icone: 'bar-chart-outline' },
  { tab: 'sobre', rotulo: 'Sobre', icone: 'information-circle-outline' },
];

export const ABAS_ELEITOR: Aba[] = [
  { tab: 'votar', rotulo: 'Votar', icone: 'checkbox-outline' },
  { tab: 'comprovante', rotulo: 'Comprovante', icone: 'receipt-outline' },
  { tab: 'apuracao', rotulo: 'Apuração', icone: 'bar-chart-outline' },
  { tab: 'sobre', rotulo: 'Sobre', icone: 'information-circle-outline' },
];

export const ABAS_CANDIDATO: Aba[] = [
  { tab: 'acompanhamento', rotulo: 'Meu cargo', icone: 'trending-up-outline' },
  { tab: 'sobre', rotulo: 'Sobre', icone: 'information-circle-outline' },
];
