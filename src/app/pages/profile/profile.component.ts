import {
    Component,
    OnInit
} from '@angular/core';

import {
    ChangeDetectorRef
} from '@angular/core';

import { CommonModule }
    from '@angular/common';

import { Router, RouterLink }
    from '@angular/router';

import { HeaderComponent }
    from '../../core/components/header/header.component';

import { FooterComponent }
    from '../../core/components/footer/footer.component';

import { AuthService }
    from '../../core/services/auth.service';

import { FavoritesService }
    from '../../core/services/favorites.service';

import { MovieService }
    from '../../core/services/movie.service';

import { ReviewsService } from '../../core/services/reviews.service';

@Component({
    selector: 'app-profile',

    standalone: true,

    imports: [
        CommonModule,
        HeaderComponent,
        FooterComponent,
        RouterLink
    ],

    templateUrl: './profile.component.html',

    styleUrl: './profile.component.css'
})
export class ProfileComponent
    implements OnInit {

    favoriteMovies: any[] = [];
    myReviews: any[] = [];

    constructor(
        public authService: AuthService,
        private router: Router,
        private favoritesService: FavoritesService,
        private movieService: MovieService,
        private reviewsService: ReviewsService,
        private cdr: ChangeDetectorRef
    ) { }

    ngOnInit(): void {

        const ids =
            this.favoritesService.getFavorites()
                .map(Number);

        this.movieService.getMovies().subscribe({

            next: (data) => {

                this.favoriteMovies =
                    data.filter(movie =>
                        ids.includes(Number(movie.id))
                    );

                this.cdr.detectChanges();
            },

            error: (err) => {
                console.error(err);
            }

        });

        const userId =
            this.authService.currentUser?.id;

        this.reviewsService
            .getReviews()

            .subscribe(reviews => {

                this.myReviews = reviews.filter(review =>

                    Number(review.userId) === Number(userId)

                );

                this.cdr.detectChanges();
            });

    }

    logout(): void {

        this.authService.logout();

        this.router.navigate(['/login']);
    }
}