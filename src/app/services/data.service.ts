import { Injectable } from '@angular/core';
import { Feature } from '../models/feature';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  getFeatures(): Feature[] {
    return [
      {
        icon: '🤖',
        title: 'Machine Learning',
        description: 'Algoritmos avanzados que aprenden y mejoran automáticamente.'
      },
      {
        icon: '🧠',
        title: 'Deep Learning',
        description: 'Redes neuronales profundas para análisis complejos.'
      },
      {
        icon: '📊',
        title: 'Análisis Predictivo',
        description: 'Predice tendencias y comportamientos futuros.'
      },
      {
        icon: '🗣️',
        title: 'Procesamiento de Lenguaje',
        description: 'Comprensión y generación de lenguaje natural.'
      }
    ];
  }
}