import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { ApiService } from './api.service';
import { User } from './models';

const KEY = 'bq_session';

interface Session {
  user: User;
  token: string | null;
  demo: boolean;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private session$ = new BehaviorSubject<Session | null>(this.restore());

  readonly user$ = this.session$.pipe(map((s) => s?.user ?? null));

  constructor(private api: ApiService) {}

  private restore(): Session | null {
    try {
      return JSON.parse(localStorage.getItem(KEY) || 'null');
    } catch {
      return null;
    }
  }

  private save(s: Session | null) {
    try {
      if (s) localStorage.setItem(KEY, JSON.stringify(s));
      else localStorage.removeItem(KEY);
    } catch {}
    this.session$.next(s);
  }

  get isLoggedIn(): boolean {
    return !!this.session$.value;
  }
  get user(): User | null {
    return this.session$.value?.user ?? null;
  }
  get token(): string | null {
    return this.session$.value?.token ?? null;
  }
  get isDemo(): boolean {
    return !!this.session$.value?.demo;
  }

  /** Login contra la API; si la API no está disponible, modo demo local. */
  login(email: string, password: string): Observable<Session> {
    return this.api.login(email, password).pipe(
      switchMap((token) =>
        this.api.getUser(email, token).pipe(
          map((u) => ({ user: Array.isArray(u) ? u[0] : u, token, demo: false })),
          catchError(() =>
            of({ user: { _id: 'u-' + email, email, address: '' }, token, demo: false }),
          ),
        ),
      ),
      map((s: Session) => {
        this.save(s);
        return s;
      }),
    );
  }

  register(email: string, password: string, address: string): Observable<Session> {
    return this.api.createUser(email, password, address).pipe(
      switchMap(() => this.login(email, password)),
    );
  }

  /** Entrar sin backend (datos simulados) */
  demoLogin(email = 'demo@burguerqueen.com', address = 'Calle falsa 123'): Session {
    const s: Session = { user: { _id: 'demo-user', email, address }, token: null, demo: true };
    this.save(s);
    return s;
  }

  logout() {
    this.save(null);
  }
}
