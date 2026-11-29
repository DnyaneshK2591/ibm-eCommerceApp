import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  template: `<app-navbar /><main><router-outlet /></main><app-footer />`,
  styles: [`main { min-height: calc(100vh - 64px - 90px); padding-bottom: 1rem; }`],
})
export class AppComponent {}
