import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Movie } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/movies`;

  getAll() {
    return this.http.get<any>(this.apiUrl).pipe(
      map(res => Array.isArray(res) ? res : res.value || [])
    );
  }

  getById(id: number) {
    return this.http.get<Movie>(`${this.apiUrl}/${id}`);
  }

  create(dto: any) {
    return this.http.post<Movie>(this.apiUrl, dto);
  }

  update(id: number, dto: any) {
    return this.http.put<Movie>(`${this.apiUrl}/${id}`, dto);
  }

  delete(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
