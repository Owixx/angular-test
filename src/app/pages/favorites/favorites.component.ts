import { Component } from '@angular/core';

import { HeaderComponent } from '../../core/components/header/header.component';
import { FooterComponent } from '../../core/components/footer/footer.component';
import { MovieListComponent } from '../../shared/components/movie-list/movie-list.component';

@Component({
    selector: 'app-favorites',
    standalone: true,
    imports: [
        HeaderComponent,
        FooterComponent,
        MovieListComponent
    ],
    templateUrl: './favorites.component.html',
    styleUrl: './favorites.component.css'
})
export class FavoritesComponent { }