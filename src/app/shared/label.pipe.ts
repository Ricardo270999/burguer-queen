import { Pipe, PipeTransform } from '@angular/core';
import { translate } from './labels';

@Pipe({ name: 'label' })
export class LabelPipe implements PipeTransform {
  transform(key: string | undefined | null): string {
    return translate(key ?? '');
  }
}
