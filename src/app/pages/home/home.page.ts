import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { ApiService } from '../../core/api.service';
import { AuthService } from '../../core/auth.service';
import { CartService } from '../../core/cart.service';
import { Category, Product } from '../../core/models';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {
  categories: Category[] = [];
  products: Product[] = [];
  selectedCategory = '';
  search = '';
  maxPrice = 12;
  loading = true;

  constructor(
    public api: ApiService,
    public cart: CartService,
    private auth: AuthService,
    private router: Router,
    private toastCtrl: ToastController,
  ) {}

  ngOnInit() {
    this.api.getCategories().subscribe((cats) => {
      this.categories = cats;
      if (cats.length) this.selectCategory(cats[0]._id);
      else this.loading = false;
    });
  }

  selectCategory(id: string) {
    this.selectedCategory = id;
    this.loading = true;
    this.api.getProductsByCategory(id).subscribe((p) => {
      this.products = p;
      this.loading = false;
    });
  }

  /** Filtros: texto + precio máximo */
  get filtered(): Product[] {
    const q = this.search.trim().toLowerCase();
    return this.products.filter(
      (p) =>
        p.price <= this.maxPrice &&
        (!q || p.name.toLowerCase().includes(q) || (p.description ?? '').toLowerCase().includes(q)),
    );
  }

  get maxAvailable(): number {
    return Math.ceil(Math.max(12, ...this.products.map((p) => p.price)));
  }

  async quickAdd(ev: Event, p: Product) {
    ev.stopPropagation();
    this.cart.add(p);
    const t = await this.toastCtrl.create({
      message: 'Agregado al carrito 🛒',
      duration: 1200,
      position: 'bottom',
      color: 'success',
    });
    await t.present();
  }

  open(p: Product) {
    this.router.navigate(['/product', p._id]);
  }

  logout() {
    this.auth.logout();
    this.cart.clear();
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}
