import { Directive, ElementRef, HostListener, Input, OnChanges } from '@angular/core';
import { placeholderImg, productImgPath } from './labels';

/**
 * <img appSafeImg="burguer-steak.jpg" alt="..."> intenta cargar
 * assets/img/products/burguer-steak.jpg y, si no existe, muestra un placeholder.
 */
@Directive({ selector: 'img[appSafeImg]' })
export class SafeImgDirective implements OnChanges {
  @Input('appSafeImg') img = '';
  @Input() fallbackName = '';

  constructor(private el: ElementRef<HTMLImageElement>) {}

  ngOnChanges() {
    this.el.nativeElement.src = productImgPath(this.img) || placeholderImg(this.fallbackName || this.img);
  }

  @HostListener('error')
  onError() {
    const el = this.el.nativeElement;
    const fallback = placeholderImg(this.fallbackName || this.img);
    if (el.src !== fallback) el.src = fallback;
  }
}
