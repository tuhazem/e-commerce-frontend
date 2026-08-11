import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Address } from '../models/api';

@Injectable({ providedIn: 'root' })
export class CustomerService {
  private readonly http = inject(HttpClient);

  getProfile(): Observable<Record<string, unknown>> {
    return this.http.get<Record<string, unknown>>(`${environment.apiUrl}/api/v1/customer/profile`);
  }

  updateAddresses(address: Address): Observable<Record<string, unknown>> {
    return this.http.put<Record<string, unknown>>(`${environment.apiUrl}/api/v1/customer/addresses`, address);
  }

  updateConsent(payload: Record<string, unknown>): Observable<Record<string, unknown>> {
    return this.http.put<Record<string, unknown>>(`${environment.apiUrl}/api/v1/customer/consent`, payload);
  }

  convertGuest(): Observable<Record<string, unknown>> {
    return this.http.post<Record<string, unknown>>(`${environment.apiUrl}/api/v1/customer/convert-guest`, {});
  }
}
