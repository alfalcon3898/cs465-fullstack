import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TripDataService {

  private apiURL = 'http://localhost:3000/api/trips';

  constructor(private http: HttpClient) {}

  // ✅ Get all trips
  getTrips(): Observable<any[]> {
    return this.http.get<any[]>(this.apiURL);
  }

  // ✅ Get one trip by id
  getTripById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiURL}/${id}`);
  }

  // ✅ Update a trip
  updateTrip(id: string, trip: any): Observable<any> {
    return this.http.put<any>(`${this.apiURL}/${id}`, trip);
  }
}