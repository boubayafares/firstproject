import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-signup',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './signup.component.html',
    styleUrl: './signup.component.css'
})
export class SignupComponent {
    authService = inject(AuthService);
    router = inject(Router);

    onSignup(name: string, email: string, pass: string, role: string) {
        this.authService.signup(name, email, pass, role as any);
        this.router.navigate(['/']);
    }
}
