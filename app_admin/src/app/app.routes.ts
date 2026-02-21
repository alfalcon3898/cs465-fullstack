import { Routes } from '@angular/router';
import { TripListingComponent } from './trip-listing/trip-listing.component';
import { TripEditComponent } from './trip-edit/trip-edit';

export const routes: Routes = [
  { path: 'admin', component: TripListingComponent },
  { path: 'admin/edit/:id', component: TripEditComponent },

  // default redirect
  { path: '', redirectTo: '/admin', pathMatch: 'full' }
];