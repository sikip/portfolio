import {
  Component,
  Inject,
  PLATFORM_ID,
  AfterViewInit
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

declare var $: any;

@Component({
  selector: 'app-abouteme',
  templateUrl: './abouteme.component.html',
  styleUrls: ['./abouteme.component.css'],
})
export class AboutemeComponent implements AfterViewInit {

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  telechargerPDF(): void {
    if (isPlatformBrowser(this.platformId)) {
      const url = 'assets/pdf/monfichier.pdf'; // ✅ corrigé
      const a = document.createElement('a');
      a.href = url;
      a.target = '_blank';
      a.download = 'monfichier.pdf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  }

  ngAfterViewInit(): void {
  if (isPlatformBrowser(this.platformId)) {
    // Charger jQuery et Owl Carousel JS
    const jqueryScript = document.createElement('script');
    jqueryScript.src = 'assets/owl-carousel/jquery.min.js';
    document.body.appendChild(jqueryScript);

    jqueryScript.onload = () => {
      const owlScript = document.createElement('script');
      owlScript.src = 'assets/owl-carousel/owl.carousel.min.js';
      document.body.appendChild(owlScript);

      owlScript.onload = () => {
        // Charger les CSS dynamiquement
        const owlCSS = document.createElement('link');
        owlCSS.rel = 'stylesheet';
        owlCSS.href = 'assets/owl-carousel/owl.carousel.css';
        document.head.appendChild(owlCSS);

        const owlThemeCSS = document.createElement('link');
        owlThemeCSS.rel = 'stylesheet';
        owlThemeCSS.href = 'assets/owl-carousel/owl.theme.default.css';
        document.head.appendChild(owlThemeCSS);

        // Initialiser le carousel
        $('.owl-carousel').owlCarousel({
          loop: true,
          margin: 10,
          nav: false,
          dots: false,
          autoplay: true,
          autoplayTimeout: 2000,
          autoplayHoverPause: true,
          responsive: {
            0: { items: 2 },
            576: { items: 3 },
            768: { items: 4 },
            992: { items: 6 },
            1200: { items: 8 },
          },
        });
      };
    };
  }
}
}