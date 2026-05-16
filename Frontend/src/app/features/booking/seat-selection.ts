import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { SeatService } from '../../core/services/seat.service';
import { BookingService } from '../../core/services/booking.service';
import { SeatLayout, Seat } from '../../core/models/models';
import { LucideDynamicIcon, LucideArmchair, LucideInfo, LucideCheckCircle } from '@lucide/angular';

@Component({
  selector: 'app-seat-selection',
  standalone: true,
  imports: [CommonModule, LucideDynamicIcon],
  template: `
    <div class="container booking-page" *ngIf="layout">
      <div class="booking-header">
        <div class="show-info">
          <h1>{{ layout.movieTitle }}</h1>
          <p>{{ layout.hallName }} • {{ layout.showDate | date:'MMM d' }} at {{ layout.startTime.slice(0, 5) }}</p>
        </div>
        <div class="legend">
          <div class="legend-item"><div class="seat-sample available"></div> Available</div>
          <div class="legend-item"><div class="seat-sample selected"></div> Selected</div>
          <div class="legend-item"><div class="seat-sample sold"></div> Sold</div>
        </div>
      </div>

      <div class="screen-container">
        <div class="screen"></div>
        <p>SCREEN</p>
      </div>

      <div class="seats-grid">
        <div *ngFor="let seat of layout.seats" 
             class="seat" 
             [class.sold]="!seat.isAvailable"
             [class.selected]="isSelected(seat.id)"
             (click)="toggleSeat(seat)">
          <svg [lucideIcon]="SeatIcon" size="24"></svg>
          <span class="seat-label">{{ seat.seatNumber }}</span>
        </div>
      </div>

      <div class="booking-summary glass-card animate-fade-in" *ngIf="selectedSeats().length > 0">
        <div class="summary-details">
          <div class="summary-item">
            <span class="label">Seats:</span>
            <span class="value">{{ getSelectedLabels() }}</span>
          </div>
          <div class="summary-item">
            <span class="label">Total Price:</span>
            <span class="value total">{{ getTotalPrice() | currency }}</span>
          </div>
        </div>
        <button (click)="confirmBooking()" class="btn-primary confirm-btn" [disabled]="loading">
          {{ loading ? 'Processing...' : 'Confirm Booking' }}
        </button>
      </div>
    </div>
  `,
  styles: [`
    .booking-page {
      padding: 4rem 1.5rem;
    }
    .booking-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      margin-bottom: 4rem;
    }
    .show-info h1 {
      font-size: 2.5rem;
      margin-bottom: 0.5rem;
    }
    .show-info p {
      color: var(--text-muted);
      font-size: 1.1rem;
    }
    .legend {
      display: flex;
      gap: 2rem;
    }
    .legend-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.875rem;
      color: var(--text-muted);
    }
    .seat-sample {
      width: 20px;
      height: 20px;
      border-radius: 4px;
    }
    .seat-sample.available { background: rgba(255, 255, 255, 0.1); border: 1px solid var(--border); }
    .seat-sample.selected { background: var(--primary); }
    .seat-sample.sold { background: #334155; opacity: 0.5; }

    .screen-container {
      margin-bottom: 5rem;
      text-align: center;
    }
    .screen {
      height: 8px;
      background: linear-gradient(to bottom, var(--primary), transparent);
      border-radius: 50%;
      margin-bottom: 1rem;
      box-shadow: 0 10px 30px rgba(251, 191, 36, 0.3);
    }
    .screen-container p {
      color: var(--text-muted);
      letter-spacing: 0.5rem;
      font-size: 0.75rem;
    }

    .seats-grid {
      display: grid;
      grid-template-columns: repeat(10, 1fr);
      gap: 1rem;
      max-width: 800px;
      margin: 0 auto 10rem;
    }
    .seat {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      cursor: pointer;
      color: rgba(255, 255, 255, 0.2);
      transition: all 0.2s;
    }
    .seat:hover:not(.sold) {
      color: var(--primary);
      transform: scale(1.1);
    }
    .seat.selected {
      color: var(--primary);
    }
    .seat.sold {
      color: #1e293b;
      cursor: not-allowed;
    }
    .seat-label {
      font-size: 0.625rem;
      margin-top: 0.25rem;
    }

    .booking-summary {
      position: fixed;
      bottom: 2rem;
      left: 50%;
      transform: translateX(-50%);
      width: 100%;
      max-width: 600px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.5rem 2.5rem;
      z-index: 50;
    }
    .summary-item {
      display: flex;
      flex-direction: column;
    }
    .summary-item .label {
      font-size: 0.75rem;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .summary-item .value {
      font-size: 1.25rem;
      font-weight: 700;
    }
    .summary-item .value.total {
      color: var(--primary);
    }
    .confirm-btn {
      padding: 1rem 2.5rem;
    }
    .confirm-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `]
})
export class SeatSelection implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private seatService = inject(SeatService);
  private bookingService = inject(BookingService);

  layout?: SeatLayout;
  selectedSeats = signal<Seat[]>([]);
  loading = false;

  readonly SeatIcon = LucideArmchair;

  ngOnInit() {
    this.route.params.subscribe(params => {
      const showId = +params['showId'];
      this.seatService.getLayout(showId).subscribe(l => this.layout = l);
    });
  }

  toggleSeat(seat: Seat) {
    if (!seat.isAvailable) return;
    
    const current = this.selectedSeats();
    if (current.find(s => s.id === seat.id)) {
      this.selectedSeats.set(current.filter(s => s.id !== seat.id));
    } else {
      this.selectedSeats.set([...current, seat]);
    }
  }

  isSelected(id: number) {
    return this.selectedSeats().some(s => s.id === id);
  }

  getSelectedLabels() {
    return this.selectedSeats().map(s => s.seatNumber).join(', ');
  }

  getTotalPrice() {
    return this.selectedSeats().reduce((sum, s) => sum + s.price, 0);
  }

  confirmBooking() {
    if (!this.layout) return;
    this.loading = true;
    
    this.bookingService.book({
      showtimeId: this.layout.showtimeId,
      seatIds: this.selectedSeats().map(s => s.id)
    }).subscribe({
      next: () => {
        this.router.navigate(['/my-bookings']);
      },
      error: (err) => {
        alert(err.error?.message || 'Booking failed. Please try again.');
        this.loading = false;
      }
    });
  }
}
