import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { AuthService } from '../../core/services/auth.service';
import { ThemeService } from '../../core/theme/theme.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.scss'
})
export class AdminLayoutComponent {
  private readonly auth = inject(AuthService);
  private readonly themeService = inject(ThemeService);
  private readonly router = inject(Router);

  readonly user = this.auth.user;
  readonly theme = this.themeService.theme;
  readonly isAuthenticated = this.auth.isAuthenticated;
  readonly isAdmin = computed(() => this.auth.isAdmin());

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
