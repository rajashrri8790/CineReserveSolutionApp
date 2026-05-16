import { Routes } from '@angular/router';
import { authGuard, adminGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { 
    path: '', 
    loadComponent: () => import('./features/home/home').then(m => m.Home) 
  },
  { 
    path: 'movie/:id', 
    loadComponent: () => import('./features/movies/movie-detail').then(m => m.MovieDetail) 
  },
  { 
    path: 'booking/:showId', 
    loadComponent: () => import('./features/booking/seat-selection').then(m => m.SeatSelection),
    canActivate: [authGuard]
  },
  { 
    path: 'login', 
    loadComponent: () => import('./features/auth/login').then(m => m.Login) 
  },
  { 
    path: 'register', 
    loadComponent: () => import('./features/auth/register').then(m => m.Register) 
  },
  { 
    path: 'my-bookings', 
    loadComponent: () => import('./features/user/my-bookings').then(m => m.MyBookings),
    canActivate: [authGuard]
  },
  { 
    path: 'admin', 
    loadComponent: () => import('./features/admin/admin-dashboard').then(m => m.AdminDashboard),
    canActivate: [adminGuard]
  },
  { path: '**', redirectTo: '' }
];
