import { Component, inject, signal } from '@angular/core';
import { NgForOf, NgIf } from '@angular/common';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-admin-orders-page',
  standalone: true,
  imports: [NgForOf, NgIf],
  templateUrl: './admin-orders-page.component.html',
  styleUrl: './admin-orders-page.component.scss'
})
export class AdminOrdersPageComponent {
  private readonly http = inject(HttpClient);
  readonly orders = signal<Record<string, unknown>[]>([]);
  readonly loading = signal(true);

  ngOnInit(): void {
    this.http.get<Record<string, unknown>[]>(`${environment.apiUrl}/api/v1/admin/orders`).subscribe({
      next: (orders) => {
        this.orders.set(orders);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }
}
