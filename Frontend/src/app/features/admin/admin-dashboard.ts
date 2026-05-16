import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieService } from '../../core/services/movie.service';
import { AdminMovies } from './admin-movies';
import { LucideDynamicIcon, LucideLayoutDashboard, LucideFilm, LucideCalendar, LucideTrendingUp, LucideDollarSign } from '@lucide/angular';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, AdminMovies, LucideDynamicIcon],
  template: `
    <div class="admin-dashboard container">
      <div class="dash-header">
        <h1>Admin Dashboard</h1>
        <p>Manage your cinema operations and view analytics.</p>
      </div>

      <div class="stats-grid">
        <div class="stat-card glass-card">
          <div class="stat-icon"><svg [lucideIcon]="RevenueIcon" size="24"></svg></div>
          <div class="stat-info">
            <span class="label">Total Revenue</span>
            <span class="value">{{ stats.revenue | currency }}</span>
          </div>
        </div>
        <div class="stat-card glass-card">
          <div class="stat-icon"><svg [lucideIcon]="TrendingIcon" size="24"></svg></div>
          <div class="stat-info">
            <span class="label">Avg Occupancy</span>
            <span class="value">{{ stats.occupancy }}%</span>
          </div>
        </div>
        <div class="stat-card glass-card">
          <div class="stat-icon"><svg [lucideIcon]="MovieIcon" size="24"></svg></div>
          <div class="stat-info">
            <span class="label">Total Movies</span>
            <span class="value">{{ stats.totalMovies }}</span>
          </div>
        </div>
        <div class="stat-card glass-card">
          <div class="stat-icon"><svg [lucideIcon]="ShowtimeIcon" size="24"></svg></div>
          <div class="stat-info">
            <span class="label">Total Showtimes</span>
            <span class="value">{{ stats.totalShowtimes }}</span>
          </div>
        </div>
      </div>

      <div class="dash-content">
        <div class="tabs">
          <button [class.active]="activeTab === 'movies'" (click)="activeTab = 'movies'">Movies</button>
          <button [class.active]="activeTab === 'shows'" (click)="activeTab = 'shows'">Showtimes</button>
          <button [class.active]="activeTab === 'halls'" (click)="activeTab = 'halls'">Halls</button>
        </div>

        <div class="tab-panel">
          <app-admin-movies *ngIf="activeTab === 'movies'"></app-admin-movies>
          <div *ngIf="activeTab !== 'movies'" class="placeholder-panel">
            <svg [lucideIcon]="DashboardIcon" size="48"></svg>
            <p>Management for {{ activeTab }} is coming soon.</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-dashboard {
      padding: 4rem 1.5rem;
    }
    .dash-header {
      margin-bottom: 3rem;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
      margin-bottom: 4rem;
    }
    .stat-card {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      padding: 1.5rem;
    }
    .stat-icon {
      width: 48px;
      height: 48px;
      background: rgba(251, 191, 36, 0.1);
      color: var(--primary);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .stat-info .label {
      display: block;
      font-size: 0.875rem;
      color: var(--text-muted);
      margin-bottom: 0.25rem;
    }
    .stat-info .value {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--text-main);
    }
    .dash-content {
      background: var(--card-bg);
      border-radius: 1.5rem;
      border: 1px solid var(--border);
      overflow: hidden;
    }
    .tabs {
      display: flex;
      background: rgba(2, 6, 23, 0.5);
      padding: 0.5rem;
      border-bottom: 1px solid var(--border);
    }
    .tabs button {
      padding: 1rem 2rem;
      font-weight: 600;
      color: var(--text-muted);
      border-radius: 1rem;
      transition: all 0.2s;
    }
    .tabs button.active {
      background: var(--primary);
      color: var(--bg-darker);
    }
    .tab-panel {
      padding: 2rem;
    }
    .placeholder-panel {
      text-align: center;
      padding: 5rem;
      color: var(--text-muted);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1rem;
    }
  `]
})
export class AdminDashboard implements OnInit {
  private movieService = inject(MovieService);
  
  activeTab = 'movies';
  stats = {
    revenue: 12540,
    occupancy: 68,
    totalMovies: 0,
    totalShowtimes: 24
  };

  readonly DashboardIcon = LucideLayoutDashboard;
  readonly MovieIcon = LucideFilm;
  readonly ShowtimeIcon = LucideCalendar;
  readonly TrendingIcon = LucideTrendingUp;
  readonly RevenueIcon = LucideDollarSign;

  ngOnInit() {
    this.movieService.getAll().subscribe(movies => {
      this.stats.totalMovies = movies.length;
    });
  }
}
