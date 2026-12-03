import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { CartPage } from './cart.page';

@NgModule({
  declarations: [CartPage],
  imports: [SharedModule, RouterModule.forChild([{ path: '', component: CartPage }])],
})
export class CartPageModule {}
