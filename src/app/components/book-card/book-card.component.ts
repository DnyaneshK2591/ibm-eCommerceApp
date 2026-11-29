import { Component, Input, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Book } from '../../models/book';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-book-card',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  template: `
    <article class="card">
      <a [routerLink]="['/books', book.id]" class="cover" [style.background]="'linear-gradient(135deg,' + book.color + ',#0f172a)'">
        <span class="cover-title">{{ book.title }}</span>
        <span class="cover-author">{{ book.author }}</span>
      </a>
      <div class="info">
        <span class="cat">{{ book.category }}</span>
        <h3><a [routerLink]="['/books', book.id]">{{ book.title }}</a></h3>
        <p class="author">{{ book.author }}</p>
        <div class="row">
          <strong>{{ book.price | currency }}</strong>
          <span class="rating">★ {{ book.rating }}</span>
        </div>
        <button class="btn" (click)="cart.add(book)">Add to cart</button>
      </div>
    </article>
  `,
  styleUrl: './book-card.component.css',
})
export class BookCardComponent {
  @Input({ required: true }) book!: Book;
  cart = inject(CartService);
}
