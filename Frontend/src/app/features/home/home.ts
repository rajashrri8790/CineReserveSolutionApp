import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MovieService } from '../../core/services/movie.service';
import { Movie } from '../../core/models/models';
import { LucideDynamicIcon, LucidePlay, LucideClock, LucideGlobe } from '@lucide/angular';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideDynamicIcon],
  template: `
    <section class="hero">
      <div class="hero-overlay"></div>
      <div class="container hero-content">
        <h1 class="animate-fade-in">Experience Cinema Like Never Before</h1>
        <p class="animate-fade-in" style="animation-delay: 0.1s">Book your favorite movies in the most premium theaters with CineReserve.</p>
        <div class="hero-btns animate-fade-in" style="animation-delay: 0.2s">
          <a href="#movies" class="btn-primary">Browse Movies</a>
        </div>
      </div>
    </section>

    <section id="movies" class="container movies-section">
      <div class="section-header">
        <h2>Now Showing</h2>
        <p>Discover the latest blockbusters and critically acclaimed films.</p>
      </div>

      <div class="movie-grid">
        <div *ngFor="let movie of movies" class="movie-card animate-fade-in">
          <div class="poster-container">
            <img [src]="movie.posterUrl || 'https://via.placeholder.com/300x450?text=No+Poster'" [alt]="movie.title">
            <div class="poster-overlay">
              <a [routerLink]="['/movie', movie.id]" class="btn-play">
                <svg [lucideIcon]="PlayIcon" size="24"></svg>
              </a>
            </div>
          </div>
          <div class="movie-info">
            <span class="language-tag">{{ movie.language }}</span>
            <h3>{{ movie.title }}</h3>
            <div class="movie-meta">
              <span><svg [lucideIcon]="ClockIcon" size="14"></svg> {{ movie.durationMinutes }}m</span>
              <span><svg [lucideIcon]="GlobeIcon" size="14"></svg> {{ movie.language }}</span>
            </div>
            <a [routerLink]="['/movie', movie.id]" class="book-btn">Book Tickets</a>
          </div>
        </div>
      </div>

      <div *ngIf="movies.length === 0" class="no-movies">
        <p>Loading movies...</p>
      </div>
    </section>
  `,
  styles: [`
    .hero {
      position: relative;
      height: 80vh;
      display: flex;
      align-items: center;
      background: url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=2070') center/cover;
      margin-top: -70px;
    }
    .hero-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to bottom, rgba(2, 6, 23, 0.4), var(--bg-darker));
    }
    .hero-content {
      position: relative;
      z-index: 10;
      max-width: 800px;
    }
    .hero h1 {
      font-size: 4rem;
      font-weight: 800;
      line-height: 1.1;
      margin-bottom: 1.5rem;
    }
    .hero p {
      font-size: 1.25rem;
      color: var(--text-muted);
      margin-bottom: 2rem;
    }
    .movies-section {
      padding: 5rem 1.5rem;
    }
    .section-header {
      margin-bottom: 3rem;
    }
    .section-header h2 {
      font-size: 2.5rem;
      margin-bottom: 0.5rem;
    }
    .section-header p {
      color: var(--text-muted);
    }
    .movie-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 2.5rem;
    }
    .movie-card {
      background: var(--card-bg);
      border-radius: 1rem;
      overflow: hidden;
      border: 1px solid var(--border);
      transition: transform 0.3s ease;
    }
    .movie-card:hover {
      transform: translateY(-10px);
    }
    .poster-container {
      position: relative;
      aspect-ratio: 2/3;
      overflow: hidden;
    }
    .poster-container img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .poster-overlay {
      position: absolute;
      inset: 0;
      background: rgba(15, 23, 42, 0.6);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.3s;
    }
    .movie-card:hover .poster-overlay {
      opacity: 1;
    }
    .btn-play {
      width: 60px;
      height: 60px;
      background: var(--primary);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--bg-darker);
      transform: scale(0.8);
      transition: transform 0.3s;
    }
    .movie-card:hover .btn-play {
      transform: scale(1);
    }
    .movie-info {
      padding: 1.5rem;
    }
    .language-tag {
      font-size: 0.75rem;
      text-transform: uppercase;
      font-weight: 700;
      color: var(--primary);
      margin-bottom: 0.5rem;
      display: block;
    }
    .movie-info h3 {
      font-size: 1.25rem;
      margin-bottom: 0.75rem;
    }
    .movie-meta {
      display: flex;
      gap: 1rem;
      color: var(--text-muted);
      font-size: 0.875rem;
      margin-bottom: 1.5rem;
    }
    .movie-meta span {
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }
    .book-btn {
      display: block;
      width: 100%;
      text-align: center;
      background: var(--glass);
      border: 1px solid var(--glass-border);
      padding: 0.75rem;
      border-radius: 0.5rem;
      font-weight: 600;
      transition: all 0.2s;
    }
    .book-btn:hover {
      background: var(--primary);
      color: var(--bg-darker);
      border-color: var(--primary);
    }
    .no-movies {
      text-align: center;
      padding: 3rem;
      color: var(--text-muted);
    }
  `]
})
export class Home implements OnInit {
  private movieService = inject(MovieService);
  movies: Movie[] = [];

  readonly PlayIcon = LucidePlay;
  readonly ClockIcon = LucideClock;
  readonly GlobeIcon = LucideGlobe;

  ngOnInit() {
    this.movieService.getAll().subscribe(movies => {
      this.movies = movies;
    });
  }
}
