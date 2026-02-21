import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TripDataService } from '../trip-data.service';

@Component({
  selector: 'app-trip-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './trip-edit.html',
  styleUrls: ['./trip-edit.css']
})
export class TripEditComponent {
  tripId = '';
  trip: any = null;

  constructor(
    private route: ActivatedRoute,
    private tripData: TripDataService
  ) {
    this.tripId = this.route.snapshot.paramMap.get('id') ?? '';
    this.trip = this.tripData.getTripById(this.tripId);
  }

  save() {
    console.log('Saving trip:', this.trip);
    alert('Saved (demo). Next step is real API save.');
  }
}