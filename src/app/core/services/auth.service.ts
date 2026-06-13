import { Injectable } from '@angular/core';

import { HttpClient }
    from '@angular/common/http';

import { Observable }
    from 'rxjs';

import { map }
    from 'rxjs/operators';

import { User }
    from '../../shared/interfaces/user.interface';

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    private apiUrl =
        'http://localhost:3000/users';

    currentUser: User | null = null;

    constructor(
        private http: HttpClient
    ) {

        const savedUser =
            localStorage.getItem('currentUser');

        if (savedUser) {

            this.currentUser =
                JSON.parse(savedUser);
        }

    }

    register(user: User): Observable<User> {

        return this.http.post<User>(
            this.apiUrl,
            user
        );

    }

    login(
        email: string,
        password: string
    ): Observable<User | null> {

        return this.http
            .get<User[]>(
                `${this.apiUrl}?email=${email}`
            )

            .pipe(

                map(users => {

                    const user = users.find(
                        u => u.password === password
                    );

                    if (user) {

                        this.currentUser = user;

                        localStorage.setItem(
                            'currentUser',
                            JSON.stringify(user)
                        );

                        return user;
                    }

                    return null;

                })

            );

    }

    logout() {

        this.currentUser = null;

        localStorage.removeItem(
            'currentUser'
        );

    }

    isAuthenticated(): boolean {

        return this.currentUser !== null;

    }

}