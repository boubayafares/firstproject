import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './login.component.html',
    styleUrl: './login.component.css'
})
export class LoginComponent {
    authService = inject(AuthService);
    router = inject(Router);

    error = '';

    onLogin(email: string, pass: string) {
        if (this.authService.login(email, pass)) {
            this.router.navigate(['/']); // Redirect to home/stadium
        } else {
            this.error = 'Invalid credentials';
        }
    }
}
