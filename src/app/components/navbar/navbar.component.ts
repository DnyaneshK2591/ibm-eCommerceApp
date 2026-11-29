import { Component, inject, signal } from '@angular/core';
import { NgIf } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgIf],
  template: `
    <header class="nav">
      <div class="container nav-inner">
        <a routerLink="/" class="brand" (click)="open.set(false)">📚 Book<span>Nest</span></a>
        <button class="burger" (click)="toggle()" [attr.aria-expanded]="open()" aria-label="Toggle menu">
          {{ open() ? '✕' : '☰' }}
        </button>
        <nav class="links" [class.open]="open()">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }" (click)="open.set(false)">Home</a>
          <a routerLink="/books" routerLinkActive="active" (click)="open.set(false)">Books</a>
          <a routerLink="/cart" routerLinkActive="active" (click)="open.set(false)">
            🛒 Cart <span class="badge" *ngIf="cart.count() > 0">{{ cart.count() }}</span>
          </a>
        </nav>
      </div>
    </header>
  `,
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  cart = inject(CartService);
  open = signal(false);
  toggle() { this.open.update(v => !v); }
}
