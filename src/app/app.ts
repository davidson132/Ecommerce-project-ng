import { Component, signal, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { TabsModule } from 'primeng/tabs';
import { routes } from './app.routes';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, TabsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly router = inject(Router);
  protected readonly menuItems = routes.flatMap((route) => {
    const label = route.data?.['menuLabel'];
    
    if(typeof route.path !== 'string' || typeof label !== 'string'){
      return [];
    }

    return [{label, path: `/${route.path}`}];
  })
}
