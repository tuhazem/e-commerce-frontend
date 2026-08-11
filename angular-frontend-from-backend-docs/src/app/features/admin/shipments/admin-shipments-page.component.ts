import { Component, inject, signal } from '@angular/core';
import { NgForOf, NgIf } from '@angular/common';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-admin-shipments-page',
  standalone: true,
  imports: [NgForOf, NgIf],
  templateUrl: './admin-shipments-page.component.html',
  styleUrl: './admin-shipments-page.component.scss'
})
export class AdminShipmentsPageComponent {
  private readonly http = inject(HttpClient);
  readonly shipments = signal<Record<string, unknown>[]>([]);
  readonly loading = signal(true);

  ngOnInit(): void {
    this.http.get<Record<string, unknown>[]>(`${environment.apiUrl}/api/v1/admin/shipments`).subscribe({
      next: (shipments) => {
        this.shipments.set(shipments);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }
}
