import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';

import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';
import { ToastService } from '../../shared/components/toast.service';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, NgIf],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss'
})
export class LoginPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly cart = inject(CartService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  readonly form: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });

  isSubmitting = false;

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.auth.login(this.form.value).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.cart.mergeCart(localStorage.getItem('cartId') ?? '').subscribe({
          next: () => this.toast.success('Signed in', 'Your guest cart was merged into your account.'),
          error: () => this.toast.info('Signed in', 'Your account is ready. Cart merge is pending backend support.')
        });
        this.router.navigate(['/']);
      },
      error: () => {
        this.isSubmitting = false;
        this.toast.error('Unable to sign in', 'Please verify your email and password.');
      }
    });
  }
}
