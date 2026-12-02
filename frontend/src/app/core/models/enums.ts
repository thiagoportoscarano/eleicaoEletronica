/** Espelha app/enums.py do back-end. */
export type Perfil = 'CHEFE' | 'ELEITOR' | 'CANDIDATO';

export type Situacao = 'AGENDADA' | 'ABERTA' | 'ENCERRADA';

export type Cargo =
  | 'DEPUTADO_ESTADUAL'
  | 'DEPUTADO_FEDERAL'
  | 'SENADOR'
  | 'GOVERNADOR'
  | 'PRESIDENTE';

/** Mesma ordem e rótulos de CARGO_ROTULO no back (usado em selects de formulário). */
export const CARGOS: { valor: Cargo; rotulo: string }[] = [
  { valor: 'DEPUTADO_ESTADUAL', rotulo: 'Deputado Estadual' },
  { valor: 'DEPUTADO_FEDERAL', rotulo: 'Deputado Federal' },
  { valor: 'SENADOR', rotulo: 'Senador' },
  { valor: 'GOVERNADOR', rotulo: 'Governador' },
  { valor: 'PRESIDENTE', rotulo: 'Presidente da República' },
];

export function rotuloCargo(cargo: Cargo): string {
  return CARGOS.find((c) => c.valor === cargo)?.rotulo ?? cargo;
}
