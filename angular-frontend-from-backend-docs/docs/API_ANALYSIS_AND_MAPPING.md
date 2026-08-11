# Backend Analysis & Endpoint → Angular Mapping

**Source of truth:** `e-commerce-prototype/docs/FRONTEND_DEV_HANDOFF.md`  
**Stack:** Angular 19 standalone + HttpClient + Signals + Reactive Forms

---

## 1. Backend summary

Dual-surface clone-per-vendor e-commerce API (`.NET 9`):

| Area | Notes from MD |
|------|----------------|
| Base URL | `{apiUrl}/api/v1` (env-driven) |
| Auth | JWT Bearer + refresh + guest + Google/Facebook idToken |
| Errors | RFC7807 ProblemDetails |
| Money | `{ amount, currency }` |
| Roles | `user.role` on AuthResponse; Admin required for `/admin/*` |
| Realtime | SignalR `/hubs/admin?access_token=` |
| Theme | Prefer `GET /admin/settings`; fallback local `theme.json` |
| Webhooks | **Browser must NOT call** |

### Entities

Auth/User · Customer · Product · Cart · Order · Payment · Shipment · Return · Promotion · Admin Settings/Config · Health

---

## 2. Endpoint → Angular mapping

| Backend Endpoint | Angular Service | Component/Page | Method |
|------------------|-----------------|----------------|--------|
| POST /api/v1/auth/register | AuthApiService | RegisterPage | register |
| POST /api/v1/auth/login | AuthApiService | LoginPage | login |
| POST /api/v1/auth/guest | AuthApiService | (AuthService bootstrap) | createGuestSession |
| POST /api/v1/auth/refresh | AuthApiService | (authInterceptor) | refresh |
| POST /api/v1/auth/revoke | AuthApiService | (logout) | revoke |
| POST /api/v1/auth/external/google | AuthApiService | LoginPage | loginWithGoogle |
| POST /api/v1/auth/external/facebook | AuthApiService | LoginPage | loginWithFacebook |
| POST /api/v1/auth/forgot-password | AuthApiService | ForgotPasswordPage | forgotPassword |
| POST /api/v1/auth/reset-password | AuthApiService | ResetPasswordPage | resetPassword |
| GET /api/v1/customer/profile | CustomerApiService | ProfilePage | getProfile |
| PUT /api/v1/customer/addresses | CustomerApiService | ProfilePage | updateAddresses |
| PUT /api/v1/customer/consent | CustomerApiService | ConsentBanner | updateConsent |
| POST /api/v1/customer/convert-guest | CustomerApiService | RegisterPage | convertGuest |
| GET /api/v1/products?page&pageSize&search | ProductApiService | CatalogPage | listProducts |
| GET /api/v1/products/{id} | ProductApiService | ProductDetailPage | getById |
| GET /api/v1/products/slug/{slug} | ProductApiService | ProductDetailPage | getBySlug |
| GET /api/v1/products/search?query&... | ProductApiService | CatalogPage | searchProducts |
| GET /api/v1/cart?cartId= | CartApiService | CartPage / CartStore | getCart |
| POST /api/v1/cart/items | CartApiService | ProductDetailPage / CartPage | addItem |
| PUT /api/v1/cart/items/{variantId} | CartApiService | CartPage | updateItem |
| DELETE /api/v1/cart/items/{variantId} | CartApiService | CartPage | removeItem |
| POST /api/v1/cart/discounts | CartApiService | CartPage | applyDiscount |
| DELETE /api/v1/cart/discounts/{code} | CartApiService | CartPage | removeDiscount |
| POST /api/v1/cart/merge | CartApiService | AuthService (post-login) | mergeCart |
| POST /api/v1/orders/checkout | OrderApiService | CheckoutPage | checkout |
| GET /api/v1/orders/my-orders | OrderApiService | MyOrdersPage | myOrders |
| GET /api/v1/orders/{id} | OrderApiService | OrderDetailPage | getById |
| GET /api/v1/orders/number/{orderNumber} | OrderApiService | TrackingPage / OrderDetailPage | getByNumber |
| POST /api/v1/orders/{id}/cancel | OrderApiService | OrderDetailPage | cancel |
| POST /api/v1/orders/{id}/refund-request | OrderApiService | OrderDetailPage | refundRequest |
| POST /api/v1/shipments/rates | ShipmentApiService | CheckoutPage | getRates |
| GET /api/v1/shipments/track/{trackingNumber} | ShipmentApiService | TrackingPage | track |
| GET /api/v1/payments/{id} | PaymentApiService | OrderDetailPage | getById |
| GET /api/v1/payments/order/{orderId} | PaymentApiService | OrderDetailPage | getByOrderId |
| POST /api/v1/payments/process | PaymentApiService | Checkout/PaymentReturn | process |
| POST /api/v1/returns | ReturnApiService | SubmitReturnPage | submit |
| GET /api/v1/returns/{id} | ReturnApiService | ReturnDetailPage | getById |
| POST /api/v1/promotions/validate | PromotionApiService | CartPage | validate |
| GET /api/v1/admin/orders | AdminOrderApiService | AdminOrdersPage | list |
| POST /api/v1/admin/orders/{id}/process | AdminOrderApiService | AdminOrdersPage | process |
| GET/POST /api/v1/admin/products... | AdminProductApiService | AdminProductsPage | *(partial — see Missing)* |
| GET/POST /api/v1/admin/customers... | AdminCustomerApiService | AdminCustomersPage | *(partial — see Missing)* |
| GET/POST /api/v1/admin/promotions... | AdminPromotionApiService | AdminPromotionsPage | *(partial — see Missing)* |
| GET/POST /api/v1/admin/returns... | AdminReturnApiService | AdminReturnsPage | *(partial — see Missing)* |
| GET/POST /api/v1/admin/shipments... | AdminShipmentApiService | AdminShipmentsPage | *(partial — see Missing)* |
| GET /api/v1/admin/analytics/summary | AdminAnalyticsApiService | AdminDashboardPage | summary |
| GET /api/v1/admin/settings | AdminSettingsApiService | AdminSettingsPage / ThemeService | getSettings |
| PATCH /api/v1/admin/settings/branding | AdminSettingsApiService | AdminSettingsPage | patchBranding |
| PATCH /api/v1/admin/settings/checkout | AdminSettingsApiService | AdminSettingsPage | patchCheckout |
| PATCH /api/v1/admin/settings/shipping | AdminSettingsApiService | AdminSettingsPage | patchShipping |
| PATCH /api/v1/admin/settings/feature-flags | AdminSettingsApiService | AdminSettingsPage | patchFeatureFlags |
| POST /api/v1/admin/settings/maintenance | AdminSettingsApiService | AdminSettingsPage | toggleMaintenance |
| GET /api/v1/admin/config | AdminConfigApiService | AdminSettingsPage | getConfig |
| PATCH /api/v1/admin/config | AdminConfigApiService | AdminSettingsPage | patchConfig |
| GET /api/v1/media/presigned-url | MediaApiService | AdminProductsPage | getPresignedUrl |
| GET /health/live | HealthApiService | AdminDashboardPage | live |
| GET /health/ready | HealthApiService | AdminDashboardPage | ready |
| WS /hubs/admin | AdminSignalRService | AdminLiveFeedComponent | connect |

