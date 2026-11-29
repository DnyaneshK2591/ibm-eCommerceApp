import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `<footer class="foot"><div class="container">© {{ year }} BookNest · Built with Angular & agentic AI tools</div></footer>`,
  styles: [`.foot { background: #0f172a; color: #cbd5e1; text-align: center; padding: 1.5rem 0; margin-top: 3rem; font-size: .9rem; }`],
})
export class FooterComponent { year = new Date().getFullYear(); }
