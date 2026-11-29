import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  template: `
    <div class="container">
      <h1 class="section-title">Your Cart</h1>
      @if (cart.items().length === 0) {
        <p>Your cart is empty. <a routerLink="/books">Browse books</a></p>
      } @else {
        <div class="layout">
          <div class="list">
            @for (i of cart.items(); track i.book.id) {
              <div class="item">
                <div class="mini" [style.background]="i.book.color"></div>
                <div class="meta">
                  <a [routerLink]="['/books', i.book.id]"><strong>{{ i.book.title }}</strong></a>
                  <span class="muted">{{ i.book.author }}</span>
                  <span>{{ i.book.price | currency }}</span>
                </div>
                <div class="qty">
                  <button (click)="cart.setQty(i.book.id, i.qty - 1)" aria-label="Decrease">−</button>
                  <span>{{ i.qty }}</span>
                  <button (click)="cart.setQty(i.book.id, i.qty + 1)" aria-label="Increase">+</button>
                </div>
                <strong class="line">{{ i.qty * i.book.price | currency }}</strong>
                <button class="x" (click)="cart.remove(i.book.id)" aria-label="Remove">🗑</button>
              </div>
            }
          </div>
          <aside class="summary">
            <h3>Order summary</h3>
            <div class="r"><span>Subtotal</span><span>{{ cart.subtotal() | currency }}</span></div>
            <div class="r"><span>Shipping</span><span>{{ cart.shipping() === 0 ? 'Free' : (cart.shipping() | currency) }}</span></div>
            <div class="r total"><span>Total</span><span>{{ cart.total() | currency }}</span></div>
            <a routerLink="/checkout" class="btn block">Proceed to checkout</a>
          </aside>
        </div>
      }
    </div>
  `,
  styles: [`
    .layout { display: grid; gap: 1.5rem; grid-template-columns: 1fr; }
    @media (min-width: 900px) { .layout { grid-template-columns: 2fr 1fr; align-items: start; } }
    .item { display: grid; grid-template-columns: 48px 1fr auto; gap: .75rem; align-items: center; background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: .9rem; margin-bottom: .75rem; }
    .mini { width: 48px; height: 64px; border-radius: 6px; }
    .meta { display: flex; flex-direction: column; gap: .15rem; }
    .muted { color: var(--muted); font-size: .85rem; }
    .qty { display: flex; align-items: center; gap: .5rem; grid-column: 2; }
    .qty button { width: 32px; height: 32px; border-radius: 8px; border: 1px solid var(--border); background: var(--surface); cursor: pointer; }
    .line { grid-column: 3; grid-row: 1; }
    .x { grid-column: 3; background: none; border: 0; cursor: pointer; font-size: 1.1rem; justify-self: end; }
    @media (min-width: 640px) {
      .item { grid-template-columns: 48px 1fr auto 90px 40px; }
      .qty, .line, .x { grid-column: auto; grid-row: auto; }
    }
    .summary { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 1.25rem; }
    .r { display: flex; justify-content: space-between; padding: .5rem 0; }
    .total { border-top: 1px solid var(--border); font-weight: 800; font-size: 1.15rem; margin-top: .5rem; }
    .block { display: block; text-align: center; margin-top: 1rem; }
  `],
})
export class CartComponent { cart = inject(CartService); }
