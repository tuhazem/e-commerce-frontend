import { Component, inject, signal } from '@angular/core';
import { NgForOf, NgIf } from '@angular/common';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-admin-promotions-page',
  standalone: true,
  imports: [NgForOf, NgIf],
  templateUrl: './admin-promotions-page.component.html',
  styleUrl: './admin-promotions-page.component.scss'
})
export class AdminPromotionsPageComponent {
  private readonly http = inject(HttpClient);
  readonly promotions = signal<Record<string, unknown>[]>([]);
  readonly loading = signal(true);

  ngOnInit(): void {
    this.http.get<Record<string, unknown>[]>(`${environment.apiUrl}/api/v1/admin/promotions`).subscribe({
      next: (promotions) => {
        this.promotions.set(promotions);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }
}
