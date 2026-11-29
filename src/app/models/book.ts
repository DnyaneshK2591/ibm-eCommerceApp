export interface Book {
  id: number;
  title: string;
  author: string;
  category: string;
  price: number;
  rating: number;
  description: string;
  pages: number;
  color: string; // used to generate a CSS cover (no external images needed)
}

export interface CartItem {
  book: Book;
  qty: number;
}
