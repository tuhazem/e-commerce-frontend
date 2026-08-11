import { inject, Injectable, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import { environment } from '../../../environments/environment';
import { CartDto, CartItem } from '../models/api';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly http = inject(HttpClient);

  private readonly cartIdSignal = signal<string>(this.readCartId());
  private readonly cartSignal = signal<CartDto | null>(null);

  readonly cartId = this.cartIdSignal.asReadonly();
  readonly cart = this.cartSignal.asReadonly();
  readonly itemCount = signal<number>(0);

  getCart(): Observable<CartDto> {
    const params = new HttpParams().set('cartId', this.cartIdSignal());
    return this.http.get<CartDto>(`${environment.apiUrl}/api/v1/cart`, { params }).pipe(
      tap((cart) => {
        this.cartSignal.set(cart);
        this.itemCount.set(cart.items.reduce((sum, item) => sum + item.quantity, 0));
      })
    );
  }

  addItem(variantId: string, quantity: number): Observable<CartDto> {
    return this.http.post<CartDto>(`${environment.apiUrl}/api/v1/cart/items`, {
      cartId: this.cartIdSignal(),
      variantId,
      quantity
    }).pipe(
      tap((cart) => this.syncCart(cart))
    );
  }

  updateItem(variantId: string, quantity: number): Observable<CartDto> {
    return this.http.put<CartDto>(`${environment.apiUrl}/api/v1/cart/items/${variantId}`, {
      cartId: this.cartIdSignal(),
      quantity
    }).pipe(
      tap((cart) => this.syncCart(cart))
    );
  }

  removeItem(variantId: string): Observable<CartDto> {
    return this.http.delete<CartDto>(`${environment.apiUrl}/api/v1/cart/items/${variantId}`, {
      body: { cartId: this.cartIdSignal() }
    }).pipe(
      tap((cart) => this.syncCart(cart))
    );
  }

  applyDiscount(code: string): Observable<CartDto> {
    return this.http.post<CartDto>(`${environment.apiUrl}/api/v1/cart/discounts`, {
      cartId: this.cartIdSignal(),
      code
    }).pipe(
      tap((cart) => this.syncCart(cart))
    );
  }

  removeDiscount(code: string): Observable<CartDto> {
    return this.http.delete<CartDto>(`${environment.apiUrl}/api/v1/cart/discounts/${code}`, {
      body: { cartId: this.cartIdSignal() }
    }).pipe(
      tap((cart) => this.syncCart(cart))
    );
  }

  mergeCart(guestCartId: string): Observable<CartDto> {
    return this.http.post<CartDto>(`${environment.apiUrl}/api/v1/cart/merge`, { guestCartId }).pipe(
      tap((cart) => this.syncCart(cart))
    );
  }

  private syncCart(cart: CartDto): void {
    this.cartSignal.set(cart);
    this.itemCount.set(cart.items.reduce((sum, item) => sum + item.quantity, 0));
  }

  private readCartId(): string {
    const existing = localStorage.getItem('cartId');
    if (existing) {
      return existing;
    }

    const next = `guest-${crypto.randomUUID()}`;
    localStorage.setItem('cartId', next);
    return next;
  }
}
