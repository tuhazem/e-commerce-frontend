import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { ToastService } from '../../shared/components/toast.service';
import { Product } from '../../core/models/api';
import { MoneyPipe } from '../../shared/pipes/money.pipe';

@Component({
  selector: 'app-product-detail-page',
  standalone: true,
  imports: [RouterLink, NgIf, MoneyPipe, FormsModule],
  templateUrl: './product-detail-page.component.html',
  styleUrl: './product-detail-page.component.scss'
})
export class ProductDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  readonly product = signal<Product | null>(null);
  readonly loading = signal(true);
  readonly quantity = signal(1);

  constructor() {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      if (slug) {
        this.productService.getBySlug(slug).subscribe({
          next: (product) => {
            this.product.set(product);
            this.loading.set(false);
          },
          error: () => {
            this.loading.set(false);
            this.toast.error('Product unavailable', 'The requested product could not be loaded.');
          }
        });
      }
    });
  }

  addToCart(): void {
    const product = this.product();
    if (!product) {
      return;
    }

    this.cartService.addItem(product.id, this.quantity()).subscribe({
      next: () => {
        this.toast.success('Added to cart', `${product.name} was added to your cart.`);
        this.router.navigate(['/cart']);
      },
      error: () => {
        this.toast.error('Unable to add item', 'Please try again later.');
      }
    });
  }
}
