import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  animations: []
})
export class AppComponent implements OnInit {
  isLoading = true;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit() {
    // Tout ce code s'exécute uniquement côté navigateur
    if (isPlatformBrowser(this.platformId)) {
      // Masquer le loader après 2 secondes
      setTimeout(() => {
        this.isLoading = false;
      }, 2000);
    }
  }
}
