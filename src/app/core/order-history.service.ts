import { Injectable } from '@angular/core';
import { OrderResult } from './models';

const key = (email: string) => `bq_orders_${(email || 'anon').toLowerCase()}`;

/** Historial local de pedidos por usuario (respaldo si la API no responde). */
@Injectable({ providedIn: 'root' })
export class OrderHistoryService {
  list(email: string): OrderResult[] {
    try {
      return JSON.parse(localStorage.getItem(key(email)) || '[]');
    } catch {
      return [];
    }
  }

  add(email: string, order: OrderResult) {
    const all = this.list(email);
    all.unshift(order);
    try {
      localStorage.setItem(key(email), JSON.stringify(all.slice(0, 100)));
    } catch {}
  }

  clear(email: string) {
    try {
      localStorage.removeItem(key(email));
    } catch {}
  }
}
