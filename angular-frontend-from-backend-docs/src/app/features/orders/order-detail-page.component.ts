import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NgForOf, NgIf } from '@angular/common';

import { OrderService } from '../../core/services/order.service';
import { ToastService } from '../../shared/components/toast.service';
import { MoneyPipe } from '../../shared/pipes/money.pipe';
import { OrderDetail } from '../../core/models/api';

@Component({
  selector: 'app-order-detail-page',
  standalone: true,
  imports: [NgIf, NgForOf, RouterLink, MoneyPipe],
  templateUrl: './order-detail-page.component.html',
  styleUrl: './order-detail-page.component.scss'
})
export class OrderDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly orderService = inject(OrderService);
  private readonly toast = inject(ToastService);

  readonly order = signal<OrderDetail | null>(null);
  readonly loading = signal(true);

  constructor() {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.orderService.getById(id).subscribe({
          next: (order) => {
            this.order.set(order);
            this.loading.set(false);
          },
          error: () => {
            this.loading.set(false);
            this.toast.error('Order unavailable', 'We could not load the selected order.');
          }
        });
      }
    });
  }
}
