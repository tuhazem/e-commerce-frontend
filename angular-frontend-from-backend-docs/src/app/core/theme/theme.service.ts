import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of, tap } from 'rxjs';

import { environment } from '../../../environments/environment';
import { AdminSettings, Money } from '../models/api';

export interface ThemeConfig {
  branding: {
    primaryColor: string;
    secondaryColor: string;
    fontFamily: string;
    logoUrl: string;
  };
  locale: {
    language: string;
    currency: string;
    direction: 'ltr' | 'rtl';
  };
  featureFlags: {
    reviews: boolean;
    wishlist: boolean;
    analytics: boolean;
    promotions: boolean;
    maintenanceMode: boolean;
  };
  checkout: {
    guestCheckoutEnabled: boolean;
    maxItems: number;
    orderPrefix: string;
  };
  shipping: {
    baseRate: number;
    freeThreshold: number;
  };
}

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly http = inject(HttpClient);

  private readonly themeSignal = signal<ThemeConfig>(this.defaultTheme());
  private readonly currencySignal = signal<Money>({ amount: 0, currency: 'USD' });

  readonly theme = this.themeSignal.asReadonly();
  readonly currency = this.currencySignal.asReadonly();

  loadTheme(): Observable<ThemeConfig> {
    return this.http.get<AdminSettings>(`${environment.apiUrl}/api/v1/admin/settings`).pipe(
      map((settings) => this.normalizeSettings(settings)),
      catchError(() => of(this.defaultTheme())),
      tap((config) => {
        this.themeSignal.set(config);
        this.applyTheme(config);
      })
    );
  }

  applyTheme(config: ThemeConfig): void {
    const root = document.documentElement;
    root.style.setProperty('--bs-primary', config.branding.primaryColor);
    root.style.setProperty('--bs-secondary', config.branding.secondaryColor);
    root.style.setProperty('--bs-font-sans-serif', config.branding.fontFamily);
    root.style.setProperty('direction', config.locale.direction);
    document.body.setAttribute('data-bs-theme', config.locale.direction === 'rtl' ? 'light' : 'light');
    document.documentElement.lang = config.locale.language;
  }

  private normalizeSettings(settings: AdminSettings): ThemeConfig {
    const fallback = this.defaultTheme();
    return {
      branding: {
        primaryColor: settings.branding?.primaryColor ?? fallback.branding.primaryColor,
        secondaryColor: settings.branding?.secondaryColor ?? fallback.branding.secondaryColor,
        fontFamily: settings.branding?.fontFamily ?? fallback.branding.fontFamily,
        logoUrl: settings.branding?.logoUrl ?? fallback.branding.logoUrl
      },
      locale: {
        language: settings.locale?.language ?? fallback.locale.language,
        currency: settings.locale?.currency ?? fallback.locale.currency,
        direction: (settings.locale?.direction as ThemeConfig['locale']['direction']) ?? fallback.locale.direction
      },
      featureFlags: {
        reviews: settings.featureFlags?.reviews ?? fallback.featureFlags.reviews,
        wishlist: settings.featureFlags?.wishlist ?? fallback.featureFlags.wishlist,
        analytics: settings.featureFlags?.analytics ?? fallback.featureFlags.analytics,
        promotions: settings.featureFlags?.promotions ?? fallback.featureFlags.promotions,
        maintenanceMode: settings.featureFlags?.maintenanceMode ?? fallback.featureFlags.maintenanceMode
      },
      checkout: {
        guestCheckoutEnabled: settings.checkout?.guestCheckoutEnabled ?? fallback.checkout.guestCheckoutEnabled,
        maxItems: settings.checkout?.maxItems ?? fallback.checkout.maxItems,
        orderPrefix: settings.checkout?.orderPrefix ?? fallback.checkout.orderPrefix
      },
      shipping: {
        baseRate: settings.shipping?.baseRate ?? fallback.shipping.baseRate,
        freeThreshold: settings.shipping?.freeThreshold ?? fallback.shipping.freeThreshold
      }
    };
  }

  private defaultTheme(): ThemeConfig {
    return {
      branding: {
        primaryColor: '#2563EB',
        secondaryColor: '#1E40AF',
        fontFamily: 'Inter, sans-serif',
        logoUrl: 'https://placehold.co/120x40/2563EB/ffffff?text=ACME'
      },
      locale: {
        language: 'en',
        currency: 'USD',
        direction: 'ltr'
      },
      featureFlags: {
        reviews: true,
        wishlist: false,
        analytics: true,
        promotions: true,
        maintenanceMode: false
      },
      checkout: {
        guestCheckoutEnabled: true,
        maxItems: 50,
        orderPrefix: 'ACM'
      },
      shipping: {
        baseRate: 5.99,
        freeThreshold: 50
      }
    };
  }
}
