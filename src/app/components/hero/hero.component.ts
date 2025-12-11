import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent {
  title = 'El Futuro de la Inteligencia Artificial';
  subtitle = 'Descubre cómo la IA está transformando industrias y creando nuevas oportunidades. Soluciones innovadoras para un mundo inteligente.';
}