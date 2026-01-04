import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild, ElementRef, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild('wordElement', { static: false }) wordElement!: ElementRef;

  words: string[] = ['Computer Engineer', 'Web Developer', 'Freelancer'];
  currentWordIndex = 0;
  isClosed = false;
  currentWidth = '0px';
  private timer: any;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit() {
    // Côté navigateur uniquement
    if (isPlatformBrowser(this.platformId)) {
      this.updateWidth(); // mesure du premier mot
    }
  }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      // Animation texte
      this.timer = setInterval(() => {
        this.isClosed = true; // fermer le clip

        setTimeout(() => {
          this.currentWordIndex = (this.currentWordIndex + 1) % this.words.length;
          this.updateWidth();
          this.isClosed = false; // ouvrir le clip
        }, 600);
      }, 3000);
    }
  }

  updateWidth() {
    if (isPlatformBrowser(this.platformId) && this.wordElement) {
      setTimeout(() => {
        this.currentWidth = this.wordElement.nativeElement.offsetWidth + 'px';
      }, 0);
    }
  }

  ngOnDestroy() {
    if (isPlatformBrowser(this.platformId) && this.timer) {
      clearInterval(this.timer);
    }
  }
}
