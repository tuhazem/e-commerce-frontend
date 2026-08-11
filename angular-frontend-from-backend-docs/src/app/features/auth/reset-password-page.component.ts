import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgIf } from '@angular/common';

import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../shared/components/toast.service';

@Component({
  selector: 'app-reset-password-page',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './reset-password-page.component.html',
  styleUrl: './reset-password-page.component.scss'
})
export class ResetPasswordPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  readonly form: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    token: ['', [Validators.required]],
    newPassword: ['', [Validators.required, Validators.minLength(8)]]
  });

  isSubmitting = false;

  constructor() {
    this.route.queryParamMap.subscribe((params) => {
      const token = params.get('token') ?? '';
      if (token) {
        this.form.patchValue({ token });
      }
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.auth.resetPassword(this.form.value).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.toast.success('Password updated', 'You can now sign in with your new password.');
        this.router.navigate(['/auth/login']);
      },
      error: () => {
        this.isSubmitting = false;
        this.toast.error('Unable to reset password', 'Please try again later.');
      }
    });
  }
}
