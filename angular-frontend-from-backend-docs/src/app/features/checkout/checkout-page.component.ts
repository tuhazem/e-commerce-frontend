import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NgForOf, NgIf } from '@angular/common';

import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';
import { ShipmentService } from '../../core/services/shipment.service';
import { ThemeService } from '../../core/theme/theme.service';
import { ToastService } from '../../shared/components/toast.service';
import { MoneyPipe } from '../../shared/pipes/money.pipe';
import { ShipmentRate } from '../../core/models/api';

@Component({
  selector: 'app-checkout-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, NgForOf, NgIf, MoneyPipe],
  templateUrl: './checkout-page.component.html',
  styleUrl: './checkout-page.component.scss'
})
export class CheckoutPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly cartService = inject(CartService);
  private readonly orderService = inject(OrderService);
  private readonly shipmentService = inject(ShipmentService);
  private readonly theme = inject(ThemeService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  readonly cart = this.cartService.cart;
  readonly themeConfig = this.theme.theme;
  readonly rates = signal<ShipmentRate[]>([]);
  readonly selectedRate = signal<ShipmentRate | null>(null);
  readonly isSubmitting = signal(false);
  readonly loadingRates = signal(false);

  readonly form: FormGroup = this.fb.group({
    street: ['', [Validators.required]],
    city: ['', [Validators.required]],
    state: ['', [Validators.required]],
    zipCode: ['', [Validators.required]],
    countryCode: ['US', [Validators.required]],
    shippingServiceCode: ['standard', [Validators.required]],
    paymentProvider: ['stripe', [Validators.required]]
  });

  ngOnInit(): void {
    this.cartService.getCart().subscribe();
  }

  fetchRates(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loadingRates.set(true);
    this.shipmentService.getRates(this.form.value, this.form.value.shippingServiceCode).subscribe({
      next: (response) => {
        this.rates.set(response.rates ?? []);
        this.selectedRate.set(response.rates?.[0] ?? null);
        this.loadingRates.set(false);
      },
      error: () => {
        this.loadingRates.set(false);
        this.toast.error('Shipping rates unavailable', 'Please try again later.');
      }
    });
  }

  submit(): void {
    if (!this.cart()) {
      return;
    }

    this.isSubmitting.set(true);
    const request = {
      cartId: this.cart()!.id,
      shippingAddress: {
        street: this.form.value.street,
        city: this.form.value.city,
        state: this.form.value.state,
        zipCode: this.form.value.zipCode,
        countryCode: this.form.value.countryCode
      },
      shippingServiceCode: this.form.value.shippingServiceCode,
      paymentProvider: this.form.value.paymentProvider
    };

    this.orderService.checkout(request).subscribe({
      next: (response) => {
        this.isSubmitting.set(false);
        this.toast.success('Order placed', `Order ${response.orderNumber} was created.`);
        this.router.navigate(['/orders']);
      },
      error: () => {
        this.isSubmitting.set(false);
        this.toast.error('Checkout failed', 'We could not place your order.');
      }
    });
  }
}
