/** EleitorIn */
export interface EleitorIn {
  nome: string;
  login: string;
  senha: string;
}

/** EleitorUpdate (todos opcionais; senha só se for trocar) */
export type EleitorUpdate = Partial<EleitorIn>;

/** EleitorOut */
export interface Eleitor {
  id: number;
  nome: string;
  login: string;
}
