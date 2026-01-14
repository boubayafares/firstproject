import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Coach {
    id: number;
    name: string;
    team: 'home' | 'away';
    level: string;
    style: string;
    imageUrl?: string;
    winRate: string;
}

@Injectable({
    providedIn: 'root'
})
export class CoachService {
    coaches = signal<Coach[]>([]);

    homeCoach = computed(() => this.coaches().find(c => c.team === 'home'));
    awayCoach = computed(() => this.coaches().find(c => c.team === 'away'));

    constructor(private http: HttpClient) {
        this.loadCoaches();
    }

    private loadCoaches() {
        this.http.get<Coach[]>('assets/coach.json').subscribe({
            next: (data) => this.coaches.set(data),
            error: (err) => console.error('Failed to load coach.json', err)
        });
    }

    getCoach(id: number): Coach | undefined {
        return this.coaches().find(c => c.id === id);
    }
}
