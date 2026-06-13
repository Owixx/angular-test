import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
    providedIn: 'root'
})
export class FavoritesService {

    private favoritesSubject =
        new BehaviorSubject<number[]>([]);

    favorites$ = this.favoritesSubject.asObservable();

    constructor(
        private authService: AuthService
    ) {
        this.loadFavorites();
    }

    private getKey(): string {

        const user = this.authService.currentUser;

        return `favorites_${user?.id || 'guest'}`;
    }

    private loadFavorites(): void {

        const ids = JSON.parse(
            localStorage.getItem(this.getKey()) || '[]'
        );

        this.favoritesSubject.next(ids);
    }

    getFavorites(): number[] {
        return this.favoritesSubject.value;
    }

    private save(ids: number[]): void {

        localStorage.setItem(
            this.getKey(),
            JSON.stringify(ids)
        );

        this.favoritesSubject.next(ids);
    }

    toggleFavorite(movieId: number): void {

        const ids = this.getFavorites();

        const index = ids.indexOf(movieId);

        if (index === -1) {
            ids.push(movieId);
        } else {
            ids.splice(index, 1);
        }

        this.save([...ids]);
    }

    isFavorite(movieId: number): boolean {

        return this.getFavorites().includes(movieId);
    }
}