import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [ReactiveFormsModule, CurrencyPipe, RouterLink],
  template: `
    <div class="container">
      <h1 class="section-title">Checkout</h1>
      @if (placed()) {
        <div class="ok">
          <h2>🎉 Order placed!</h2>
          <p>Thank you. A confirmation has been sent to your email.</p>
          <a routerLink="/" class="btn">Continue shopping</a>
        </div>
      } @else if (cart.items().length === 0) {
        <p>Your cart is empty. <a routerLink="/books">Browse books</a></p>
      } @else {
        <form [formGroup]="form" (ngSubmit)="submit()" class="layout" novalidate>
          <div class="fields">
            <label>Full name
              <input formControlName="name" />
              @if (invalid('name')) { <small>Name is required</small> }
            </label>
            <label>Email
              <input type="email" formControlName="email" />
              @if (invalid('email')) { <small>Enter a valid email</small> }
            </label>
            <label>Address
              <textarea rows="3" formControlName="address"></textarea>
              @if (invalid('address')) { <small>Address is required</small> }
            </label>
            <div class="two">
              <label>City <input formControlName="city" />
                @if (invalid('city')) { <small>Required</small> }
              </label>
              <label>PIN / ZIP <input formControlName="zip" inputmode="numeric" />
                @if (invalid('zip')) { <small>Enter 5–6 digits</small> }
              </label>
            </div>
          </div>
          <aside class="summary">
            <h3>Order summary</h3>
            @for (i of cart.items(); track i.book.id) {
              <div class="r"><span>{{ i.book.title }} × {{ i.qty }}</span><span>{{ i.qty * i.book.price | currency }}</span></div>
            }
            <div class="r total"><span>Total</span><span>{{ cart.total() | currency }}</span></div>
            <button class="btn block" type="submit">Place order</button>
          </aside>
        </form>
      }
    </div>
  `,
  styles: [`
    .layout { display: grid; gap: 1.5rem; grid-template-columns: 1fr; }
    @media (min-width: 900px) { .layout { grid-template-columns: 2fr 1fr; align-items: start; } }
    .fields { display: grid; gap: 1rem; }
    label { display: flex; flex-direction: column; gap: .35rem; font-weight: 600; }
    small { color: #dc2626; font-weight: 500; }
    .two { display: grid; gap: 1rem; grid-template-columns: 1fr; }
    @media (min-width: 560px) { .two { grid-template-columns: 1fr 1fr; } }
    .summary, .ok { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 1.25rem; }
    .r { display: flex; justify-content: space-between; gap: 1rem; padding: .4rem 0; font-size: .95rem; }
    .total { border-top: 1px solid var(--border); font-weight: 800; margin-top: .5rem; }
    .block { width: 100%; margin-top: 1rem; }
  `],
})
export class CheckoutComponent {
  cart = inject(CartService);
  private fb = inject(FormBuilder);
  placed = signal(false);

  form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    address: ['', Validators.required],
    city: ['', Validators.required],
    zip: ['', [Validators.required, Validators.pattern(/^\d{5,6}$/)]],
  });

  invalid(f: 'name' | 'email' | 'address' | 'city' | 'zip') {
    const c = this.form.controls[f];
    return c.invalid && (c.touched || c.dirty);
  }

  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.cart.clear();
    this.placed.set(true);
  }
}
