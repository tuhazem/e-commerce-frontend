import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { NgForOf, NgIf } from '@angular/common';
import { debounceTime, distinctUntilChanged, startWith, Subject, takeUntil } from 'rxjs';

import { ProductService } from '../../core/services/product.service';
import { ThemeService } from '../../core/theme/theme.service';
import { MoneyPipe } from '../../shared/pipes/money.pipe';
import { Product, ProductListResponse } from '../../core/models/api';

@Component({
  selector: 'app-catalog-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, NgForOf, NgIf, MoneyPipe],
  templateUrl: './catalog-page.component.html',
  styleUrl: './catalog-page.component.scss'
})
export class CatalogPageComponent {
  private readonly productService = inject(ProductService);
  private readonly theme = inject(ThemeService);
  private readonly searchSubject = new Subject<string>();

  readonly products = signal<Product[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);
  readonly searchControl = new FormControl('');
  readonly themeConfig = this.theme.theme;

  constructor() {
    this.searchSubject.pipe(debounceTime(300), distinctUntilChanged(), startWith('')).subscribe((search) => {
      this.loadProducts(search);
    });

    this.searchControl.valueChanges.pipe(debounceTime(250), distinctUntilChanged()).subscribe((value) => {
      this.searchSubject.next(value ?? '');
    });
  }

  loadProducts(search = ''): void {
    this.loading.set(true);
    this.error.set(null);
    this.productService.listProducts(1, 12, search).subscribe({
      next: (response: ProductListResponse) => {
        this.products.set(response.items ?? []);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.error.set('Unable to load catalog right now.');
      }
    });
  }
}
