import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { LucideDynamicIcon, LucideMail, LucideLock, LucideUser, LucideUserPlus } from '@lucide/angular';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, LucideDynamicIcon],
  template: `
    <div class="auth-page">
      <div class="auth-card glass-card animate-fade-in">
        <div class="auth-header">
          <div class="icon-circle">
            <svg [lucideIcon]="RegisterIcon" size="32"></svg>
          </div>
          <h1>Join CineReserve</h1>
          <p>Create an account to start your journey.</p>
        </div>

        <form (ngSubmit)="onRegister()" #regForm="ngForm">
          <div class="form-group">
            <label>Full Name</label>
            <div class="input-wrapper">
              <svg [lucideIcon]="UserIcon" size="18"></svg>
              <input type="text" name="name" [(ngModel)]="dto.name" required placeholder="John Doe">
            </div>
          </div>

          <div class="form-group">
            <label>Email Address</label>
            <div class="input-wrapper">
              <svg [lucideIcon]="MailIcon" size="18"></svg>
              <input type="email" name="email" [(ngModel)]="dto.email" required placeholder="name@example.com">
            </div>
          </div>

          <div class="form-group">
            <label>Password</label>
            <div class="input-wrapper">
              <svg [lucideIcon]="LockIcon" size="18"></svg>
              <input type="password" name="password" [(ngModel)]="dto.password" required minlength="6" placeholder="••••••••">
            </div>
          </div>

          <button type="submit" class="btn-primary auth-btn" [disabled]="regForm.invalid || loading">
            {{ loading ? 'Creating account...' : 'Create Account' }}
          </button>
        </form>

        <div class="auth-footer">
          <p>Already have an account? <a routerLink="/login">Sign in</a></p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Reusing styles from login.ts */
    .auth-page {
      min-height: calc(100vh - 70px);
      display: flex;
      align-items: center;
      justify-content: center;
      background: radial-gradient(circle at top right, rgba(251, 191, 36, 0.05), transparent);
    }
    .auth-card {
      width: 100%;
      max-width: 450px;
      padding: 3rem;
    }
    .auth-header {
      text-align: center;
      margin-bottom: 3rem;
    }
    .icon-circle {
      width: 64px;
      height: 64px;
      background: rgba(251, 191, 36, 0.1);
      color: var(--primary);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 1.5rem;
    }
    .auth-header h1 {
      font-size: 2rem;
      margin-bottom: 0.5rem;
    }
    .auth-header p {
      color: var(--text-muted);
    }
    .form-group {
      margin-bottom: 1.5rem;
    }
    .form-group label {
      display: block;
      font-size: 0.875rem;
      font-weight: 500;
      margin-bottom: 0.5rem;
      color: var(--text-muted);
    }
    .input-wrapper {
      position: relative;
      display: flex;
      align-items: center;
    }
    .input-wrapper lucide-icon {
      position: absolute;
      left: 1rem;
      color: var(--text-muted);
    }
    .input-wrapper input {
      width: 100%;
      background: rgba(2, 6, 23, 0.5);
      border: 1px solid var(--border);
      border-radius: 0.75rem;
      padding: 0.75rem 1rem 0.75rem 3rem;
      color: var(--text-main);
      font-size: 1rem;
      transition: all 0.2s;
    }
    .input-wrapper input:focus {
      outline: none;
      border-color: var(--primary);
      box-shadow: 0 0 0 2px rgba(251, 191, 36, 0.1);
    }
    .auth-btn {
      width: 100%;
      margin-top: 1rem;
      padding: 1rem;
    }
    .auth-footer {
      text-align: center;
      margin-top: 2rem;
      font-size: 0.875rem;
      color: var(--text-muted);
    }
    .auth-footer a {
      color: var(--primary);
      font-weight: 600;
    }
  `]
})
export class Register {
  private auth = inject(AuthService);
  private router = inject(Router);

  dto = { name: '', email: '', password: '' };
  loading = false;

  readonly UserIcon = LucideUser;
  readonly MailIcon = LucideMail;
  readonly LockIcon = LucideLock;
  readonly RegisterIcon = LucideUserPlus;

  onRegister() {
    this.loading = true;
    this.auth.register(this.dto).subscribe({
      next: () => this.router.navigate(['/']),
      error: (err) => {
        alert(err.error?.message || 'Registration failed');
        this.loading = false;
      }
    });
  }
}
