import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  AlertController, IonButton, IonContent, IonIcon, IonInput, IonItem, IonList, IonNote, IonSpinner, IonText,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { informationCircleOutline, serverOutline } from 'ionicons/icons';
import { AuthService } from '../../core/auth/auth.service';
import { ApiConfigService } from '../../core/config/api.config';
import { ErroApi } from '../../core/utils/erros';
import { AppHeaderComponent } from '../../shared/components/app-header/app-header.component';
import { AvisoService } from '../../shared/services/aviso.service';

/**
 * Login de qualquer perfil (POST /auth/login).
 * Depois do login, redireciona pelo campo `perfil` do TokenOut.
 */
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule, RouterLink, AppHeaderComponent,
    IonContent, IonList, IonItem, IonInput, IonButton, IonSpinner, IonText, IonNote, IonIcon,
  ],
  templateUrl: './login.page.html',
  styleUrl: './login.page.scss',
})
export class LoginPage {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private alertCtrl = inject(AlertController);
  private aviso = inject(AvisoService);
  protected api = inject(ApiConfigService);

  form = this.fb.nonNullable.group({
    login: ['', Validators.required],
    senha: ['', Validators.required],
  });

  carregando = signal(false);
  erro = signal<string | null>(null);
  /** Aviso vindo do error.interceptor (ex.: sessão expirada). */
  aviso$ = inject(ActivatedRoute).snapshot.queryParamMap.get('aviso');

  constructor() {
    addIcons({ serverOutline, informationCircleOutline });
  }

  entrar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.carregando.set(true);
    this.erro.set(null);

    this.auth.login(this.form.getRawValue()).subscribe({
      next: (perfil) => {
        this.carregando.set(false);
        this.form.reset();
        this.router.navigateByUrl(this.auth.homeDoPerfil(perfil), { replaceUrl: true });
      },
      error: (e: ErroApi) => {
        this.carregando.set(false);
        // 401 → "Login ou senha inválidos." | status 0 → sem conexão
        this.erro.set(e.semConexao ? `${e.mensagem}\nServidor: ${this.api.baseUrl()}` : e.mensagem);
      },
    });
  }

  /** Permite trocar o IP da API no celular sem recompilar o APK. */
  async configurarServidor() {
    const alerta = await this.alertCtrl.create({
      header: 'Endereço da API',
      message: 'Ex.: http://192.168.0.10:8000 (IP do computador na mesma rede Wi-Fi)',
      inputs: [{ name: 'url', type: 'url', value: this.api.baseUrl(), placeholder: 'http://IP:8000' }],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Padrão', handler: () => { this.api.restaurarPadrao(); } },
        {
          text: 'Salvar',
          handler: (dados: { url: string }) => {
            this.salvarServidor(dados.url);
          },
        },
      ],
    });
    await alerta.present();
  }

  private async salvarServidor(url: string) {
    if (!/^https?:\/\/.+/.test(url?.trim() ?? '')) {
      this.aviso.erro('Informe a URL completa, começando com http://');
      return;
    }
    await this.api.definir(url);
    const ok = await this.api.testarConexao();
    if (ok) this.aviso.sucesso('Conectado ao servidor.');
    else this.aviso.erro('Endereço salvo, mas o servidor não respondeu.');
  }
}
