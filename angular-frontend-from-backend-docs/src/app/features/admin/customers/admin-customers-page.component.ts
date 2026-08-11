import { Component, inject, signal } from '@angular/core';
import { NgForOf, NgIf } from '@angular/common';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-admin-customers-page',
  standalone: true,
  imports: [NgForOf, NgIf],
  templateUrl: './admin-customers-page.component.html',
  styleUrl: './admin-customers-page.component.scss'
})
export class AdminCustomersPageComponent {
  private readonly http = inject(HttpClient);
  readonly customers = signal<Record<string, unknown>[]>([]);
  readonly loading = signal(true);

  ngOnInit(): void {
    this.http.get<Record<string, unknown>[]>(`${environment.apiUrl}/api/v1/admin/customers`).subscribe({
      next: (customers) => {
        this.customers.set(customers);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }
}
