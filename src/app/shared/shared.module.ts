import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { LabelPipe } from './label.pipe';
import { SafeImgDirective } from './safe-img.directive';

@NgModule({
  declarations: [LabelPipe, SafeImgDirective],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, IonicModule, RouterModule],
  exports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    RouterModule,
    LabelPipe,
    SafeImgDirective,
  ],
})
export class SharedModule {}
