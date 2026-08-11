import { Routes } from '@angular/router';

import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';
import { StorefrontLayoutComponent } from './layouts/storefront-layout/storefront-layout.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';

import { CatalogPageComponent } from './features/catalog/catalog-page.component';
import { ProductDetailPageComponent } from './features/catalog/product-detail-page.component';
import { CartPageComponent } from './features/cart/cart-page.component';
import { CheckoutPageComponent } from './features/checkout/checkout-page.component';
import { LoginPageComponent } from './features/auth/login-page.component';
import { RegisterPageComponent } from './features/auth/register-page.component';
import { ForgotPasswordPageComponent } from './features/auth/forgot-password-page.component';
import { ResetPasswordPageComponent } from './features/auth/reset-password-page.component';
import { AccountPageComponent } from './features/account/account-page.component';
import { OrdersPageComponent } from './features/orders/orders-page.component';
import { OrderDetailPageComponent } from './features/orders/order-detail-page.component';
import { TrackingPageComponent } from './features/tracking/tracking-page.component';
import { ReturnPageComponent } from './features/orders/return-page.component';
import { AdminDashboardPageComponent } from './features/admin/dashboard/admin-dashboard-page.component';
import { AdminOrdersPageComponent } from './features/admin/orders/admin-orders-page.component';
import { AdminProductsPageComponent } from './features/admin/products/admin-products-page.component';
import { AdminCustomersPageComponent } from './features/admin/customers/admin-customers-page.component';
import { AdminPromotionsPageComponent } from './features/admin/promotions/admin-promotions-page.component';
import { AdminReturnsPageComponent } from './features/admin/returns/admin-returns-page.component';
import { AdminShipmentsPageComponent } from './features/admin/shipments/admin-shipments-page.component';
import { AdminSettingsPageComponent } from './features/admin/settings/admin-settings-page.component';

export const routes: Routes = [
  {
    path: '',
    component: StorefrontLayoutComponent,
    children: [
      { path: '', component: CatalogPageComponent },
      { path: 'products/:slug', component: ProductDetailPageComponent },
      { path: 'cart', component: CartPageComponent },
      { path: 'checkout', component: CheckoutPageComponent },
      { path: 'account', component: AccountPageComponent, canActivate: [authGuard] },
      { path: 'orders', component: OrdersPageComponent, canActivate: [authGuard] },
      { path: 'orders/:id', component: OrderDetailPageComponent, canActivate: [authGuard] },
      { path: 'track', component: TrackingPageComponent },
      { path: 'returns', component: ReturnPageComponent, canActivate: [authGuard] },
      { path: 'returns/:id', component: ReturnPageComponent, canActivate: [authGuard] }
    ]
  },
  { path: 'auth/login', component: LoginPageComponent },
  { path: 'auth/register', component: RegisterPageComponent },
  { path: 'auth/forgot-password', component: ForgotPasswordPageComponent },
  { path: 'auth/reset-password', component: ResetPasswordPageComponent },
  { path: 'login', redirectTo: 'auth/login', pathMatch: 'full' },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [adminGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: AdminDashboardPageComponent },
      { path: 'orders', component: AdminOrdersPageComponent },
      { path: 'products', component: AdminProductsPageComponent },
      { path: 'customers', component: AdminCustomersPageComponent },
      { path: 'promotions', component: AdminPromotionsPageComponent },
      { path: 'returns', component: AdminReturnsPageComponent },
      { path: 'shipments', component: AdminShipmentsPageComponent },
      { path: 'settings', component: AdminSettingsPageComponent }
    ]
  },
  { path: '**', redirectTo: '' }
];
