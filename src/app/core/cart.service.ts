import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';
import { CartItem, Product } from './models';

const KEY = 'bq_cart';

/** Precio unitario = precio base + extras activados */
export function unitPrice(p: Product): number {
  let total = p.price;
  for (const g of p.extras ?? []) {
    for (const e of g.products) {
      for (const o of e.options) {
        if (o.activate) total += o.price;
      }
    }
  }
  return Math.round(total * 100) / 100;
}

export function activeExtras(p: Product): string[] {
  const names: string[] = [];
  for (const g of p.extras ?? []) {
    for (const e of g.products) {
      if (e.options.some((o) => o.activate)) names.push(e.name);
    }
  }
  return names;
}

/** Huella para agrupar el mismo producto con los mismos extras */
function signature(p: Product): string {
  return p._id + '|' + activeExtras(p).sort().join(',');
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private items$ = new BehaviorSubject<CartItem[]>(this.restore());

  readonly items = this.items$.asObservable();
  /** Total de piezas (para el badge) — se actualiza en tiempo real */
  readonly count$ = this.items$.pipe(map((l) => l.reduce((a, i) => a + i.quantity, 0)));
  /** Total en dinero — se actualiza en tiempo real */
  readonly total$ = this.items$.pipe(
    map((l) => Math.round(l.reduce((a, i) => a + unitPrice(i.product) * i.quantity, 0) * 100) / 100),
  );

  get snapshot(): CartItem[] {
    return this.items$.value;
  }

  private restore(): CartItem[] {
    try {
      return JSON.parse(localStorage.getItem(KEY) || '[]');
    } catch {
      return [];
    }
  }

  private commit(list: CartItem[]) {
    try {
      localStorage.setItem(KEY, JSON.stringify(list));
    } catch {}
    this.items$.next(list);
  }

  add(product: Product, quantity = 1) {
    const copy: Product = JSON.parse(JSON.stringify(product));
    const list = [...this.items$.value];
    const sig = signature(copy);
    const found = list.find((i) => signature(i.product) === sig);
    if (found) {
      found.quantity += quantity;
    } else {
      list.push({ quantity, product: copy });
    }
    this.commit(list);
  }

  setQuantity(index: number, quantity: number) {
    const list = [...this.items$.value];
    if (quantity <= 0) list.splice(index, 1);
    else list[index] = { ...list[index], quantity };
    this.commit(list);
  }

  remove(index: number) {
    const list = [...this.items$.value];
    list.splice(index, 1);
    this.commit(list);
  }

  clear() {
    this.commit([]);
  }
}
