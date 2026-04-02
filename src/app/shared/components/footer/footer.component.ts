import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `<mat-toolbar color="primary" class="footer"><span>© 2024 Legacy UI Angular Demo</span></mat-toolbar>`,
  styles: [`.footer { font-size: 12px; justify-content: center; }`]
})
export class FooterComponent { }
