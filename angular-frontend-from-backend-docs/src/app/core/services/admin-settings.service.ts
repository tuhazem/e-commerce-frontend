import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { AdminSettings } from '../models/api';

@Injectable({ providedIn: 'root' })
export class AdminSettingsService {
  private readonly http = inject(HttpClient);

  getSettings(): Observable<AdminSettings> {
    return this.http.get<AdminSettings>(`${environment.apiUrl}/api/v1/admin/settings`);
  }

  patchBranding(payload: Record<string, unknown>): Observable<AdminSettings> {
    return this.http.patch<AdminSettings>(`${environment.apiUrl}/api/v1/admin/settings/branding`, payload);
  }

  patchCheckout(payload: Record<string, unknown>): Observable<AdminSettings> {
    return this.http.patch<AdminSettings>(`${environment.apiUrl}/api/v1/admin/settings/checkout`, payload);
  }

  patchShipping(payload: Record<string, unknown>): Observable<AdminSettings> {
    return this.http.patch<AdminSettings>(`${environment.apiUrl}/api/v1/admin/settings/shipping`, payload);
  }

  patchFeatureFlags(payload: Record<string, unknown>): Observable<AdminSettings> {
    return this.http.patch<AdminSettings>(`${environment.apiUrl}/api/v1/admin/settings/feature-flags`, payload);
  }

  toggleMaintenance(payload: Record<string, unknown>): Observable<AdminSettings> {
    return this.http.post<AdminSettings>(`${environment.apiUrl}/api/v1/admin/settings/maintenance`, payload);
  }

  getConfig(): Observable<AdminSettings> {
    return this.http.get<AdminSettings>(`${environment.apiUrl}/api/v1/admin/config`);
  }

  patchConfig(payload: Record<string, unknown>): Observable<AdminSettings> {
    return this.http.patch<AdminSettings>(`${environment.apiUrl}/api/v1/admin/config`, payload);
  }
}
