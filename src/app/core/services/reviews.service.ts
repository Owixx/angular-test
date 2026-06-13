import { Injectable } from '@angular/core';

import {
    HttpClient
} from '@angular/common/http';

import {
    Observable
} from 'rxjs';

import {
    Review
} from '../../shared/interfaces/review.interface';

@Injectable({
    providedIn: 'root'
})
export class ReviewsService {

    private apiUrl =
        'http://localhost:3000/reviews';

    constructor(
        private http: HttpClient
    ) { }

    getReviews(): Observable<Review[]> {

        return this.http.get<Review[]>(
            this.apiUrl
        );
    }

    getMovieReviews(
        movieId: number
    ): Observable<Review[]> {

        return this.http.get<Review[]>(

            `${this.apiUrl}?movieId=${movieId}`

        );
    }

    addReview(
        review: Review
    ): Observable<Review> {

        return this.http.post<Review>(
            this.apiUrl,
            review
        );
    }

    deleteReview(
        id: number
    ): Observable<any> {

        return this.http.delete(
            `${this.apiUrl}/${id}`
        );
    }

    updateReview(
        id: number,
        review: Review
    ): Observable<Review> {

        return this.http.put<Review>(
            `${this.apiUrl}/${id}`,
            review
        );
    }
}