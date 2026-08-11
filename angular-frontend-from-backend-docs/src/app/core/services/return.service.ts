import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { ReturnItem, ReturnRequest } from '../models/api';

@Injectable({ providedIn: 'root' })
export class ReturnService {
  private readonly http = inject(HttpClient);

  submit(request: ReturnRequest): Observable<ReturnItem> {
    return this.http.post<ReturnItem>(`${environment.apiUrl}/api/v1/returns`, request);
  }

  getById(id: string): Observable<ReturnItem> {
    return this.http.get<ReturnItem>(`${environment.apiUrl}/api/v1/returns/${id}`);
  }
}
