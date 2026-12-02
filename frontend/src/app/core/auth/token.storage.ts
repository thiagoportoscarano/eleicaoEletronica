import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { TokenOut } from '../models';

const CHAVE_SESSAO = 'sessao';

/**
 * Guarda a sessão (token JWT + perfil + usuário) no aparelho com Capacitor Preferences.
 * No navegador, o Preferences usa o localStorage.
 */
@Injectable({ providedIn: 'root' })
export class TokenStorage {
  async salvar(sessao: TokenOut): Promise<void> {
    await Preferences.set({ key: CHAVE_SESSAO, value: JSON.stringify(sessao) });
  }

  async ler(): Promise<TokenOut | null> {
    const { value } = await Preferences.get({ key: CHAVE_SESSAO });
    if (!value) return null;
    try {
      return JSON.parse(value) as TokenOut;
    } catch {
      return null;
    }
  }

  async limpar(): Promise<void> {
    await Preferences.remove({ key: CHAVE_SESSAO });
  }
}
