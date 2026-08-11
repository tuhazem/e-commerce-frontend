# ECommerceFrontend

This Angular 19 application implements a production-style storefront + admin shell for the documented clone-per-vendor e-commerce API contract. It uses standalone components, typed API models, Bootstrap 5, and a functional HTTP interceptor stack.

## What is included

- Storefront catalog, product detail, cart, checkout, auth, account, order history, tracking, and return flows
- Admin mission-control views for dashboard, orders, products, customers, promotions, returns, shipments, and settings
- Typed API services for the documented `/api/v1/*` endpoints
- Theme loading from the admin settings contract with a local fallback configuration
- Toast notifications and responsive Bootstrap-based layout

## Configuration

The backend base URL is defined in [src/environments/environment.ts](src/environments/environment.ts) and can be changed to match your local API host.

```ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5000',
  appName: 'ACME Store'
};
```

## Development server

```bash
npm start
```

Open `http://localhost:4200/` to view the app.

## Build

```bash
npm run build
```

## Tests

```bash
npm test -- --watch=false --browsers=ChromeHeadless
```
