import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { LucideDynamicIcon, LucideFilm, LucideUser, LucideLogOut, LucideLayoutDashboard, LucideTicket } from '@lucide/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, LucideDynamicIcon],
  template: `
    <nav class="nav-container">
      <div class="container nav-content">
        <a routerLink="/" class="logo">
          <svg [lucideIcon]="FilmIcon" class="logo-icon"></svg>
          <span>Cine<span class="text-gold">Reserve</span></span>
        </a>

        <div class="nav-links">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Home</a>
          <ng-container *ngIf="auth.isAuthenticated()">
            <a routerLink="/my-bookings" routerLinkActive="active">My Bookings</a>
            <a *ngIf="auth.isAdmin()" routerLink="/admin" routerLinkActive="active" class="admin-link">
              <svg [lucideIcon]="DashboardIcon" size="18"></svg>
              Admin
            </a>
          </ng-container>
        </div>

        <div class="nav-actions">
          <ng-container *ngIf="auth.isAuthenticated(); else authLinks">
            <div class="user-info">
              <span class="credit-badge" title="Credit Balance">
                {{ auth.currentUser()?.creditBalance | currency }}
              </span>
              <div class="user-profile">
                <svg [lucideIcon]="UserIcon" size="20"></svg>
                <span class="user-name">{{ auth.currentUser()?.name }}</span>
              </div>
              <button (click)="auth.logout()" class="logout-btn" title="Logout">
                <svg [lucideIcon]="LogoutIcon" size="20"></svg>
              </button>
            </div>
          </ng-container>
          <ng-template #authLinks>
            <a routerLink="/login" class="btn-outline">Login</a>
            <a routerLink="/register" class="btn-primary">Register</a>
          </ng-template>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .nav-container {
      background: rgba(15, 23, 42, 0.8);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--glass-border);
      position: sticky;
      top: 0;
      z-index: 100;
      height: 70px;
    }
    .nav-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 100%;
    }
    .logo {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 1.5rem;
      font-weight: 800;
      letter-spacing: -0.025em;
    }
    .logo-icon {
      color: var(--primary);
    }
    .text-gold {
      color: var(--primary);
    }
    .nav-links {
      display: flex;
      gap: 2rem;
    }
    .nav-links a {
      font-weight: 500;
      color: var(--text-muted);
      transition: color 0.2s;
    }
    .nav-links a:hover, .nav-links a.active {
      color: var(--text-main);
    }
    .nav-links a.active {
      color: var(--primary);
    }
    .nav-actions {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .user-info {
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }
    .user-profile {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--text-main);
    }
    .credit-badge {
      background: rgba(251, 191, 36, 0.1);
      color: var(--primary);
      padding: 0.25rem 0.75rem;
      border-radius: 9999px;
      font-size: 0.875rem;
      font-weight: 600;
      border: 1px solid rgba(251, 191, 36, 0.2);
    }
    .logout-btn {
      color: var(--text-muted);
      transition: color 0.2s;
    }
    .logout-btn:hover {
      color: #ef4444;
    }
    .admin-link {
      display: flex;
      align-items: center;
      gap: 0.35rem;
    }
  `]
})
export class Navbar {
  auth = inject(AuthService);
  
  readonly FilmIcon = LucideFilm;
  readonly UserIcon = LucideUser;
  readonly LogoutIcon = LucideLogOut;
  readonly DashboardIcon = LucideLayoutDashboard;
  readonly TicketIcon = LucideTicket;
}
