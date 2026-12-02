import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { firstValueFrom, timeout } from 'rxjs';

/**
 * URL padrão da API.
 * - No navegador (ionic serve) com o back no mesmo PC: http://localhost:8000
 * - No celular (APK): http://IP-DO-PC:8000  (ex.: http://192.168.0.10:8000)
 *
 * Não precisa recompilar o APK quando o IP mudar: na tela de login há o botão
 * "Servidor", que salva outra URL no aparelho (Preferences).
 */
export const DEFAULT_API_URL = 'http://localhost:8000';

const CHAVE_URL = 'api_url';

@Injectable({ providedIn: 'root' })
export class ApiConfigService {
  private http = inject(HttpClient);

  /** URL base em uso (sem barra no final). */
  readonly baseUrl = signal(DEFAULT_API_URL);

  /** Chamado uma vez na inicialização do app (app.config.ts). */
  async carregar(): Promise<void> {
    const { value } = await Preferences.get({ key: CHAVE_URL });
    if (value) this.baseUrl.set(value);
  }

  async definir(url: string): Promise<void> {
    const limpa = url.trim().replace(/\/+$/, '');
    this.baseUrl.set(limpa);
    await Preferences.set({ key: CHAVE_URL, value: limpa });
  }

  async restaurarPadrao(): Promise<void> {
    this.baseUrl.set(DEFAULT_API_URL);
    await Preferences.remove({ key: CHAVE_URL });
  }

  /** Monta a URL completa de um endpoint: url('/eleicoes') → http://.../eleicoes */
  url(caminho: string): string {
    return `${this.baseUrl()}${caminho}`;
  }

  /** GET /saude: true se a API respondeu. Usado no botão "Testar conexão". */
  async testarConexao(url = this.baseUrl()): Promise<boolean> {
    try {
      await firstValueFrom(this.http.get(`${url.replace(/\/+$/, '')}/saude`).pipe(timeout(5000)));
      return true;
    } catch {
      return false;
    }
  }
}
