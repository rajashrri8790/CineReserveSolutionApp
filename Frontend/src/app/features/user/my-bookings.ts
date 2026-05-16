import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BookingService } from '../../core/services/booking.service';
import { Booking } from '../../core/models/models';
import { LucideDynamicIcon, LucideTicket, LucideCalendar, LucideMapPin, LucideCheckCircle } from '@lucide/angular';

@Component({
  selector: 'app-my-bookings',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideDynamicIcon],
  template: `
    <div class="container my-bookings-page">
      <div class="header">
        <h1>My Bookings</h1>
        <p>Your history of movie experiences.</p>
      </div>

      <div class="bookings-list">
        <div *ngFor="let booking of bookings" class="booking-card glass-card animate-fade-in">
          <div class="booking-main">
            <div class="ticket-icon">
              <svg [lucideIcon]="TicketIcon" size="32"></svg>
            </div>
            <div class="booking-details">
              <h3>{{ booking.movieTitle }}</h3>
              <div class="meta">
                <span><svg [lucideIcon]="CalendarIcon" size="14"></svg> {{ booking.showDate | date:'MMM d, y' }} at {{ booking.startTime.slice(0, 5) }}</span>
                <span><svg [lucideIcon]="MapPinIcon" size="14"></svg> {{ booking.hallName }}</span>
              </div>
              <div class="seats">
                <strong>Seats:</strong> {{ booking.seats.join(', ') }}
              </div>
            </div>
          </div>
          <div class="booking-side">
            <div class="price">{{ booking.totalPrice | currency }}</div>
            <div class="status">
              <svg [lucideIcon]="CheckIcon" size="14"></svg>
              Confirmed
            </div>
            <div class="date">Booked on {{ booking.bookingDate | date:'shortDate' }}</div>
          </div>
        </div>

        <div *ngIf="bookings.length === 0" class="empty-state">
          <svg [lucideIcon]="TicketIcon" size="48"></svg>
          <p>No bookings yet. Time to watch some movies!</p>
          <a routerLink="/" class="btn-primary">Browse Movies</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .my-bookings-page {
      padding: 4rem 1.5rem;
    }
    .header {
      margin-bottom: 3rem;
    }
    .header h1 {
      font-size: 2.5rem;
      margin-bottom: 0.5rem;
    }
    .header p {
      color: var(--text-muted);
    }
    .bookings-list {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      max-width: 800px;
    }
    .booking-card {
      display: flex;
      justify-content: space-between;
      padding: 2rem;
    }
    .booking-main {
      display: flex;
      gap: 2rem;
    }
    .ticket-icon {
      width: 64px;
      height: 64px;
      background: rgba(251, 191, 36, 0.1);
      color: var(--primary);
      border-radius: 1rem;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .booking-details h3 {
      font-size: 1.5rem;
      margin-bottom: 0.5rem;
    }
    .meta {
      display: flex;
      gap: 1.5rem;
      color: var(--text-muted);
      font-size: 0.875rem;
      margin-bottom: 1rem;
    }
    .meta span {
      display: flex;
      align-items: center;
      gap: 0.35rem;
    }
    .seats {
      font-size: 1rem;
      color: var(--text-main);
    }
    .booking-side {
      text-align: right;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }
    .price {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--primary);
      margin-bottom: 0.5rem;
    }
    .status {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 0.35rem;
      color: #10b981;
      font-weight: 600;
      font-size: 0.875rem;
      margin-bottom: 0.5rem;
    }
    .date {
      font-size: 0.75rem;
      color: var(--text-muted);
    }
    .empty-state {
      text-align: center;
      padding: 5rem;
      background: var(--card-bg);
      border-radius: 1rem;
      color: var(--text-muted);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 1rem;
    }
  `]
})
export class MyBookings implements OnInit {
  private bookingService = inject(BookingService);
  bookings: Booking[] = [];

  readonly TicketIcon = LucideTicket;
  readonly CalendarIcon = LucideCalendar;
  readonly MapPinIcon = LucideMapPin;
  readonly CheckIcon = LucideCheckCircle;

  ngOnInit() {
    this.bookingService.getMyBookings().subscribe(res => this.bookings = res);
  }
}
