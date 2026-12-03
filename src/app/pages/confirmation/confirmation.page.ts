import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { activeExtras, unitPrice } from '../../core/cart.service';
import { OrderResult } from '../../core/models';

@Component({
  selector: 'app-confirmation',
  templateUrl: './confirmation.page.html',
  styleUrls: ['./confirmation.page.scss'],
})
export class ConfirmationPage {
  order: OrderResult | null = null;
  unitPrice = unitPrice;
  activeExtras = activeExtras;

  constructor(private router: Router) {
    try {
      this.order = JSON.parse(sessionStorage.getItem('bq_last_order') || 'null');
    } catch {
      this.order = null;
    }
    if (!this.order) this.router.navigateByUrl('/home', { replaceUrl: true });
  }

  newOrder() {
    this.router.navigateByUrl('/home', { replaceUrl: true });
  }
}
