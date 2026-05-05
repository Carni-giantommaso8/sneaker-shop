import { Component, Input } from '@angular/core'; 
import { CommonModule } from '@angular/common';
import { Sneaker } from '../../models/sneaker.model'; 

@Component({
  selector: 'app-sneaker-detail', 
  standalone: true, 
  imports: [CommonModule], 
  templateUrl: './sneaker-detail.component.html',
  styleUrls: ['./sneaker-detail.component.css']
})
export class SneakerDetailComponent {
  @Input() sneaker!: Sneaker; // proprieta input che riceve sneaker dal componente padre

  get taglie(): string[] {
    return this.sneaker.taglieDisponibili.split(',').map(t => t.trim());
  } // getter che restituisce array di taglie disponibili
}
