import { Situacao } from './enums';

/** EleicaoIn. Datas no formato 'AAAA-MM-DD' e horas 'HH:MM' ou 'HH:MM:SS'. */
export interface EleicaoIn {
  titulo?: string | null;
  data: string;
  turno: 1 | 2;
  hora_abertura: string;
  hora_encerramento: string;
}

/** EleicaoUpdate (todos opcionais) */
export type EleicaoUpdate = Partial<EleicaoIn>;

/** EleicaoOut */
export interface Eleicao {
  id: number;
  titulo: string | null;
  data: string;
  turno: number;
  hora_abertura: string;
  hora_encerramento: string;
  situacao: Situacao;
}
