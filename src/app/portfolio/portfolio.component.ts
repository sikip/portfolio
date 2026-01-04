import { Component } from '@angular/core';
import {
  trigger,
  transition,
  style,
  animate,
  query,
  stagger
} from '@angular/animations';

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.css'],
  animations: [
    trigger('filterAnimation', [

      transition('* => *', [

        query(':enter', [
          style({ opacity: 0, transform: 'scale(0.9)' }),
          stagger(100, [
            animate(
              '400ms ease-out',
              style({ opacity: 1, transform: 'scale(1)' })
            )
          ])
        ], { optional: true })

      ])
    ])
  ]
})
export class PortfolioComponent {

  selectedCategory = 'all';

  projects = [
    { title: 'S-Auto', category: 'web',   image: 'assets/image/marcedes.jpg' },
    { title: 'PharmaInventory', category: 'web', image: 'assets/image/stock.jpg' },
    { title: 'S-Iron', category: 'web', image: 'assets/image/salldesport.jfif' },
      { title: 'AdminCore Monitor', category: 'other', image: 'assets/image/monotoring.jfif' }
  ];

  filterProjects(category: string) {
    this.selectedCategory = category;
  }

  get filteredProjects() {
    if (this.selectedCategory === 'all') {
      return this.projects;
    }
    return this.projects.filter(p => p.category === this.selectedCategory);
  }
}
