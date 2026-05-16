import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MovieService } from '../../core/services/movie.service';
import { Movie } from '../../core/models/models';
import { LucideDynamicIcon, LucidePlus, LucideTrash2, LucideEdit } from '@lucide/angular';

@Component({
  selector: 'app-admin-movies',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideDynamicIcon],
  template: `
    <div class="admin-movies">
      <div class="header">
        <h2>Manage Movies</h2>
        <button (click)="showForm = !showForm" class="btn-primary">
          <svg [lucideIcon]="PlusIcon" size="18"></svg>
          {{ showForm ? 'Cancel' : 'Add Movie' }}
        </button>
      </div>

      <div *ngIf="showForm" class="movie-form glass-card animate-fade-in">
        <h3>{{ editingId ? 'Edit' : 'Add' }} Movie</h3>
        <form (ngSubmit)="saveMovie()">
          <div class="form-grid">
            <div class="form-group">
              <label>Title</label>
              <input type="text" name="title" [(ngModel)]="dto.title" required>
            </div>
            <div class="form-group">
              <label>Duration (min)</label>
              <input type="number" name="duration" [(ngModel)]="dto.durationMinutes" required>
            </div>
            <div class="form-group">
              <label>Language</label>
              <input type="text" name="language" [(ngModel)]="dto.language" required>
            </div>
            <div class="form-group">
              <label>Poster URL</label>
              <input type="text" name="poster" [(ngModel)]="dto.posterUrl">
            </div>
            <div class="form-group full-width">
              <label>Description</label>
              <textarea name="desc" [(ngModel)]="dto.description" rows="3"></textarea>
            </div>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn-primary">{{ editingId ? 'Update' : 'Create' }} Movie</button>
          </div>
        </form>
      </div>

      <div class="movie-list">
        <table>
          <thead>
            <tr>
              <th>Poster</th>
              <th>Title</th>
              <th>Language</th>
              <th>Duration</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let movie of movies">
              <td><img [src]="movie.posterUrl" class="thumb"></td>
              <td><strong>{{ movie.title }}</strong></td>
              <td>{{ movie.language }}</td>
              <td>{{ movie.durationMinutes }}m</td>
              <td class="actions">
                <button class="edit-btn" (click)="editMovie(movie)"><svg [lucideIcon]="EditIcon" size="16"></svg></button>
                <button class="delete-btn" (click)="deleteMovie(movie.id)"><svg [lucideIcon]="TrashIcon" size="16"></svg></button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .admin-movies .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }
    .movie-form {
      padding: 2rem;
      margin-bottom: 3rem;
    }
    .form-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1.5rem;
    }
    .full-width { grid-column: 1 / -1; }
    .form-group label { display: block; margin-bottom: 0.5rem; font-size: 0.875rem; color: var(--text-muted); }
    .form-group input, .form-group textarea {
      width: 100%;
      background: rgba(2, 6, 23, 0.5);
      border: 1px solid var(--border);
      border-radius: 0.5rem;
      padding: 0.75rem;
      color: var(--text-main);
    }
    .form-actions { margin-top: 2rem; display: flex; justify-content: flex-end; }
    
    table { width: 100%; border-collapse: collapse; }
    th { text-align: left; padding: 1rem; color: var(--text-muted); border-bottom: 1px solid var(--border); }
    td { padding: 1rem; border-bottom: 1px solid var(--border); vertical-align: middle; }
    .thumb { width: 40px; height: 60px; object-fit: cover; border-radius: 4px; }
    .actions { display: flex; gap: 0.5rem; }
    .edit-btn, .delete-btn { width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
    .edit-btn { background: rgba(251, 191, 36, 0.1); color: var(--primary); }
    .delete-btn { background: rgba(239, 68, 68, 0.1); color: #ef4444; }
    .edit-btn:hover { background: var(--primary); color: var(--bg-darker); }
    .delete-btn:hover { background: #ef4444; color: white; }
  `]
})
export class AdminMovies implements OnInit {
  private movieService = inject(MovieService);
  
  movies: Movie[] = [];
  showForm = false;
  editingId: number | null = null;
  dto = { title: '', durationMinutes: 120, language: '', posterUrl: '', description: '' };

  readonly PlusIcon = LucidePlus;
  readonly TrashIcon = LucideTrash2;
  readonly EditIcon = LucideEdit;

  ngOnInit() {
    this.loadMovies();
  }

  loadMovies() {
    this.movieService.getAll().subscribe(res => this.movies = res);
  }

  editMovie(movie: Movie) {
    this.editingId = movie.id;
    this.dto = { ...movie };
    this.showForm = true;
  }

  saveMovie() {
    if (this.editingId) {
      this.movieService.update(this.editingId, this.dto).subscribe(() => {
        this.reset();
        this.loadMovies();
      });
    } else {
      this.movieService.create(this.dto).subscribe(() => {
        this.reset();
        this.loadMovies();
      });
    }
  }

  deleteMovie(id: number) {
    if (confirm('Are you sure?')) {
      this.movieService.delete(id).subscribe(() => this.loadMovies());
    }
  }

  reset() {
    this.editingId = null;
    this.dto = { title: '', durationMinutes: 120, language: '', posterUrl: '', description: '' };
    this.showForm = false;
  }
}
