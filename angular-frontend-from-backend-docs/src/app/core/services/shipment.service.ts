import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Address, ShipmentRatesResponse, ShipmentTracking } from '../models/api';

@Injectable({ providedIn: 'root' })
export class ShipmentService {
  private readonly http = inject(HttpClient);

  getRates(address: Address, shippingServiceCode: string): Observable<ShipmentRatesResponse> {
    return this.http.post<ShipmentRatesResponse>(`${environment.apiUrl}/api/v1/shipments/rates`, {
      address,
      shippingServiceCode
    });
  }

  track(trackingNumber: string): Observable<ShipmentTracking> {
    return this.http.get<ShipmentTracking>(`${environment.apiUrl}/api/v1/shipments/track/${trackingNumber}`);
  }
}
