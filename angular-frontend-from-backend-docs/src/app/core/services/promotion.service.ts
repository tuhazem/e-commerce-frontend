import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { PromotionValidationResponse } from '../models/api';

@Injectable({ providedIn: 'root' })
export class PromotionService {
  private readonly http = inject(HttpClient);

  validate(code: string): Observable<PromotionValidationResponse> {
    return this.http.post<PromotionValidationResponse>(`${environment.apiUrl}/api/v1/promotions/validate`, { code });
  }
}
