import { Component } from '@angular/core'; // importazione del decoratore componente
import { SneakerListComponent } from './components/sneaker-list/sneaker-list.component'; // import componente lista sneaker

@Component({
  selector: 'app-root', // root selector dell'app
  standalone: true, // componente standalone senza modulo
  imports: [SneakerListComponent], // importa il componente lista sneaker
  template: `<app-sneaker-list></app-sneaker-list>` // mostra il componente lista sneaker
})
export class AppComponent {} // classe principale vuota
