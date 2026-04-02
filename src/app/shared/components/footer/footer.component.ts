import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `<mat-toolbar color="primary" class="footer"><span>© 2024 Customer Portal</span></mat-toolbar>`,
  styles: [`.footer { font-size: 12px; justify-content: center; }`]
})
export class FooterComponent { }
