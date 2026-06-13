export interface Review {

    id?: number;

    movieId: number;

    userId: number;

    username: string;

    rating: number;

    text: string;

    createdAt: string;

    likes: number;

    dislikes: number;

    comments: ReviewComment[];
}

export interface ReviewComment {

    username: string;

    text: string;
}