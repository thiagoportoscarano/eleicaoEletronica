import { Perfil } from './enums';

/** POST /auth/login (LoginIn) */
export interface LoginIn {
  login: string;
  senha: string;
}

/** UsuarioOut */
export interface Usuario {
  id: number;
  nome: string;
  perfil: Perfil;
}

/** TokenOut */
export interface TokenOut {
  access_token: string;
  token_type: string;
  perfil: Perfil;
  usuario: Usuario;
}
