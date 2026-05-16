import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { SeatLayout } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class SeatService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/seats`;

  getLayout(showId: number) {
    return this.http.get<SeatLayout>(`${this.apiUrl}/show/${showId}`);
  }
}
