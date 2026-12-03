import { Component, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, LoadingController } from '@ionic/angular';
import { firstValueFrom } from 'rxjs';
import { ApiService } from '../../core/api.service';
import { AuthService } from '../../core/auth.service';
import { activeExtras, CartService, unitPrice } from '../../core/cart.service';
import { CartItem, OrderResult } from '../../core/models';
import { OrderHistoryService } from '../../core/order-history.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.page.html',
  styleUrls: ['./cart.page.scss'],
})
export class CartPage implements OnDestroy {
  address = this.auth.user?.address || '';
  unitPrice = unitPrice;
  activeExtras = activeExtras;
  now = new Date(); // reloj en vivo
  private timer = setInterval(() => (this.now = new Date()), 1000);

  constructor(
    public cart: CartService,
    private auth: AuthService,
    private api: ApiService,
    private router: Router,
    private loadingCtrl: LoadingController,
    private alertCtrl: AlertController,
    private history: OrderHistoryService,
  ) {}

  ngOnDestroy() {
    clearInterval(this.timer);
  }

  inc(i: number, item: CartItem) {
    this.cart.setQuantity(i, item.quantity + 1);
  }
  dec(i: number, item: CartItem) {
    this.cart.setQuantity(i, item.quantity - 1);
  }

  async remove(i: number) {
    const alert = await this.alertCtrl.create({
      header: 'Quitar producto',
      message: '¿Eliminar este producto del carrito?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Eliminar', role: 'destructive', handler: () => this.cart.remove(i) },
      ],
    });
    await alert.present();
  }

  async checkout(total: number) {
    const user = this.auth.user;
    if (!user || !this.cart.snapshot.length) return;
    if (this.address.trim().length < 4) {
      const a = await this.alertCtrl.create({
        header: 'Falta la dirección',
        message: 'Escribe una dirección de entrega para continuar.',
        buttons: ['OK'],
      });
      return a.present();
    }

    const loading = await this.loadingCtrl.create({ message: 'Enviando pedido…' });
    await loading.present();

    const items = JSON.parse(JSON.stringify(this.cart.snapshot)) as CartItem[];
    let simulated = true;
    let date = new Date().toISOString();
    let id = 'BQ-' + Math.floor(100000 + Math.random() * 900000);

    // Intenta enviar a la API real; si no está disponible, simula el envío.
    if (!this.auth.isDemo) {
      try {
        const res = await firstValueFrom(
          this.api.createOrder({ products: items, user, address: this.address }, this.auth.token),
        );
        simulated = false;
        id = res?._id ?? res?.id ?? id;
        date = res?.createdAt ?? date;
      } catch {
        simulated = true;
      }
    }
    if (simulated) await new Promise((r) => setTimeout(r, 1200));

    const order: OrderResult = {
      id,
      total,
      date,
      items,
      address: this.address,
      simulated,
    };
    sessionStorage.setItem('bq_last_order', JSON.stringify(order));
    this.history.add(user.email, order);
    this.cart.clear();
    await loading.dismiss();
    this.router.navigateByUrl('/confirmation', { replaceUrl: true });
  }
}