**Not implemented (by design):** `/api/v1/webhooks/*`

---

## 3. MISSING FROM BACKEND DOCUMENTATION

| Gap | Impact |
|-----|--------|
| Register/login/forgot/reset **request body field names** | Auth forms use conservative fields aligned with AuthResponse (`email`, `password`, `fullName`) — **confirm with Swagger** |
| Guest session request body | Calling `POST /auth/guest` with empty `{}` until documented |
| Refresh/revoke request bodies | Using `{ refreshToken }` / `{ refreshToken }` as typical JWT pattern — **confirm** |
| Product DTO fields | Using minimal inferred fields for catalog UI; full schema missing |
| Product list vs search **pagination response envelope** | Treating list/search as opaque JSON with optional `items`/`totalCount`/`page`/`pageSize` when present |
| Cart add/update item request bodies | Using `{ variantId, quantity }` — **confirm** |
| Apply discount request body | Using `{ code }` (+ cartId query/body per route notes) — **confirm** |
| Merge cart request body | Using `{ guestCartId }` — **confirm** |
| Shipping rates **request/response** schema | Address + rates list inferred from checkout flow text only |
| Payment `process` request body | Typed as `Record<string, unknown>` until documented |
| Return submit / refund-request bodies | Minimal placeholders; mark UI fields as pending contract |
| Admin products/customers/promotions/returns/shipments exact routes & DTOs | MD says “CRUD-ish” / “GET/POST …” without paths — services expose only clearly listed verbs; forms limited |
| Analytics summary response shape | Display raw typed `unknown` sections safely |
| Settings/config PATCH payloads | Partial branding keys from Part B sample only |
| Exact Admin role string | Guarding on `role === 'Admin'` from AuthResponse |
| Presigned URL query params & upload protocol | Query `fileName` only until documented |

---

## 4. Angular architecture

```
src/app/
  core/          auth, guards, interceptors, API services, models, theme, i18n, cart store
  shared/        loading/empty/error UI, money pipe, toast, confirm dialog
  layouts/       storefront shell, admin shell
  features/      auth, catalog, cart, checkout, account, tracking, admin
```

No NgRx — Signals + services are sufficient.
