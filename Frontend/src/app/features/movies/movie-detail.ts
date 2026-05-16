import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MovieService } from '../../core/services/movie.service';
import { ShowtimeService } from '../../core/services/showtime.service';
import { Movie, Showtime } from '../../core/models/models';
import { LucideDynamicIcon, LucideClock, LucideGlobe, LucideCalendar, LucideMapPin } from '@lucide/angular';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideDynamicIcon],
  template: `
    <div *ngIf="movie" class="movie-detail-page">
      <div class="backdrop" [style.backgroundImage]="'url(' + movie.posterUrl + ')'">
        <div class="backdrop-overlay"></div>
      </div>

      <div class="container detail-content">
        <div class="movie-header">
          <div class="poster-large">
            <img [src]="movie.posterUrl" [alt]="movie.title">
          </div>
          <div class="info-large">
            <span class="language-badge">{{ movie.language }}</span>
            <h1>{{ movie.title }}</h1>
            <div class="meta-row">
              <span><svg [lucideIcon]="ClockIcon" size="18"></svg> {{ movie.durationMinutes }} Minutes</span>
              <span><svg [lucideIcon]="GlobeIcon" size="18"></svg> {{ movie.language }}</span>
            </div>
            <p class="description">{{ movie.description }}</p>
          </div>
        </div>

        <div class="showtimes-section">
          <h2>Select Showtime</h2>
          <div class="showtime-grid">
            <div *ngFor="let show of showtimes" class="showtime-card">
              <div class="show-header">
                <svg [lucideIcon]="CalendarIcon" size="20"></svg>
                <span>{{ show.showDate | date:'EEEE, MMM d' }}</span>
              </div>
              <div class="show-time">{{ show.startTime.slice(0, 5) }}</div>
              <div class="show-meta">
                <span><svg [lucideIcon]="MapPinIcon" size="14"></svg> {{ show.hallName }}</span>
                <span class="price">{{ show.ticketPrice | currency }}</span>
              </div>
              <div class="seats-left">{{ show.availableSeats }} seats available</div>
              <a [routerLink]="['/booking', show.id]" class="btn-primary select-btn">Select Seats</a>
            </div>
            <div *ngIf="showtimes.length === 0" class="no-shows">
              <p>No showtimes available for this movie.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .movie-detail-page {
      position: relative;
      min-height: 100vh;
      padding-bottom: 5rem;
    }
    .backdrop {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 500px;
      background-size: cover;
      background-position: center;
      filter: blur(40px);
      z-index: -1;
      opacity: 0.3;
    }
    .backdrop-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to bottom, transparent, var(--bg-darker));
    }
    .detail-content {
      padding-top: 4rem;
    }
    .movie-header {
      display: flex;
      gap: 4rem;
      margin-bottom: 5rem;
    }
    .poster-large {
      flex-shrink: 0;
      width: 300px;
      aspect-ratio: 2/3;
      border-radius: 1rem;
      overflow: hidden;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
      border: 1px solid var(--glass-border);
    }
    .poster-large img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .info-large {
      padding-top: 2rem;
    }
    .language-badge {
      background: var(--primary);
      color: var(--bg-darker);
      padding: 0.25rem 0.75rem;
      border-radius: 0.5rem;
      font-weight: 700;
      font-size: 0.875rem;
      margin-bottom: 1.5rem;
      display: inline-block;
    }
    .info-large h1 {
      font-size: 3.5rem;
      font-weight: 800;
      margin-bottom: 1rem;
    }
    .meta-row {
      display: flex;
      gap: 2rem;
      color: var(--text-muted);
      font-size: 1.1rem;
      margin-bottom: 2rem;
    }
    .meta-row span {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .description {
      font-size: 1.125rem;
      color: var(--text-muted);
      max-width: 700px;
      line-height: 1.7;
    }
    .showtimes-section h2 {
      font-size: 2rem;
      margin-bottom: 2rem;
    }
    .showtime-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 2rem;
    }
    .showtime-card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 1rem;
      padding: 1.5rem;
      transition: all 0.3s;
    }
    .showtime-card:hover {
      border-color: var(--primary);
      background: rgba(251, 191, 36, 0.05);
    }
    .show-header {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--text-muted);
      margin-bottom: 1rem;
    }
    .show-time {
      font-size: 2rem;
      font-weight: 700;
      margin-bottom: 1rem;
    }
    .show-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.5rem;
    }
    .price {
      font-weight: 700;
      color: var(--primary);
    }
    .seats-left {
      font-size: 0.875rem;
      color: var(--text-muted);
      margin-bottom: 1.5rem;
    }
    .select-btn {
      display: block;
      width: 100%;
      text-align: center;
    }
    .no-shows {
      grid-column: 1 / -1;
      text-align: center;
      padding: 3rem;
      background: var(--card-bg);
      border-radius: 1rem;
      color: var(--text-muted);
    }
  `]
})
export class MovieDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private movieService = inject(MovieService);
  private showtimeService = inject(ShowtimeService);

  movie?: Movie;
  showtimes: Showtime[] = [];

  readonly ClockIcon = LucideClock;
  readonly GlobeIcon = LucideGlobe;
  readonly CalendarIcon = LucideCalendar;
  readonly MapPinIcon = LucideMapPin;

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      this.movieService.getById(id).subscribe(movie => this.movie = movie);
      this.showtimeService.getByMovie(id).subscribe(shows => this.showtimes = shows);
    });
  }
}
