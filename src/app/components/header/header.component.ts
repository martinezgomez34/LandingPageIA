import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [ CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  menuItems = [
    { name: 'Inicio', link: '#home' },
    { name: 'Características', link: '#features' },
    { name: 'Acerca de', link: '#about' },
    { name: 'Contacto', link: '#contact' }
  ];
}