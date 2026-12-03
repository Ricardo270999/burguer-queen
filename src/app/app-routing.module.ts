import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadChildren: () => import('./pages/login/login.module').then((m) => m.LoginPageModule),
  },
  {
    path: 'home',
    canActivate: [authGuard],
    loadChildren: () => import('./pages/home/home.module').then((m) => m.HomePageModule),
  },
  {
    path: 'product/:id',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./pages/product-detail/product-detail.module').then((m) => m.ProductDetailPageModule),
  },
  {
    path: 'cart',
    canActivate: [authGuard],
    loadChildren: () => import('./pages/cart/cart.module').then((m) => m.CartPageModule),
  },
  {
    path: 'confirmation',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./pages/confirmation/confirmation.module').then((m) => m.ConfirmationPageModule),
  },
  {
    path: 'orders',
    canActivate: [authGuard],
    loadChildren: () => import('./pages/orders/orders.module').then((m) => m.OrdersPageModule),
  },
  { path: '**', redirectTo: 'login' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
