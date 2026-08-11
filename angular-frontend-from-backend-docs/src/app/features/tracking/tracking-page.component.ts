import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgIf } from '@angular/common';

import { ShipmentTracking } from '../../core/models/api';
import { ShipmentService } from '../../core/services/shipment.service';
import { ToastService } from '../../shared/components/toast.service';

@Component({
  selector: 'app-tracking-page',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './tracking-page.component.html',
  styleUrl: './tracking-page.component.scss'
})
export class TrackingPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly shipmentService = inject(ShipmentService);
  private readonly toast = inject(ToastService);

  readonly form: FormGroup = this.fb.group({
    trackingNumber: ['', [Validators.required]]
  });
  readonly tracking = signal<ShipmentTracking | null>(null);
  readonly loading = signal(false);

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.shipmentService.track(this.form.value.trackingNumber).subscribe({
      next: (tracking) => {
        this.tracking.set(tracking);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.toast.error('Tracking unavailable', 'We could not locate that shipment.');
      }
    });
  }
}
