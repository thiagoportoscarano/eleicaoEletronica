import { Cargo } from './enums';

/** CandidatoIn */
export interface CandidatoIn {
  nome: string;
  login: string;
  senha: string;
  numero: number;
  partido: string;
  cargo: Cargo;
  eleicao_id: number;
}

/** CandidatoUpdate (todos opcionais; eleicao_id não muda) */
export type CandidatoUpdate = Partial<Omit<CandidatoIn, 'eleicao_id'>>;

/** CandidatoOut */
export interface Candidato {
  id: number;
  usuario_id: number;
  nome: string;
  numero: number;
  partido: string;
  cargo: Cargo;
  eleicao_id: number;
}
