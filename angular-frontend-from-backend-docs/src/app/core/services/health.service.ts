import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { HealthStatus } from '../models/api';

@Injectable({ providedIn: 'root' })
export class HealthService {
  private readonly http = inject(HttpClient);

  live(): Observable<HealthStatus> {
    return this.http.get<HealthStatus>(`${environment.apiUrl}/health/live`);
  }

  ready(): Observable<HealthStatus> {
    return this.http.get<HealthStatus>(`${environment.apiUrl}/health/ready`);
  }
}
