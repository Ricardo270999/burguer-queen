import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { ApiService } from '../../core/api.service';
import { CartService, unitPrice } from '../../core/cart.service';
import { ExtraProduct, Product } from '../../core/models';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.page.html',
  styleUrls: ['./product-detail.page.scss'],
})
export class ProductDetailPage implements OnInit {
  product?: Product;
  quantity = 1;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private api: ApiService,
    public cart: CartService,
    private toastCtrl: ToastController,
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id') ?? '';
    this.api.getProductById(id).subscribe((p) => {
      this.product = p ? JSON.parse(JSON.stringify(p)) : undefined;
      this.loading = false;
    });
  }

  /** Precio unitario en tiempo real según los extras elegidos */
  get unit(): number {
    return this.product ? unitPrice(this.product) : 0;
  }

  get total(): number {
    return Math.round(this.unit * this.quantity * 100) / 100;
  }

  isOn(e: ExtraProduct): boolean {
    return e.options.some((o) => o.activate);
  }

  toggle(e: ExtraProduct) {
    const on = !this.isOn(e);
    e.options.forEach((o) => (o.activate = on));
  }

  extraPrice(e: ExtraProduct): number {
    return e.options[0]?.price ?? 0;
  }

  inc() {
    this.quantity++;
  }
  dec() {
    if (this.quantity > 1) this.quantity--;
  }

  async add() {
    if (!this.product) return;
    this.cart.add(this.product, this.quantity);
    const t = await this.toastCtrl.create({
      message: `${this.quantity} × agregado al carrito 🛒`,
      duration: 1400,
      color: 'success',
      position: 'top',
    });
    await t.present();
    this.router.navigateByUrl('/home');
  }
}
