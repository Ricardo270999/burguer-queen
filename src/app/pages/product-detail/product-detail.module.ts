import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { ProductDetailPage } from './product-detail.page';

@NgModule({
  declarations: [ProductDetailPage],
  imports: [SharedModule, RouterModule.forChild([{ path: '', component: ProductDetailPage }])],
})
export class ProductDetailPageModule {}
