import { Pipe, PipeTransform } from '@angular/core';

import { Money } from '../../core/models/api';

@Pipe({
  name: 'money',
  standalone: true
})
export class MoneyPipe implements PipeTransform {
  transform(value: Money | null | undefined): string {
    if (!value) {
      return '—';
    }

    return new Intl.NumberFormat('en', {
      style: 'currency',
      currency: value.currency || 'USD'
    }).format(value.amount);
  }
}
