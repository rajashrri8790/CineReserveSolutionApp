export interface AuthResponse {
  userId: number;
  name: string;
  email: string;
  role: string;
  creditBalance: number;
  token: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  creditBalance: number;
}

export interface Movie {
  id: number;
  title: string;
  description: string;
  durationMinutes: number;
  language: string;
  posterUrl: string;
  createdAt: string;
}

export interface Showtime {
  id: number;
  movieId: number;
  showDate: string;
  startTime: string;
  hallName: string;
  ticketPrice: number;
  availableSeats: number;
  movieTitle?: string;
}

export interface Seat {
  id: number;
  seatNumber: string;
  row: string;
  isAvailable: boolean;
  price: number;
}

export interface SeatLayout {
  showtimeId: number;
  movieTitle: string;
  showDate: string;
  startTime: string;
  hallName: string;
  seats: Seat[];
}

export interface BookingRequest {
  showtimeId: number;
  seatIds: number[];
}

export interface Booking {
  id: number;
  movieTitle: string;
  showDate: string;
  startTime: string;
  hallName: string;
  seats: string[];
  totalPrice: number;
  bookingDate: string;
}

export interface OccupancyAnalytics {
  showtimeId: number;
  movieTitle: string;
  startTime: string;
  occupancyPercentage: number;
}

export interface RevenueAnalytics {
  movieId: number;
  movieTitle: string;
  totalRevenue: number;
}
