import { Injectable, inject } from '@angular/core';
import { ToastController } from '@ionic/angular/standalone';

/**
 * Mensagens rápidas (toast) de sucesso/erro.
 *   this.aviso.sucesso('Eleitor salvo.');
 *   this.aviso.erro(e.mensagem);
 */
@Injectable({ providedIn: 'root' })
export class AvisoService {
  private toastCtrl = inject(ToastController);

  sucesso(mensagem: string) {
    return this.mostrar(mensagem, 'success');
  }

  erro(mensagem: string) {
    return this.mostrar(mensagem, 'danger', 4000);
  }

  private async mostrar(message: string, color: string, duration = 2500) {
    const t = await this.toastCtrl.create({ message, color, duration, position: 'bottom' });
    await t.present();
  }
}
