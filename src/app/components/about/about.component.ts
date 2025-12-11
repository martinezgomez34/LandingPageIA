import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  stats = [
    { number: '99%', label: 'Precisión' },
    { number: '24/7', label: 'Disponibilidad' },
    { number: '50+', label: 'Integraciones' },
    { number: '10k+', label: 'Usuarios' }
  ];
}