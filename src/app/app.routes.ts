import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', title: 'BookNest – Home', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent) },
  { path: 'books', title: 'BookNest – Books', loadComponent: () => import('./pages/catalog/catalog.component').then(m => m.CatalogComponent) },
  { path: 'books/:id', title: 'BookNest – Book details', loadComponent: () => import('./pages/book-detail/book-detail.component').then(m => m.BookDetailComponent) },
  { path: 'cart', title: 'BookNest – Cart', loadComponent: () => import('./pages/cart/cart.component').then(m => m.CartComponent) },
  { path: 'checkout', title: 'BookNest – Checkout', loadComponent: () => import('./pages/checkout/checkout.component').then(m => m.CheckoutComponent) },
  { path: '**', redirectTo: '' },
];
