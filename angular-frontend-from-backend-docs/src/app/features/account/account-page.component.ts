import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgForOf, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';

import { CustomerService } from '../../core/services/customer.service';
import { OrderService } from '../../core/services/order.service';
import { OrderSummary } from '../../core/models/api';
import { ToastService } from '../../shared/components/toast.service';
import { MoneyPipe } from '../../shared/pipes/money.pipe';

@Component({
  selector: 'app-account-page',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, NgForOf, RouterLink, MoneyPipe],
  templateUrl: './account-page.component.html',
  styleUrl: './account-page.component.scss'
})
export class AccountPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly customerService = inject(CustomerService);
  private readonly orderService = inject(OrderService);
  private readonly toast = inject(ToastService);

  readonly profile = signal<Record<string, unknown> | null>(null);
  readonly orders = signal<OrderSummary[]>([]);
  readonly loading = signal(true);

  readonly addressForm: FormGroup = this.fb.group({
    street: ['', [Validators.required]],
    city: ['', [Validators.required]],
    state: ['', [Validators.required]],
    zipCode: ['', [Validators.required]],
    countryCode: ['US', [Validators.required]]
  });

  readonly consentForm: FormGroup = this.fb.group({
    analyticsConsent: [true]
  });

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    this.loading.set(true);
    this.customerService.getProfile().subscribe({
      next: (profile) => {
        this.profile.set(profile);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.toast.error('Profile unavailable', 'We could not load your profile.');
      }
    });

    this.orderService.myOrders().subscribe({
      next: (orders) => this.orders.set(orders),
      error: () => this.toast.info('Orders unavailable', 'Order history is currently unavailable.')
    });
  }

  saveAddress(): void {
    if (this.addressForm.invalid) {
      this.addressForm.markAllAsTouched();
      return;
    }

    this.customerService.updateAddresses(this.addressForm.value).subscribe({
      next: () => this.toast.success('Address saved', 'Your address has been updated.'),
      error: () => this.toast.error('Address update failed', 'Please try again later.')
    });
  }

  saveConsent(): void {
    this.customerService.updateConsent(this.consentForm.value).subscribe({
      next: () => this.toast.success('Consent updated', 'Your preference has been saved.'),
      error: () => this.toast.error('Consent update failed', 'Please try again later.')
    });
  }
}
