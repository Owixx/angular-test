import { Component } from '@angular/core';

import { HeaderComponent }
  from '../../core/components/header/header.component';

import { FooterComponent }
  from '../../core/components/footer/footer.component';

import { MovieListComponent }
  from '../../shared/components/movie-list/movie-list.component';

import { RandomMovieComponent }
  from '../../shared/components/random-movie/random-movie.component';

@Component({
  selector: 'app-home',
  standalone: true,

  imports: [
    HeaderComponent,
    FooterComponent,
    MovieListComponent,
    RandomMovieComponent
  ],

  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent { }