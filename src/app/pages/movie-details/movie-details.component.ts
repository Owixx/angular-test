import {
    Component,
    OnInit,
    ChangeDetectorRef
} from '@angular/core';

import { CommonModule }
    from '@angular/common';

import {
    ActivatedRoute,
    Router
} from '@angular/router';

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

import { ReviewsService }
    from '../../core/services/reviews.service';

import {
    Review
} from '../../shared/interfaces/review.interface';

@Component({
    selector: 'app-movie-details',

    standalone: true,

    imports: [
        CommonModule,
        HeaderComponent,
        FooterComponent,
        FormsModule
    ],

    templateUrl: './movie-details.component.html',

    styleUrl: './movie-details.component.css'
})
export class MovieDetailsComponent
    implements OnInit {

    movie: any = null;

    loading: boolean = true;

    isFavoriteState: boolean = false;

    reviews: Review[] = [];

    userReview: Review | null = null;

    averageRating: number = 0;

    reviewText: string = '';

    reviewRating: number = 10;

    commentText: string = '';

    constructor(
        private route: ActivatedRoute,
        private movieService: MovieService,
        private favoritesService: FavoritesService,
        public authService: AuthService,
        private reviewsService: ReviewsService,
        private router: Router,
        private cdr: ChangeDetectorRef
    ) { }

    ngOnInit(): void {

        const id = Number(
            this.route.snapshot.paramMap.get('id')
        );

        this.movieService
            .getMovieById(id)

            .subscribe({

                next: (data) => {

                    this.movie = data;

                    this.loading = false;

                    this.isFavoriteState =
                        this.favoritesService.isFavorite(
                            Number(data.id)
                        );

                    this.loadReviews(id);

                    this.cdr.detectChanges();
                },

                error: (err) => {

                    console.error(err);

                    this.loading = false;
                }
            });
    }

    loadReviews(movieId: number): void {

        this.reviewsService
            .getMovieReviews(movieId)

            .subscribe({

                next: (data) => {

                    this.reviews = data;

                    const currentUserId =
                        this.authService.currentUser?.id;

                    this.userReview =

                        this.reviews.find(review =>

                            Number(review.userId)
                            ===
                            Number(currentUserId)

                        ) || null;

                    this.calculateAverageRating();

                    this.cdr.detectChanges();
                },

                error: (err) => {

                    console.error(err);
                }

            });

    }

    calculateAverageRating(): void {

        if (this.reviews.length === 0) {

            this.averageRating = 0;

            return;
        }

        const total = this.reviews.reduce(

            (sum, review) =>

                sum + review.rating,

            0
        );

        this.averageRating = Number(

            (total / this.reviews.length)
                .toFixed(1)

        );
    }

    toggleFavorite(): void {

        if (!this.authService.isAuthenticated()) {

            this.router.navigate(['/login']);

            return;
        }

        const id = Number(this.movie.id);

        this.favoritesService
            .toggleFavorite(id);

        this.isFavoriteState =

            this.favoritesService
                .isFavorite(id);
    }

    addReview(): void {

        if (!this.authService.isAuthenticated()) {

            this.router.navigate(['/login']);

            return;
        }

        if (!this.reviewText.trim()) {
            return;
        }

        const currentUser =
            this.authService.currentUser;

        const review: Review = {

            movieId:
                Number(this.movie.id),

            userId:
                Number(currentUser?.id),

            username:
                String(currentUser?.username),

            rating:
                Number(this.reviewRating),

            text:
                this.reviewText,

            createdAt:
                new Date()
                    .toISOString()
                    .split('T')[0],

            likes: 0,

            dislikes: 0,

            comments: []
        };

        this.reviewsService
            .addReview(review)

            .subscribe({

                next: () => {

                    this.reviewText = '';

                    this.reviewRating = 10;

                    this.loadReviews(
                        Number(this.movie.id)
                    );
                },

                error: (err) => {

                    console.error(err);
                }
            });
    }

    deleteMyReview(reviewId: number): void {

        this.reviewsService
            .deleteReview(reviewId)

            .subscribe({

                next: () => {

                    this.loadReviews(
                        Number(this.movie.id)
                    );
                },

                error: (err) => {

                    console.error(err);
                }

            });

    }

    getReviewClass(
        rating: number
    ): string {

        if (rating <= 3) {
            return 'bad-review';
        }

        if (rating <= 6) {
            return 'middle-review';
        }

        return 'good-review';
    }

    likeReview(review: any): void {

        review.likes++;

        this.reviewsService
            .updateReview(
                review.id,
                review
            )

            .subscribe();
    }

    dislikeReview(review: any): void {

        review.dislikes++;

        this.reviewsService
            .updateReview(
                review.id,
                review
            )

            .subscribe();
    }

    addComment(review: any): void {

        if (!this.authService.isAuthenticated()) {

            this.router.navigate(['/login']);

            return;
        }

        if (!this.commentText.trim()) {
            return;
        }

        review.comments.push({

            username:
                this.authService.currentUser?.username,

            text:
                this.commentText
        });

        this.reviewsService
            .updateReview(
                review.id,
                review
            )

            .subscribe({

                next: () => {

                    this.commentText = '';
                },

                error: (err) => {

                    console.error(err);
                }

            });

    }

}