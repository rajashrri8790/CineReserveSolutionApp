import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Showtime } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class ShowtimeService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/shows`;

  getAll() {
    return this.http.get<any>(this.apiUrl).pipe(
      map(res => Array.isArray(res) ? res : res.value || [])
    );
  }

  getByMovie(movieId: number) {
    return this.http.get<any>(`${this.apiUrl}/movie/${movieId}`).pipe(
      map(res => Array.isArray(res) ? res : res.value || [])
    );
  }

  create(dto: any) {
    return this.http.post<Showtime>(this.apiUrl, dto);
  }

  update(id: number, dto: any) {
    return this.http.put<Showtime>(`${this.apiUrl}/${id}`, dto);
  }

  delete(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
