import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { RouterLink } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';

import { HeaderComponent } from '../../core/components/header/header.component';
import { FooterComponent } from '../../core/components/footer/footer.component';

import { CollectionService } from '../../core/services/collection.service';
import { MovieService } from '../../core/services/movie.service';

@Component({
    selector: 'app-collection-details',
    standalone: true,
    imports: [
        CommonModule,
        HeaderComponent,
        FooterComponent,
        RouterLink
    ],
    templateUrl: './collection-details.component.html',
    styleUrl: './collection-details.component.css'
})
export class CollectionDetailsComponent implements OnInit {

    collection: any = null;
    movies: any[] = [];

    constructor(
        private route: ActivatedRoute,
        private collectionService: CollectionService,
        private movieService: MovieService,
        private cdr: ChangeDetectorRef
    ) { }

    ngOnInit(): void {

        console.log('COLLECTION DETAILS INIT');

        const id = Number(this.route.snapshot.paramMap.get('id'));

        console.log('COLLECTION ID:', id);

        this.collectionService.getCollectionById(id).subscribe({

            next: (collection) => {

                console.log('COLLECTION LOADED:', collection);

                this.collection = collection;

                this.movieService.getMovies().subscribe({

                    next: (allMovies) => {

                        console.log('ALL MOVIES:', allMovies);

                        console.log('MOVIE IDS:', collection.movieIds);

                        this.movies = allMovies.filter(movie =>
                            collection.movieIds.includes(+movie.id)
                        );

                        this.cdr.detectChanges();
                    },

                    error: (err) => {
                        console.error('MOVIES ERROR:', err);
                    }

                });

            },

            error: (err) => {
                console.error('COLLECTION ERROR:', err);
            }

        });
    }
}