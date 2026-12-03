import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, OperatorFunction, of } from 'rxjs';
import { catchError, map, tap, timeout } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { MOCK_CATEGORIES, MOCK_PRODUCTS } from './mock-data';
import { Category, OrderPayload, Product, User } from './models';

/**
 * Capa de acceso a datos. Consume la API real (localhost:3000/api/v1) y,
 * si no responde, cae automáticamente a datos simulados.
 */
@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly base = environment.apiUrl;

  /** true cuando se están usando datos de respaldo */
  offline = false;

  constructor(private http: HttpClient) {}

  private authHeaders(token?: string | null): { headers?: HttpHeaders } {
    return token ? { headers: new HttpHeaders({ Authorization: `Bearer ${token}` }) } : {};
  }

  private fail<T>(fallback: T): OperatorFunction<T, T> {
    return catchError((): Observable<T> => {
      this.offline = true;
      return of(fallback);
    });
  }

  // ---------- Categorías y productos ----------
  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.base}/categories`).pipe(
      timeout(4000),
      tap(() => (this.offline = false)),
      this.fail(MOCK_CATEGORIES),
    );
  }

  getProductsByCategory(categoryId: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.base}/products/category/${categoryId}`).pipe(
      timeout(4000),
      this.fail(MOCK_PRODUCTS.filter((p) => p.category === categoryId)),
    );
  }

  getProductById(id: string): Observable<Product | undefined> {
    return this.http.get<Product>(`${this.base}/products/${id}`).pipe(
      timeout(4000),
      this.fail(MOCK_PRODUCTS.find((p) => p._id === id)),
    );
  }

  // ---------- Usuarios y auth ----------
  login(email: string, password: string): Observable<string> {
    return this.http.post<any>(`${this.base}/auth/login`, { email, password }).pipe(
      timeout(4000),
      map((res) => res?.token ?? res?.access_token ?? res?.accessToken ?? ''),
    );
  }

  createUser(email: string, password: string, address: string): Observable<User> {
    return this.http
      .post<User>(`${this.base}/users`, { email, password, address })
      .pipe(timeout(4000));
  }

  getUser(email: string, token: string): Observable<User> {
    return this.http
      .get<User>(`${this.base}/users`, {
        params: { email },
        ...this.authHeaders(token),
      })
      .pipe(timeout(4000));
  }

  // ---------- Pedidos ----------
  getOrders(token: string | null): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/orders`, this.authHeaders(token)).pipe(timeout(4000));
  }

  createOrder(order: OrderPayload, token: string | null): Observable<any> {
    return this.http
      .post<any>(`${this.base}/orders`, order, this.authHeaders(token))
      .pipe(timeout(4000));
  }
}
