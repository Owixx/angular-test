import { Routes } from '@angular/router';

import { HomeComponent }
    from './pages/home/home.component';

import { MoviesComponent }
    from './pages/movies/movies.component';

import { FavoritesComponent }
    from './pages/favorites/favorites.component';

import { CollectionsComponent }
    from './pages/collections/collections.component';

import { AboutComponent }
    from './pages/about/about.component';

import { LoginComponent }
    from './pages/login/login.component';

import { RegisterComponent }
    from './pages/register/register.component';

import { ProfileComponent }
    from './pages/profile/profile.component';

import { authGuard }
    from './core/guards/auth.guard';

import { MovieDetailsComponent }
    from './pages/movie-details/movie-details.component';

import { CollectionDetailsComponent } from './pages/collection-details/collection-details.component';

export const routes: Routes = [

    {
        path: '',
        component: HomeComponent
    },

    {
        path: 'movies',
        component: MoviesComponent
    },

    {
        path: 'favorites',
        component: FavoritesComponent
    },

    {
        path: 'movie/:id',
        component: MovieDetailsComponent
    },

    {
        path: 'collections',
        component: CollectionsComponent
    },

    {
        path: 'collection/:id',
        component: CollectionDetailsComponent
    },

    {
        path: 'about',
        component: AboutComponent
    },

    {
        path: 'login',
        component: LoginComponent
    },


    {
        path: 'register',
        component: RegisterComponent
    },

    {
        path: 'profile',

        component: ProfileComponent,

        canActivate: [authGuard]
    },

    {
        path: '**',

        redirectTo: ''
    }

];