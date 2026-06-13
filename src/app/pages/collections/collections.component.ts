import { Component } from '@angular/core';

import { HeaderComponent } from '../../core/components/header/header.component';
import { FooterComponent } from '../../core/components/footer/footer.component';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-collections',
    standalone: true,
    imports: [
        HeaderComponent,
        FooterComponent,
        RouterLink
    ],
    templateUrl: './collections.component.html',
    styleUrl: './collections.component.css'
})
export class CollectionsComponent { }