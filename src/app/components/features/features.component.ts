import { Component, OnInit } from '@angular/core';
import { Feature } from '../../models/feature';
import { DataService } from '../../services/data.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './features.component.html',
  styleUrl: './features.component.css'
})
export class FeaturesComponent implements OnInit {
  features: Feature[] = [];

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.features = this.dataService.getFeatures();
  }
}