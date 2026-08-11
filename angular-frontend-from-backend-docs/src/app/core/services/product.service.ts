import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { Product, ProductListResponse } from '../models/api';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);

  listProducts(page = 1, pageSize = 12, search = ''): Observable<ProductListResponse> {
    let params = new HttpParams().set('page', page).set('pageSize', pageSize);
    if (search) {
      params = params.set('search', search);
    }

    return this.http.get<ProductListResponse>(`${environment.apiUrl}/api/v1/products`, { params });
  }

  getProduct(id: string): Observable<Product> {
    return this.http.get<Product>(`${environment.apiUrl}/api/v1/products/${id}`);
  }

  getBySlug(slug: string): Observable<Product> {
    return this.http.get<Product>(`${environment.apiUrl}/api/v1/products/slug/${slug}`);
  }

  searchProducts(query: string): Observable<ProductListResponse> {
    const params = new HttpParams().set('query', query);
    return this.http.get<ProductListResponse>(`${environment.apiUrl}/api/v1/products/search`, { params });
  }
}
