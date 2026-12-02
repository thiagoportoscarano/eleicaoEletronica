import { Injectable, inject } from '@angular/core';
import { AlertController } from '@ionic/angular/standalone';

export interface OpcoesConfirmacao {
  titulo: string;
  mensagem: string;
  textoConfirmar?: string;
  textoCancelar?: string;
  /** Deixa o botão de confirmar vermelho (excluir, encerrar). */
  perigoso?: boolean;
}

/**
 * Diálogo de confirmação reutilizável (voto, exclusão, abrir e encerrar eleição).
 *   if (await this.confirmar.perguntar({ titulo: 'Confirmar voto', mensagem: '...' })) { ... }
 */
@Injectable({ providedIn: 'root' })
export class ConfirmarService {
  private alertCtrl = inject(AlertController);

  async perguntar(op: OpcoesConfirmacao): Promise<boolean> {
    const alerta = await this.alertCtrl.create({
      header: op.titulo,
      message: op.mensagem,
      buttons: [
        { text: op.textoCancelar ?? 'Cancelar', role: 'cancel' },
        { text: op.textoConfirmar ?? 'Confirmar', role: 'confirm', cssClass: op.perigoso ? 'alert-perigo' : '' },
      ],
    });
    await alerta.present();
    const { role } = await alerta.onDidDismiss();
    return role === 'confirm';
  }
}
