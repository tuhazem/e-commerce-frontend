import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NgIf } from '@angular/common';

import { ReturnService } from '../../core/services/return.service';
import { ToastService } from '../../shared/components/toast.service';

@Component({
  selector: 'app-return-page',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './return-page.component.html',
  styleUrl: './return-page.component.scss'
})
export class ReturnPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly returnService = inject(ReturnService);
  private readonly toast = inject(ToastService);

  readonly form: FormGroup = this.fb.group({
    orderId: ['', [Validators.required]],
    reason: ['', [Validators.required]],
    items: [[]]
  });
  readonly loading = signal(false);

  constructor() {
    this.route.paramMap.subscribe((params) => {
      const orderId = params.get('id');
      if (orderId) {
        this.form.patchValue({ orderId });
      }
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.returnService.submit(this.form.value).subscribe({
      next: () => {
        this.loading.set(false);
        this.toast.success('Return submitted', 'Your return request was queued successfully.');
      },
      error: () => {
        this.loading.set(false);
        this.toast.error('Return failed', 'We could not submit your return request.');
      }
    });
  }
}
