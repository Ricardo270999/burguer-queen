import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { AuthService } from '../../core/auth.service';
import { activeExtras, unitPrice } from '../../core/cart.service';
import { OrderResult } from '../../core/models';
import { OrderHistoryService } from '../../core/order-history.service';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.page.html',
  styleUrls: ['./orders.page.scss'],
})
export class OrdersPage implements OnInit {
  orders: OrderResult[] = [];
  loading = true;
  fromApi = false;
  open = new Set<string>();
  unitPrice = unitPrice;
  activeExtras = activeExtras;

  constructor(
    private auth: AuthService,
    private history: OrderHistoryService,
    private alertCtrl: AlertController,
  ) {}

  private get email(): string {
    return this.auth.user?.email ?? '';
  }

  ngOnInit() {
    // Solo se muestra el historial guardado en este dispositivo:
    // así no aparecen pedidos hechos por otras personas desde otros dispositivos.
    this.orders = [...this.history.list(this.email)].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    );
    this.loading = false;
  }

  toggle(id: string) {
    this.open.has(id) ? this.open.delete(id) : this.open.add(id);
  }

  count(o: OrderResult): number {
    return o.items.reduce((a, i) => a + i.quantity, 0);
  }

  async clearLocal() {
    const alert = await this.alertCtrl.create({
      header: 'Borrar historial local',
      message:
        'Se borrará el historial guardado en este dispositivo. Los pedidos guardados en el servidor no se eliminan.',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Borrar',
          role: 'destructive',
          handler: () => {
            this.history.clear(this.email);
            this.orders = this.orders.filter((o) => !o.simulated && this.fromApi);
          },
        },
      ],
    });
    await alert.present();
  }
}
