import { HttpErrorResponse } from '@angular/common/http';

/**
 * Erro já "traduzido" pelo error.interceptor.
 * Toda chamada que falhar chega na page como ErroApi, com status e mensagem prontos.
 *
 *   this.service.algo().subscribe({ error: (e: ErroApi) => this.erro.set(e.mensagem) })
 */
export class ErroApi extends Error {
  constructor(
    public readonly status: number,
    public readonly mensagem: string,
  ) {
    super(mensagem);
  }

  /** status 0 = o app não conseguiu falar com o servidor (offline, IP errado, API desligada). */
  get semConexao(): boolean {
    return this.status === 0;
  }
}

export const MSG_SEM_CONEXAO = 'Não foi possível conectar ao servidor. Verifique a rede e o endereço da API.';

/**
 * O FastAPI devolve `detail` em dois formatos:
 *  - erros de negócio:  { "detail": "A eleição não está aberta." }
 *  - erros de validação (422 do Pydantic): { "detail": [ { "loc": [...], "msg": "..." } ] }
 */
export function extrairMensagem(erro: HttpErrorResponse): string {
  if (erro.status === 0) return MSG_SEM_CONEXAO;

  const detail = erro.error?.detail;
  if (typeof detail === 'string') return detail;
  if (Array.isArray(detail) && detail.length) {
    return detail
      .map((d: { loc?: (string | number)[]; msg?: string }) => {
        const campo = d.loc?.filter((p) => p !== 'body').join('.');
        const msg = (d.msg ?? 'valor inválido').replace(/^Value error, /, '');
        return campo ? `${campo}: ${msg}` : msg;
      })
      .join('\n');
  }

  switch (erro.status) {
    case 401: return 'Sessão expirada. Faça login novamente.';
    case 403: return 'Você não tem permissão para esta operação.';
    case 404: return 'Dados não encontrados.';
    default: return `Erro inesperado (${erro.status}).`;
  }
}
