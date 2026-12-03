import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { ConfirmationPage } from './confirmation.page';

@NgModule({
  declarations: [ConfirmationPage],
  imports: [SharedModule, RouterModule.forChild([{ path: '', component: ConfirmationPage }])],
})
export class ConfirmationPageModule {}
