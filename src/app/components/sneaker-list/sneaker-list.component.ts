import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { Sneaker } from '../../models/sneaker.model';
import { SneakerDetailComponent } from '../sneaker-detail/sneaker-detail.component';

@Component({
  selector: 'app-sneaker-list', 
  standalone: true, 
  imports: [CommonModule, SneakerDetailComponent],
  templateUrl: './sneaker-list.component.html', 
  styleUrls: ['./sneaker-list.component.css'] 
})
export class SneakerListComponent {
  selectedSneaker: Sneaker | null = null; // sneaker selezionata dall'utente

  sneakers: Sneaker[] = [ 
    {
      modello: 'Air Max 90', 
      brand: 'Nike',
      prezzo: 149.99, 
      taglieDisponibili: '38, 39, 40, 41, 42, 43, 44, 45', 
      fotoUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop' 
    },
    {
      modello: 'Ultraboost 22',
      brand: 'Adidas',
      prezzo: 189.95,
      taglieDisponibili: '39, 40, 41, 42, 43, 44',
      fotoUrl: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=300&fit=crop'
    },
    {
      modello: 'Chuck Taylor All Star',
      brand: 'Converse',
      prezzo: 74.99,
      taglieDisponibili: '36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46',
      fotoUrl: 'https://images.unsplash.com/photo-1463100099107-aa0980c362e6?w=400&h=300&fit=crop'
    },
    {
      modello: 'Old Skool',
      brand: 'Vans',
      prezzo: 89.0,
      taglieDisponibili: '38, 39, 40, 41, 42, 43',
      fotoUrl: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&h=300&fit=crop'
    },
    {
      modello: 'Suede Classic',
      brand: 'Puma',
      prezzo: 99.95,
      taglieDisponibili: '40, 41, 42, 43, 44, 45',
      fotoUrl: 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=400&h=300&fit=crop'
    },
    {
      modello: 'Fresh Foam 1080v12',
      brand: 'New Balance',
      prezzo: 164.99,
      taglieDisponibili: '41, 42, 43, 44, 45',
      fotoUrl: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=300&fit=crop'
    }
  ];

  select(sneaker: Sneaker): void { // seleziona una sneaker per il dettaglio
    this.selectedSneaker = sneaker; // imposta selectedSneaker
  }

  closeDetail(): void { // chiude il pannello dettaglio
    this.selectedSneaker = null; // reset selezione
  }
}