import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule }
  from '@angular/common';

import { RouterLink }
  from '@angular/router';

import { MovieService }
  from '../../../core/services/movie.service';

import { Movie }
  from '../../../shared/interfaces/movie.interface';

@Component({
  selector: 'app-movie-list',

  standalone: true,

  imports: [
    CommonModule,
    RouterLink
  ],

  templateUrl: './movie-list.component.html',

  styleUrl: './movie-list.component.css'
})
export class MovieListComponent
  implements OnInit {

  movies: Movie[] = [];

  constructor(
    private movieService: MovieService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {

    this.movieService
      .getMovies()

      .subscribe({

        next: (data) => {

          console.log(data);

          this.movies = data.slice(0, 4);

          this.cdr.detectChanges();

        },

        error: (err) => {

          console.error(err);

        }

      });

  }

}