import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router'; // ⭐ ADD THIS

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule, RouterLink], // ⭐ ADD RouterLink HERE
  templateUrl: './trip-card.html',
  styleUrls: ['./trip-card.css']
})
export class TripCard {
  @Input() trip: any;
}