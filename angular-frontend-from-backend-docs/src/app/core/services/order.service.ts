import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { CheckoutRequest, CheckoutResponse, OrderDetail, OrderSummary } from '../models/api';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly http = inject(HttpClient);

  checkout(request: CheckoutRequest): Observable<CheckoutResponse> {
    return this.http.post<CheckoutResponse>(`${environment.apiUrl}/api/v1/orders/checkout`, request);
  }

  myOrders(): Observable<OrderSummary[]> {
    return this.http.get<OrderSummary[]>(`${environment.apiUrl}/api/v1/orders/my-orders`);
  }

  getById(id: string): Observable<OrderDetail> {
    return this.http.get<OrderDetail>(`${environment.apiUrl}/api/v1/orders/${id}`);
  }

  getByNumber(orderNumber: string): Observable<OrderDetail> {
    return this.http.get<OrderDetail>(`${environment.apiUrl}/api/v1/orders/number/${orderNumber}`);
  }

  cancel(id: string): Observable<{ message?: string }> {
    return this.http.post<{ message?: string }>(`${environment.apiUrl}/api/v1/orders/${id}/cancel`, {});
  }

  refundRequest(id: string): Observable<{ message?: string }> {
    return this.http.post<{ message?: string }>(`${environment.apiUrl}/api/v1/orders/${id}/refund-request`, {});
  }
}
