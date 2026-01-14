import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

export interface User {
    id: number;
    name: string;
    email: string;
    role: 'admin' | 'coach' | 'user';
    token?: string;
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    currentUser = signal<User | null>(this.loadUserFromStorage());

    constructor(private router: Router) { }

    login(email: string, pass: string): boolean {
        // Mock Logic
        if (email && pass) {
            const user: User = {
                id: 1,
                name: 'Demo User',
                email,
                role: email.includes('admin') ? 'admin' : 'coach',
                token: 'mock-jwt-token'
            };
            this.setUser(user);
            return true;
        }
        return false;
    }

    signup(name: string, email: string, pass: string, role: 'admin' | 'coach' | 'user') {
        const user: User = { id: Date.now(), name, email, role, token: 'mock-jwt-token' };
        this.setUser(user);
        return true;
    }

    logout() {
        this.currentUser.set(null);
        localStorage.removeItem('user_session');
        this.router.navigate(['/login']);
    }

    private setUser(user: User) {
        this.currentUser.set(user);
        localStorage.setItem('user_session', JSON.stringify(user));
    }

    private loadUserFromStorage(): User | null {
        const stored = localStorage.getItem('user_session');
        return stored ? JSON.parse(stored) : null;
    }
}
