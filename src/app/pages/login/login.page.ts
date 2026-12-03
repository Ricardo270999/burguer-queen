import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, LoadingController, ToastController } from '@ionic/angular';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage {
  mode: 'login' | 'register' = 'login';
  email = 'test@gmail.com';
  password = '123456';
  address = '';

  constructor(
    private auth: AuthService,
    private router: Router,
    private loadingCtrl: LoadingController,
    private toastCtrl: ToastController,
    private alertCtrl: AlertController,
  ) {
    // Siempre se muestra el login al abrir la app: se cierra cualquier sesión previa
    this.auth.logout();
  }

  get valid(): boolean {
    const emailOk = /^\S+@\S+\.\S+$/.test(this.email);
    const passOk = this.password.length >= 4;
    return emailOk && passOk && (this.mode === 'login' || this.address.trim().length > 3);
  }

  async submit() {
    if (!this.valid) {
      return this.toast('Revisa tus datos: correo válido y contraseña de 4+ caracteres', 'warning');
    }
    const loading = await this.loadingCtrl.create({ message: 'Entrando…', duration: 8000 });
    await loading.present();

    const obs =
      this.mode === 'login'
        ? this.auth.login(this.email, this.password)
        : this.auth.register(this.email, this.password, this.address);

    obs.subscribe({
      next: async () => {
        await loading.dismiss();
        this.router.navigateByUrl('/home', { replaceUrl: true });
      },
      error: async () => {
        await loading.dismiss();
        const alert = await this.alertCtrl.create({
          header: 'No se pudo conectar con la API',
          message:
            'El servidor (localhost:3000) no respondió o las credenciales son incorrectas. ¿Quieres entrar en modo demo con datos simulados?',
          buttons: [
            { text: 'Cancelar', role: 'cancel' },
            { text: 'Modo demo', handler: () => this.demo() },
          ],
        });
        await alert.present();
      },
    });
  }

  demo() {
    this.auth.demoLogin(this.email || undefined, this.address || undefined);
    this.router.navigateByUrl('/home', { replaceUrl: true });
  }

  toggleMode() {
    this.mode = this.mode === 'login' ? 'register' : 'login';
  }

  private async toast(message: string, color = 'dark') {
    const t = await this.toastCtrl.create({ message, duration: 2200, color, position: 'top' });
    await t.present();
  }
}