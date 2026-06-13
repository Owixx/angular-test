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

import { HttpClient }
    from '@angular/common/http';

import { HeaderComponent }
    from '../../core/components/header/header.component';

import { FooterComponent }
    from '../../core/components/footer/footer.component';

import { AuthService }
    from '../../core/services/auth.service';

@Component({
    selector: 'app-register',

    standalone: true,

    imports: [
        ReactiveFormsModule,
        RouterLink,
        HeaderComponent,
        FooterComponent
    ],

    templateUrl: './register.component.html',

    styleUrl: './register.component.css'
})
export class RegisterComponent {

    registerForm: FormGroup;

    successMessage = '';

    errorMessage = '';

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private router: Router,
        private http: HttpClient
    ) {

        if (this.authService.isAuthenticated()) {

            this.router.navigate(['/profile']);
        }

        this.registerForm = this.fb.group({

            username: [
                '',
                [
                    Validators.required,
                    Validators.minLength(3)
                ]
            ],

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

        if (this.registerForm.invalid) {

            this.errorMessage =
                'Заполните поля корректно';

            return;
        }

        const email =
            this.registerForm.value.email;

        this.http

            .get<any[]>(
                `http://localhost:3000/users?email=${email}`
            )

            .subscribe(users => {

                if (users.length > 0) {

                    this.errorMessage =
                        'Пользователь уже существует';

                    return;
                }

                this.authService.register({

                    username:
                        this.registerForm.value.username,

                    email:
                        this.registerForm.value.email,

                    password:
                        this.registerForm.value.password

                })

                    .subscribe(() => {

                        this.successMessage =
                            'Регистрация успешна';

                        this.errorMessage = '';

                        this.registerForm.reset();

                        setTimeout(() => {

                            this.router.navigate(['/login']);

                        }, 1000);

                    });

            });

    }

}