import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { provideLucideIcons } from '@lucide/angular';
import { 
  LucideFilm, LucideUser, LucideLogOut, LucideLayoutDashboard, LucideTicket, LucidePlay, LucideClock, 
  LucideGlobe, LucideCalendar, LucideMapPin, LucideArmchair, LucideInfo, LucideCheckCircle, 
  LucideMail, LucideLock, LucideLogIn, LucideUserPlus, LucideTrendingUp, LucideDollarSign,
  LucidePlus, LucideTrash2, LucideEdit
} from '@lucide/angular';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideLucideIcons( 
      LucideFilm, LucideUser, LucideLogOut, LucideLayoutDashboard, LucideTicket, LucidePlay, LucideClock, 
      LucideGlobe, LucideCalendar, LucideMapPin, LucideArmchair, LucideInfo, LucideCheckCircle, 
      LucideMail, LucideLock, LucideLogIn, LucideUserPlus, LucideTrendingUp, LucideDollarSign,
      LucidePlus, LucideTrash2, LucideEdit
    )
  ],
};
