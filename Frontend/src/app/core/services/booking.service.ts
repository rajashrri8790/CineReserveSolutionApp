import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Booking, BookingRequest, OccupancyAnalytics, RevenueAnalytics } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/bookings`;

  book(dto: BookingRequest) {
    return this.http.post<Booking>(this.apiUrl, dto);
  }

  getMyBookings() {
    return this.http.get<any>(`${this.apiUrl}/my`).pipe(
      map(res => Array.isArray(res) ? res : res.value || [])
    );
  }

  getOccupancyAnalytics() {
    return this.http.get<any>(`${this.apiUrl}/analytics/occupancy`).pipe(
      map(res => Array.isArray(res) ? res : res.value || [])
    );
  }

  getRevenueAnalytics() {
    return this.http.get<any>(`${this.apiUrl}/analytics/revenue`).pipe(
      map(res => Array.isArray(res) ? res : res.value || [])
    );
  }
}
