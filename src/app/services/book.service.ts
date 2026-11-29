import { Injectable } from '@angular/core';
import { Book } from '../models/book';

@Injectable({ providedIn: 'root' })
export class BookService {
  private readonly books: Book[] = [
    { id: 1, title: 'The Pragmatic Programmer', author: 'Andrew Hunt', category: 'Technology', price: 39.99, rating: 4.8, pages: 352, color: '#0f766e', description: 'Timeless advice on becoming a better, more effective software developer.' },
    { id: 2, title: 'Clean Code', author: 'Robert C. Martin', category: 'Technology', price: 34.5, rating: 4.6, pages: 464, color: '#1d4ed8', description: 'A handbook of agile software craftsmanship with practical refactoring examples.' },
    { id: 3, title: 'Atomic Habits', author: 'James Clear', category: 'Self-Help', price: 16.99, rating: 4.9, pages: 320, color: '#b45309', description: 'An easy and proven way to build good habits and break bad ones.' },
    { id: 4, title: 'Deep Work', author: 'Cal Newport', category: 'Self-Help', price: 18.0, rating: 4.5, pages: 304, color: '#7c3aed', description: 'Rules for focused success in a distracted world.' },
    { id: 5, title: 'Dune', author: 'Frank Herbert', category: 'Fiction', price: 14.99, rating: 4.7, pages: 688, color: '#c2410c', description: 'A science-fiction epic of politics, religion and survival on the desert planet Arrakis.' },
    { id: 6, title: 'The Alchemist', author: 'Paulo Coelho', category: 'Fiction', price: 12.5, rating: 4.4, pages: 208, color: '#ca8a04', description: 'A shepherd boy travels in search of a worldly treasure and discovers his destiny.' },
    { id: 7, title: 'Sapiens', author: 'Yuval Noah Harari', category: 'History', price: 21.0, rating: 4.7, pages: 498, color: '#be123c', description: 'A brief history of humankind, from the Stone Age to the present.' },
    { id: 8, title: 'Wings of Fire', author: 'A.P.J. Abdul Kalam', category: 'Biography', price: 11.99, rating: 4.8, pages: 180, color: '#0369a1', description: 'The autobiography of India\'s Missile Man and former President.' },
    { id: 9, title: 'Rich Dad Poor Dad', author: 'Robert Kiyosaki', category: 'Finance', price: 13.5, rating: 4.3, pages: 336, color: '#15803d', description: 'What the rich teach their kids about money that the poor and middle class do not.' },
    { id: 10, title: 'The Intelligent Investor', author: 'Benjamin Graham', category: 'Finance', price: 27.0, rating: 4.7, pages: 640, color: '#334155', description: 'The definitive book on value investing and sound financial decisions.' },
    { id: 11, title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', category: 'Technology', price: 49.0, rating: 4.9, pages: 616, color: '#9333ea', description: 'The big ideas behind reliable, scalable and maintainable systems.' },
    { id: 12, title: 'Man\'s Search for Meaning', author: 'Viktor E. Frankl', category: 'Biography', price: 10.99, rating: 4.8, pages: 184, color: '#db2777', description: 'A psychiatrist\'s memoir of life in Nazi death camps and the search for purpose.' },
  ];

  getAll(): Book[] { return this.books; }
  getById(id: number): Book | undefined { return this.books.find(b => b.id === id); }
  getFeatured(): Book[] { return [...this.books].sort((a, b) => b.rating - a.rating).slice(0, 4); }
  getCategories(): string[] { return [...new Set(this.books.map(b => b.category))]; }
}
