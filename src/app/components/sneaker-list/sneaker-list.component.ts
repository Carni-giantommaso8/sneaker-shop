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

  selectedSneaker: Sneaker | null = null;

  sneakers: Sneaker[] = [
    {
      modello: 'Air Max 90',
      brand: 'Nike',
      prezzo: 149.99,
      taglieDisponibili: '38, 39, 40, 41, 42, 43, 44, 45',
      nuovoArrivo: false,
      fotoUrl: 'https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/4f37fca8-6bce-43e7-ad07-f57ae3c13142/air-max-90-shoes-kRsBnD.png',
      descrizioneMateriare: 'Tomaia in pelle e mesh traspirante. Suola in gomma con ammortizzazione Max Air.'
    },
    {
      modello: 'Ultraboost 22',
      brand: 'Adidas',
      prezzo: 189.95,
      taglieDisponibili: '39, 40, 41, 42, 43, 44',
      nuovoArrivo: true,
      fotoUrl: 'https://assets.adidas.com/images/w_600,f_auto,q_auto/7a2b4c8d1e6f4a9b8c7d6e5f4a3b2c1d_9366/ultraboost-22-shoes.jpg',
      descrizioneMateriare: 'Tomaia Primeknit+ adattiva. Intersuola BOOST per energia e comfort massimi.'
    },
    {
      modello: 'Chuck Taylor All Star',
      brand: 'Converse',
      prezzo: 74.99,
      taglieDisponibili: '36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46',
      nuovoArrivo: false,
      fotoUrl: 'https://www.converse.com/dw/image/v2/BCZC_PRD/on/demandware.static/-/Sites-cnv-master-catalog/default/dwf1cfa43a/images/a_107/M9166_A_107X1.jpg',
      descrizioneMateriare: 'Tomaia in tela di cotone. Suola vulcanizzata in gomma con punta arrotondata iconica.'
    },
    {
      modello: 'Old Skool',
      brand: 'Vans',
      prezzo: 89.00,
      taglieDisponibili: '38, 39, 40, 41, 42, 43',
      nuovoArrivo: true,
      fotoUrl: 'https://images.vans.com/is/image/VansEU/VN000D3HY28-HERO?$583x583$',
      descrizioneMateriare: 'Tomaia in suede e tela. Suola in gomma waffle per grip eccellente sullo skateboard.'
    },
    {
      modello: 'Suede Classic',
      brand: 'Puma',
      prezzo: 99.95,
      taglieDisponibili: '40, 41, 42, 43, 44, 45',
      nuovoArrivo: false,
      fotoUrl: 'https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_600,h_600/global/374915/03/sv01/fnd/ITA/fmt/png/PUMA-Suede-Classic-XXI-Sneakers',
      descrizioneMateriare: 'Tomaia in morbido suede. Fodera in tessuto con soletta imbottita per comfort tutto il giorno.'
    },
    {
      modello: 'Fresh Foam 1080v12',
      brand: 'New Balance',
      prezzo: 164.99,
      taglieDisponibili: '41, 42, 43, 44, 45',
      nuovoArrivo: true,
      fotoUrl: 'https://nb.scene7.com/is/image/NB/m1080n12_nb_02_i?$pdpflexf2$&qlt=80&fmt=webp&wid=880&hei=880',
      descrizioneMateriare: 'Tomaia in Hypoknit traspirante. Intersuola Fresh Foam X per ammortizzazione premium.'
    }
  ];

  select(sneaker: Sneaker): void {
    this.selectedSneaker = sneaker;
  }

  closeDetail(): void {
    this.selectedSneaker = null;
  }
}
