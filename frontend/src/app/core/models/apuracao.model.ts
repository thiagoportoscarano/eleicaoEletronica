import { Cargo, Situacao } from './enums';

/** CandidatoVotosOut */
export interface CandidatoVotos {
  candidato_id: number;
  nome: string;
  numero: number;
  partido: string;
  votos: number;
}

/** CargoApuracaoOut */
export interface CargoApuracao {
  cargo: Cargo;
  rotulo: string;
  total_votos: number;
  candidatos: CandidatoVotos[];
}

/** GET /eleicoes/{id}/apuracao (ApuracaoOut) */
export interface Apuracao {
  eleicao_id: number;
  situacao: Situacao;
  cargos: CargoApuracao[];
}

/** CargoResultadoOut: vencedor é null quando não houve votos ou houve empate. */
export interface CargoResultado extends CargoApuracao {
  vencedor: CandidatoVotos | null;
  empate: boolean;
}

/** GET /eleicoes/{id}/resultado (ResultadoOut) */
export interface Resultado {
  eleicao_id: number;
  situacao: Situacao;
  cargos: CargoResultado[];
}
