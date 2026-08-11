import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgForOf, NgIf } from '@angular/common';

import { CartService } from '../../core/services/cart.service';
import { ToastService } from '../../shared/components/toast.service';
import { MoneyPipe } from '../../shared/pipes/money.pipe';

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [NgForOf, NgIf, RouterLink, MoneyPipe],
  templateUrl: './cart-page.component.html',
  styleUrl: './cart-page.component.scss'
})
export class CartPageComponent {
  private readonly cartService = inject(CartService);
  private readonly toast = inject(ToastService);

  readonly cart = this.cartService.cart;
  readonly itemCount = this.cartService.itemCount;
  readonly loading = signal(false);

  ngOnInit(): void {
    this.loading.set(true);
    this.cartService.getCart().subscribe({
      next: () => this.loading.set(false),
      error: () => {
        this.loading.set(false);
        this.toast.error('Cart unavailable', 'We could not load your cart right now.');
      }
    });
  }

  updateQuantity(variantId: string, quantity: number): void {
    this.cartService.updateItem(variantId, quantity).subscribe({
      next: () => this.toast.info('Cart updated', 'Your cart quantities were updated.'),
      error: () => this.toast.error('Update failed', 'Unable to update the selected item.')
    });
  }

  removeItem(variantId: string): void {
    this.cartService.removeItem(variantId).subscribe({
      next: () => this.toast.success('Removed', 'The selected item was removed from your cart.'),
      error: () => this.toast.error('Removal failed', 'Unable to remove the selected item.')
    });
  }
}
