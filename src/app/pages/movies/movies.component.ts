import {
    Component,
    OnInit
} from '@angular/core';

import {
    ChangeDetectorRef
} from '@angular/core';

import { CommonModule }
    from '@angular/common';

import { RouterLink, Router }
    from '@angular/router';

import { FormsModule }
    from '@angular/forms';

import { HeaderComponent }
    from '../../core/components/header/header.component';

import { FooterComponent }
    from '../../core/components/footer/footer.component';

import { MovieService }
    from '../../core/services/movie.service';

import { FavoritesService }
    from '../../core/services/favorites.service';

import { AuthService }
    from '../../core/services/auth.service';

import { Movie }
    from '../../shared/interfaces/movie.interface';

@Component({
    selector: 'app-movies',

    standalone: true,

    imports: [
        CommonModule,
        RouterLink,
        FormsModule,
        HeaderComponent,
        FooterComponent
    ],

    templateUrl: './movies.component.html',

    styleUrl: './movies.component.css'
})
export class MoviesComponent
    implements OnInit {

    movies: Movie[] = [];

    filteredMovies: Movie[] = [];

    paginatedMovies: Movie[] = [];

    genres: string[] = [];

    selectedGenre: string = '';

    selectedYear: string = '';

    years: number[] = [];

    currentPage: number = 1;

    moviesPerPage: number = 10;

    totalPages: number = 1;

    constructor(
        private movieService: MovieService,
        private favoritesService: FavoritesService,
        private authService: AuthService,
        private router: Router,
        private cdr: ChangeDetectorRef
    ) { }

    ngOnInit(): void {

        this.movieService.getMovies().subscribe({
            next: (data) => {

                this.movies = data || [];
                this.filteredMovies = data || [];

                this.genres = [
                    ...new Set(this.movies.map(m => m.genre))
                ];

                this.years = [
                    ...new Set(this.movies.map(m => m.year))
                ].sort((a, b) => b - a);

                this.updatePagination();
                this.cdr.detectChanges();
            },

            error: (err) => {
                console.error('Movies load error:', err);
            }
        });
    }

    applyFilters(): void {

        this.filteredMovies = this.movies.filter(movie => {

            const genreMatch =
                this.selectedGenre
                    ? movie.genre === this.selectedGenre
                    : true;

            const yearMatch =
                this.selectedYear
                    ? movie.year === Number(this.selectedYear)
                    : true;

            return genreMatch && yearMatch;
        });

        this.currentPage = 1;

        this.updatePagination();
        this.cdr.detectChanges();
    }

    resetFilters(): void {

        this.selectedGenre = '';
        this.selectedYear = '';

        this.filteredMovies = this.movies;

        this.currentPage = 1;

        this.updatePagination();
        this.cdr.detectChanges();
    }

    toggleFavorite(movie: Movie): void {

        if (!this.authService.isAuthenticated()) {

            this.router.navigate(['/login']);

            return;
        }

        this.favoritesService.toggleFavorite(Number(movie.id));
    }

    isFavorite(id: number): boolean {

        return this.favoritesService.isFavorite(Number(id));
    }

    updatePagination(): void {

        const start =
            (this.currentPage - 1) * this.moviesPerPage;

        const end =
            start + this.moviesPerPage;

        this.paginatedMovies =
            this.filteredMovies.slice(start, end);

        this.totalPages = Math.max(
            1,
            Math.ceil(this.filteredMovies.length / this.moviesPerPage)
        );
    }

    nextPage(): void {

        if (this.currentPage < this.totalPages) {
            this.currentPage++;
            this.updatePagination();
            this.cdr.detectChanges();
        }
    }

    prevPage(): void {

        if (this.currentPage > 1) {
            this.currentPage--;
            this.updatePagination();
            this.cdr.detectChanges();
        }
    }
}