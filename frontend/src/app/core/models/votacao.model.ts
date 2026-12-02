import { Candidato } from './candidato.model';
import { Cargo } from './enums';

/** VotoIn: confirmado precisa ser true (o back recusa o voto sem confirmação). */
export interface VotoIn {
  candidato_id: number;
  confirmado: boolean;
}

/** VotoOut */
export interface VotoOut {
  eleicao_id: number;
  cargo: Cargo;
  mensagem: string;
}

/** GET /eleicoes/{id}/cargos (CargoCandidatosOut) */
export interface CargoCandidatos {
  cargo: Cargo;
  rotulo: string;
  ja_votou: boolean;
  candidatos: Candidato[];
}

/** GET /eleicoes/{id}/meus-votos (MeusVotosOut). Só cargos, nunca em quem votou. */
export interface MeusVotos {
  cargos_votados: Cargo[];
  cargos_pendentes: Cargo[];
}
