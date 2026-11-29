import { Component, inject, input, computed } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BookService } from '../../services/book.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-book-detail',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  template: `
    <div class="container">
      <a routerLink="/books" class="back">← Back to books</a>
      @if (book(); as b) {
        <div class="detail">
          <div class="cover" [style.background]="'linear-gradient(135deg,' + b.color + ',#0f172a)'">
            <span class="t">{{ b.title }}</span><span class="a">{{ b.author }}</span>
          </div>
          <div>
            <span class="cat">{{ b.category }}</span>
            <h1>{{ b.title }}</h1>
            <p class="muted">by {{ b.author }} · {{ b.pages }} pages · ★ {{ b.rating }}</p>
            <p>{{ b.description }}</p>
            <p class="price">{{ b.price | currency }}</p>
            <button class="btn" (click)="cart.add(b)">Add to cart</button>
          </div>
        </div>
      } @else { <p>Book not found.</p> }
    </div>
  `,
  styles: [`
    .back { display: inline-block; margin: 1rem 0; font-weight: 600; }
    .detail { display: grid; gap: 2rem; grid-template-columns: 1fr; }
    @media (min-width: 768px) { .detail { grid-template-columns: 300px 1fr; } }
    .cover { aspect-ratio: 3/4; max-width: 300px; width: 100%; margin: 0 auto; border-radius: 12px; color: #fff; display: flex; flex-direction: column; justify-content: flex-end; padding: 1.25rem; }
    .t { font-size: 1.4rem; font-weight: 800; } .a { opacity: .85; margin-top: .4rem; }
    .cat { color: var(--primary); font-weight: 700; text-transform: uppercase; font-size: .8rem; }
    h1 { margin: .25rem 0; } .muted { color: var(--muted); } .price { font-size: 1.8rem; font-weight: 800; }
  `],
})
export class BookDetailComponent {
  private svc = inject(BookService);
  cart = inject(CartService);
  id = input.required<string>(); // route param /books/:id
  book = computed(() => this.svc.getById(Number(this.id())));
}
