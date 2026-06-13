import { Component } from '@angular/core';

import {
    FormBuilder,
    Validators,
    FormGroup,
    ReactiveFormsModule
} from '@angular/forms';

import {
    Router,
    RouterLink
} from '@angular/router';

import { HeaderComponent }
    from '../../core/components/header/header.component';

import { FooterComponent }
    from '../../core/components/footer/footer.component';

import { AuthService }
    from '../../core/services/auth.service';

@Component({
    selector: 'app-login',

    standalone: true,

    imports: [
        ReactiveFormsModule,
        RouterLink,
        HeaderComponent,
        FooterComponent
    ],

    templateUrl: './login.component.html',

    styleUrl: './login.component.css'
})
export class LoginComponent {

    loginForm: FormGroup;

    errorMessage = '';

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private router: Router
    ) {

        if (this.authService.isAuthenticated()) {

            this.router.navigate(['/profile']);
        }

        this.loginForm = this.fb.group({

            email: [
                '',
                [
                    Validators.required,
                    Validators.email
                ]
            ],

            password: [
                '',
                [
                    Validators.required,
                    Validators.minLength(6)
                ]
            ]

        });

    }

    onSubmit() {

        if (this.loginForm.invalid) {

            this.errorMessage =
                'Введите корректные данные';

            return;
        }

        this.authService.login(

            this.loginForm.value.email,

            this.loginForm.value.password

        )

            .subscribe(user => {

                if (user) {

                    this.router.navigate(['/profile']);

                } else {

                    this.errorMessage =
                        'Неверный email или пароль';

                }

            });

    }

}