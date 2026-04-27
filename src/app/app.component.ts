import { Component } from '@angular/core';
import { SneakerListComponent } from './components/sneaker-list/sneaker-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SneakerListComponent],
  template: `<app-sneaker-list />`
})
export class AppComponent {}
