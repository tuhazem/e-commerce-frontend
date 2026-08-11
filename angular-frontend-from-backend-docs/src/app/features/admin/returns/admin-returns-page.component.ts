import { Component, inject, signal } from '@angular/core';
import { NgForOf, NgIf } from '@angular/common';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-admin-returns-page',
  standalone: true,
  imports: [NgForOf, NgIf],
  templateUrl: './admin-returns-page.component.html',
  styleUrl: './admin-returns-page.component.scss'
})
export class AdminReturnsPageComponent {
  private readonly http = inject(HttpClient);
  readonly returns = signal<Record<string, unknown>[]>([]);
  readonly loading = signal(true);

  ngOnInit(): void {
    this.http.get<Record<string, unknown>[]>(`${environment.apiUrl}/api/v1/admin/returns`).subscribe({
      next: (returns) => {
        this.returns.set(returns);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }
}
