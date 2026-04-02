import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'currencyFormat' })
export class CurrencyFormatPipe implements PipeTransform {
  transform(value: number, code: string = 'USD'): string {
    if (value === null || value === undefined) return '';
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: code }).format(value);
  }
}
