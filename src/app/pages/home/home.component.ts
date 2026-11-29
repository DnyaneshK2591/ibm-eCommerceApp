import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BookService } from '../../services/book.service';
import { BookCardComponent } from '../../components/book-card/book-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, BookCardComponent],
  template: `
    <section class="hero">
      <div class="container hero-inner">
        <h1>Find your next favourite book</h1>
        <p>Thousands of stories, handpicked for curious minds. Free shipping over $50.</p>
        <a routerLink="/books" class="btn btn-light">Browse all books</a>
      </div>
    </section>

    <section class="container">
      <h2 class="section-title">Top rated picks</h2>
      <div class="grid">
        @for (b of featured; track b.id) { <app-book-card [book]="b" /> }
      </div>
    </section>

    <section class="container">
      <h2 class="section-title">Shop by category</h2>
      <div class="chips">
        @for (c of categories; track c) {
          <a class="chip" routerLink="/books" [queryParams]="{ category: c }">{{ c }}</a>
        }
      </div>
    </section>
  `,
  styles: [`
    .hero { background: linear-gradient(135deg, var(--primary), #1e1b4b); color: #fff; padding: 4rem 0; }
    .hero h1 { font-size: clamp(1.8rem, 5vw, 3.2rem); margin: 0 0 .75rem; max-width: 18ch; }
    .hero p { font-size: clamp(1rem, 2.5vw, 1.2rem); opacity: .9; margin: 0 0 1.5rem; max-width: 48ch; }
    .btn-light { background: #fff; color: var(--primary); display: inline-block; }
    .chips { display: flex; flex-wrap: wrap; gap: .75rem; }
    .chip { background: var(--surface); border: 1px solid var(--border); padding: .6rem 1.1rem; border-radius: 999px; font-weight: 600; color: var(--text); }
    .chip:hover { background: var(--primary); color: #fff; border-color: var(--primary); }
  `],
})
export class HomeComponent {
  private books = inject(BookService);
  featured = this.books.getFeatured();
  categories = this.books.getCategories();
}
