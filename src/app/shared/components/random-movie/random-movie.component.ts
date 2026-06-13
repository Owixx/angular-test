import { Component }
  from '@angular/core';

import { Router }
  from '@angular/router';

import { MovieService }
  from '../../../core/services/movie.service';

import { Movie }
  from '../../../shared/interfaces/movie.interface';

@Component({
  selector: 'app-random-movie',

  standalone: true,

  templateUrl: './random-movie.component.html',

  styleUrl: './random-movie.component.css'
})
export class RandomMovieComponent {

  movies: Movie[] = [];

  constructor(
    private movieService: MovieService,
    private router: Router
  ) {

    this.movieService
      .getMovies()

      .subscribe(data => {

        this.movies = data;

      });

  }

  openRandomMovie() {

    const randomMovie =

      this.movies[
      Math.floor(
        Math.random() * this.movies.length
      )
      ];

    this.router.navigate([
      '/movie',
      randomMovie.id
    ]);

  }

}