import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { CheckoutResponse } from '../models/api';

@Injectable({ providedIn: 'root' })
export class PaymentService {
  private readonly http = inject(HttpClient);

  getPayment(id: string): Observable<CheckoutResponse> {
    return this.http.get<CheckoutResponse>(`${environment.apiUrl}/api/v1/payments/${id}`);
  }

  getPaymentByOrder(orderId: string): Observable<CheckoutResponse> {
    return this.http.get<CheckoutResponse>(`${environment.apiUrl}/api/v1/payments/order/${orderId}`);
  }

  process(payload: Record<string, unknown>): Observable<CheckoutResponse> {
    return this.http.post<CheckoutResponse>(`${environment.apiUrl}/api/v1/payments/process`, payload);
  }
}
