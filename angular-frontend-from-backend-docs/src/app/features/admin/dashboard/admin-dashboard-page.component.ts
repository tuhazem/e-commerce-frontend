import { Component, computed, inject, signal } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../../../environments/environment';
import { HealthService } from '../../../core/services/health.service';

@Component({
  selector: 'app-admin-dashboard-page',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './admin-dashboard-page.component.html',
  styleUrl: './admin-dashboard-page.component.scss'
})
export class AdminDashboardPageComponent {
  private readonly http = inject(HttpClient);
  private readonly health = inject(HealthService);

  readonly summary = signal<Record<string, unknown> | null>(null);
  readonly healthStatus = signal<string>('unknown');
  readonly loading = signal(true);
  readonly summaryEntries = computed(() => {
    const current = this.summary();
    return current ? Object.entries(current) : [];
  });

  ngOnInit(): void {
    this.http.get<Record<string, unknown>>(`${environment.apiUrl}/api/v1/admin/analytics/summary`).subscribe({
      next: (summary) => {
        this.summary.set(summary);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });

    this.health.ready().subscribe({
      next: (status) => this.healthStatus.set(status.status),
      error: () => this.healthStatus.set('unavailable')
    });
  }
}
