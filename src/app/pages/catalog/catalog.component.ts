import { Component, inject, input, computed, signal, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../services/book.service';
import { BookCardComponent } from '../../components/book-card/book-card.component';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [FormsModule, BookCardComponent],
  template: `
    <div class="container">
      <h1 class="section-title">All Books</h1>

      <div class="filters">
        <input type="search" placeholder="Search title or author…" [ngModel]="query()" (ngModelChange)="query.set($event)" aria-label="Search books" />
        <select [ngModel]="category()" (ngModelChange)="category.set($event)" aria-label="Category">
          <option value="">All categories</option>
          @for (c of categories; track c) { <option [value]="c">{{ c }}</option> }
        </select>
        <select [ngModel]="sort()" (ngModelChange)="sort.set($event)" aria-label="Sort by">
          <option value="rating">Top rated</option>
          <option value="priceAsc">Price: low to high</option>
          <option value="priceDesc">Price: high to low</option>
          <option value="title">Title A–Z</option>
        </select>
      </div>

      <p class="muted">{{ results().length }} book(s) found</p>

      <div class="grid">
        @for (b of results(); track b.id) { <app-book-card [book]="b" /> } @empty {
          <p>No books match your search.</p>
        }
      </div>
    </div>
  `,
  styles: [`
    .filters { display: grid; grid-template-columns: 1fr; gap: .75rem; margin-bottom: 1rem; }
    @media (min-width: 640px) { .filters { grid-template-columns: 2fr 1fr 1fr; } }
    .muted { color: var(--muted); }
  `],
})
export class CatalogComponent {
  private svc = inject(BookService);
  categories = this.svc.getCategories();

  // Bound from the ?category= query param via withComponentInputBinding()
  category$ = input<string>('', { alias: 'category' });
  query = signal('');
  category = signal('');
  sort = signal('rating');

  constructor() {
    effect(() => this.category.set(this.category$()), { allowSignalWrites: true });
  }

  results = computed(() => {
    const q = this.query().trim().toLowerCase();
    const list = this.svc.getAll().filter(b =>
      (!this.category() || b.category === this.category()) &&
      (!q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q)));
    const sorters: Record<string, (a: any, b: any) => number> = {
      rating: (a, b) => b.rating - a.rating,
      priceAsc: (a, b) => a.price - b.price,
      priceDesc: (a, b) => b.price - a.price,
      title: (a, b) => a.title.localeCompare(b.title),
    };
    return [...list].sort(sorters[this.sort()]);
  });
}
