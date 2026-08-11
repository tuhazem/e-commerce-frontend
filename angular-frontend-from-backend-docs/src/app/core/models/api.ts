export interface Money {
  amount: number;
  currency: string;
}

export interface ProblemDetails {
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  instance?: string;
  correlationId?: string;
  errors?: Record<string, string[]>;
}

export interface AuthUser {
  id: string;
  customerId?: string;
  email: string;
  fullName: string;
  role: string;
  emailConfirmed?: boolean;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  expiresAtUtc?: string;
  user: AuthUser;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  email: string;
  token: string;
  newPassword: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description?: string;
  price: Money;
  imageUrl?: string;
  sku?: string;
  isActive?: boolean;
}

export interface ProductListResponse {
  items: Product[];
  totalCount?: number;
  page?: number;
  pageSize?: number;
}

export interface CartItem {
  variantId: string;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: Money;
  lineTotal: Money;
}

export interface CartDto {
  id: string;
  items: CartItem[];
  discountCode?: string | null;
  subtotal: Money;
  total: Money;
}

export interface CheckoutRequest {
  cartId: string;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    countryCode: string;
  };
  shippingServiceCode: string;
  paymentProvider: string;
}

export interface CheckoutResponse {
  orderId: string;
  orderNumber: string;
  total: Money;
  paymentInit?: {
    provider: string;
    clientSecret?: string;
    approvalUrl?: string;
    paymentKey?: string;
  };
}

export interface OrderSummary {
  id: string;
  orderNumber: string;
  customerName?: string;
  total: Money;
  status: string;
  createdAt?: string;
}

export interface OrderDetail extends OrderSummary {
  items: OrderItem[];
  shippingAddress?: Address;
  trackingNumber?: string;
}

export interface OrderItem {
  variantId: string;
  productName: string;
  quantity: number;
  unitPrice: Money;
  lineTotal: Money;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  countryCode: string;
}

export interface ShipmentRate {
  serviceCode: string;
  name: string;
  price: Money;
  estimatedDays?: number;
}

export interface ShipmentRatesResponse {
  rates: ShipmentRate[];
}

export interface ShipmentTracking {
  trackingNumber: string;
  status: string;
  carrier?: string;
}

export interface ReturnRequest {
  orderId: string;
  reason: string;
  items: Array<{ variantId: string; quantity: number }>;
}

export interface ReturnItem {
  id: string;
  orderId: string;
  reason: string;
  status: string;
}

export interface PromotionValidationResponse {
  isValid: boolean;
  message?: string;
  discountAmount?: Money;
}

export interface AdminSettings {
  branding?: {
    primaryColor?: string;
    secondaryColor?: string;
    fontFamily?: string;
    logoUrl?: string;
  };
  locale?: {
    language?: string;
    currency?: string;
    direction?: string;
  };
  checkout?: {
    guestCheckoutEnabled?: boolean;
    maxItems?: number;
    orderPrefix?: string;
  };
  shipping?: {
    baseRate?: number;
    freeThreshold?: number;
  };
  featureFlags?: {
    reviews?: boolean;
    wishlist?: boolean;
    analytics?: boolean;
    promotions?: boolean;
    maintenanceMode?: boolean;
  };
}

export interface HealthStatus {
  status: string;
  details?: Record<string, string>;
}
