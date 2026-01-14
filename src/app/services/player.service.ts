import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface PlayerStats {
    pace: number;
    shooting: number;
    passing: number;
    dribbling: number;
    defense: number;
    physical: number;
}

export interface Player {
    id: number;
    name: string;
    number: number;
    team: 'home' | 'away';
    position: string; // 'GK', 'DEF', 'MID', 'FWD'
    imageUrl?: string;
    x: number;
    y: number;
    stats: PlayerStats;
}

@Injectable({
    providedIn: 'root'
})
export class PlayerService {
    // Centralized signal for all players
    players = signal<Player[]>(this.initializeRandomPlayers());

    homePlayers = computed(() => this.players().filter(p => p.team === 'home'));
    awayPlayers = computed(() => this.players().filter(p => p.team === 'away'));

    constructor(private http: HttpClient) {
        this.loadPlayers();
    }

    loadPlayers() {
        this.http.get<any[]>('assets/player.json').subscribe({
            next: (data) => {
                const currentPlayers = this.players();
                const updatedPlayers = currentPlayers.map(p => {
                    // Determine if this random player should map to a real player from JSON
                    // Mapping logic: Map Home #10 to real Home #10, etc.
                    const match = data.find(d => d.number === p.number && d.team === p.team);
                    if (match) {
                        return { ...p, ...match, stats: match.stats || p.stats };
                    }
                    return p;
                });
                this.players.set(updatedPlayers);
            },
            error: (err) => console.error('Failed to load player.json', err)
        });
    }

    getPlayer(id: number): Player | undefined {
        return this.players().find(p => p.id === Number(id));
    }

    updatePlayer(updatedPlayer: Player) {
        this.players.update(list => list.map(p => p.id === updatedPlayer.id ? updatedPlayer : p));
    }

    private initializeRandomPlayers(): Player[] {
        const players: Player[] = [];
        const roles = ['GK', 'DEF', 'DEF', 'DEF', 'DEF', 'MID', 'MID', 'MID', 'FWD', 'FWD', 'FWD'];

        // Home Team (Red)
        for (let i = 0; i < 11; i++) {
            players.push({
                id: i + 1, // IDs 1-11
                name: `Home Player ${i + 1}`,
                number: i + 1,
                team: 'home',
                position: roles[i],
                x: this.getInitialX('home', roles[i], i),
                y: this.getInitialY(i),
                stats: this.generateRandomStats(roles[i])
            });
        }

        // Away Team (Blue)
        for (let i = 0; i < 11; i++) {
            players.push({
                id: i + 12, // IDs 12-22
                name: `Away Player ${i + 1}`,
                number: i + 1,
                team: 'away',
                position: roles[i],
                x: this.getInitialX('away', roles[i], i),
                y: this.getInitialY(i),
                stats: this.generateRandomStats(roles[i])
            });
        }
        return players;
    }

    private generateRandomStats(pos: string): PlayerStats {
        return {
            pace: 50 + Math.floor(Math.random() * 40),
            shooting: pos === 'FWD' ? 70 + Math.floor(Math.random() * 25) : 40 + Math.floor(Math.random() * 40),
            passing: pos === 'MID' ? 70 + Math.floor(Math.random() * 25) : 50 + Math.floor(Math.random() * 30),
            dribbling: pos === 'FWD' || pos === 'MID' ? 60 + Math.floor(Math.random() * 30) : 40 + Math.floor(Math.random() * 30),
            defense: pos === 'DEF' ? 70 + Math.floor(Math.random() * 25) : 30 + Math.floor(Math.random() * 40),
            physical: 50 + Math.floor(Math.random() * 40)
        };
    }

    private getInitialX(team: 'home' | 'away', pos: string, index: number): number {
        let base = 0;
        if (team === 'home') {
            if (pos === 'GK') base = 5;
            else if (pos === 'DEF') base = 20;
            else if (pos === 'MID') base = 35;
            else base = 48; // FWD
        } else {
            if (pos === 'GK') base = 95;
            else if (pos === 'DEF') base = 80;
            else if (pos === 'MID') base = 65;
            else base = 52; // FWD
        }
        return base;
    }

    private getInitialY(index: number): number {
        return 10 + (index * 7);
    }
}
