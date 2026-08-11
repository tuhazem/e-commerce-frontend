import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgIf } from '@angular/common';

import { AdminSettingsService } from '../../../core/services/admin-settings.service';
import { ThemeService } from '../../../core/theme/theme.service';
import { ToastService } from '../../../shared/components/toast.service';

@Component({
  selector: 'app-admin-settings-page',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './admin-settings-page.component.html',
  styleUrl: './admin-settings-page.component.scss'
})
export class AdminSettingsPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly adminSettings = inject(AdminSettingsService);
  private readonly themeService = inject(ThemeService);
  private readonly toast = inject(ToastService);

  readonly form: FormGroup = this.fb.group({
    primaryColor: ['', [Validators.required]],
    secondaryColor: ['', [Validators.required]],
    fontFamily: ['', [Validators.required]],
    language: ['en', [Validators.required]],
    currency: ['USD', [Validators.required]],
    direction: ['ltr', [Validators.required]],
    maintenanceMode: [false]
  });
  readonly loading = signal(false);

  ngOnInit(): void {
    this.adminSettings.getSettings().subscribe({
      next: (settings) => {
        this.form.patchValue({
          primaryColor: settings.branding?.primaryColor ?? '',
          secondaryColor: settings.branding?.secondaryColor ?? '',
          fontFamily: settings.branding?.fontFamily ?? '',
          language: settings.locale?.language ?? 'en',
          currency: settings.locale?.currency ?? 'USD',
          direction: settings.locale?.direction ?? 'ltr',
          maintenanceMode: settings.featureFlags?.maintenanceMode ?? false
        });
      }
    });
  }

  save(): void {
    this.loading.set(true);
    const payload = {
      branding: {
        primaryColor: this.form.value.primaryColor,
        secondaryColor: this.form.value.secondaryColor,
        fontFamily: this.form.value.fontFamily
      },
      locale: {
        language: this.form.value.language,
        currency: this.form.value.currency,
        direction: this.form.value.direction
      },
      featureFlags: {
        maintenanceMode: this.form.value.maintenanceMode
      }
    };

    this.adminSettings.patchBranding(payload.branding).subscribe({
      next: () => this.adminSettings.patchConfig(payload).subscribe({
        next: () => {
          this.loading.set(false);
          this.toast.success('Settings updated', 'The theme was refreshed live.');
          this.themeService.loadTheme().subscribe();
        },
        error: () => this.loading.set(false)
      }),
      error: () => this.loading.set(false)
    });
  }
}
