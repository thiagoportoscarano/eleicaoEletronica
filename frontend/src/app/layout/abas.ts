/**
 * Abas (menu inferior) de cada perfil.
 * `tab` precisa ser igual ao `path` da rota filha em pages/<perfil>/<perfil>.routes.ts.
 * Nomes de ícones: https://ionic.io/ionicons (registre novos ícones em tabs-layout.component.ts).
 *
 * Por enquanto só a aba Sobre; as telas de cada perfil entram nas próximas etapas.
 */
export interface Aba {
  tab: string;
  rotulo: string;
  icone: string;
}

const SOBRE: Aba = { tab: 'sobre', rotulo: 'Sobre', icone: 'information-circle-outline' };

export const ABAS_CHEFE: Aba[] = [SOBRE];

export const ABAS_ELEITOR: Aba[] = [SOBRE];

export const ABAS_CANDIDATO: Aba[] = [SOBRE];
