import { Component, signal, OnDestroy, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JouerComponent } from '../jouer/jouer.component';
import { EquipeComponent } from '../equipe/equipe.component';

export interface Player {
    id: number;
    x: number; // Percentage 0-100
    y: number; // Percentage 0-100
    team: 'home' | 'away';
    number: number;
}

interface Ball {
    x: number;
    y: number;
}

@Component({
    selector: 'app-stadium',
    standalone: true,
    imports: [CommonModule, JouerComponent, EquipeComponent],
    templateUrl: './stadium.component.html',
    styleUrl: './stadium.component.css'
})
export class StadiumComponent implements OnDestroy {
    // State
    players = signal<Player[]>(this.getInitialPositions());
    ball = signal<Ball>({ x: 50, y: 50 });

    // Game State
    isPlaying = signal<boolean>(false);
    is3d = signal<boolean>(false);
    possession = signal<'home' | 'away'>('home');
    homeScore = signal<number>(0);
    awayScore = signal<number>(0);
    lastEvent = signal<string>('');
    ballOwnerId = signal<number | null>(null);
    matchTime = signal<number>(0); // In minutes for simplicity, or seconds

    homePlayers = computed(() => this.players().filter(p => p.team === 'home'));
    awayPlayers = computed(() => this.players().filter(p => p.team === 'away'));

    get formattedTime(): string {
        const m = Math.floor(this.matchTime());
        const s = Math.floor((this.matchTime() - m) * 60);
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }

    private matchInterval: any;

    // Initial formations (Approximate 4-4-2 vs 4-3-3 adjusted for pitch side)
    getInitialPositions(): Player[] {
        const players: Player[] = [];

        // Home Team (Left side, Red) - 4-4-2
        // GK
        players.push({ id: 1, x: 5, y: 50, team: 'home', number: 1 });
        // Defenders
        players.push({ id: 2, x: 20, y: 20, team: 'home', number: 2 });
        players.push({ id: 3, x: 20, y: 40, team: 'home', number: 3 });
        players.push({ id: 4, x: 20, y: 60, team: 'home', number: 4 });
        players.push({ id: 5, x: 20, y: 80, team: 'home', number: 5 });
        // Midfielders
        players.push({ id: 6, x: 45, y: 20, team: 'home', number: 6 });
        players.push({ id: 7, x: 45, y: 40, team: 'home', number: 7 });
        players.push({ id: 8, x: 45, y: 60, team: 'home', number: 8 });
        players.push({ id: 9, x: 45, y: 80, team: 'home', number: 9 });
        // Forwards
        players.push({ id: 10, x: 40, y: 45, team: 'home', number: 10 });
        players.push({ id: 11, x: 40, y: 55, team: 'home', number: 11 });

        // Away Team (Right side, Blue) - 4-3-3
        // GK
        players.push({ id: 12, x: 95, y: 50, team: 'away', number: 1 });
        // Defenders
        players.push({ id: 13, x: 80, y: 20, team: 'away', number: 2 });
        players.push({ id: 14, x: 80, y: 40, team: 'away', number: 3 });
        players.push({ id: 15, x: 80, y: 60, team: 'away', number: 4 });
        players.push({ id: 16, x: 80, y: 80, team: 'away', number: 5 });
        // Midfielders
        players.push({ id: 17, x: 60, y: 30, team: 'away', number: 6 });
        players.push({ id: 18, x: 60, y: 50, team: 'away', number: 7 });
        players.push({ id: 19, x: 60, y: 70, team: 'away', number: 8 });
        // Forwards
        players.push({ id: 20, x: 55, y: 25, team: 'away', number: 9 });
        players.push({ id: 21, x: 55, y: 75, team: 'away', number: 10 });
        players.push({ id: 22, x: 55, y: 50, team: 'away', number: 11 }); // Striker

        return players;
    }

    toggleMatch() {
        if (this.isPlaying()) {
            this.stopMatch();
        } else {
            this.startMatch();
        }
    }

    toggle3d() {
        this.is3d.update(val => !val);
    }

    startMatch() {
        this.isPlaying.set(true);
        // Simulate game loop
        this.matchInterval = setInterval(() => {
            this.simulateStep();
        }, 600); // Slightly slower for clearer passing
    }

    stopMatch() {
        this.isPlaying.set(false);
        clearInterval(this.matchInterval);
    }

    simulateStep() {
        // 1. Move all players slightly (random "breathing" or tactical movement)
        this.players.update(currentPlayers => {
            return currentPlayers.map(p => {
                // Random drift
                let dx = (Math.random() - 0.5) * 3;
                let dy = (Math.random() - 0.5) * 3;

                let newX = p.x + dx;
                let newY = p.y + dy;

                // Keep bounds (allow slightly off pitch for realism or clamp strictly)
                newX = Math.max(2, Math.min(98, newX));
                newY = Math.max(2, Math.min(98, newY));

                return { ...p, x: newX, y: newY };
            });
        });

        // 2. Play Ball Logic
        const currentPossession = this.possession();
        const allPlayers = this.players();

        // Chance to turnover possession (20%)
        if (Math.random() < 0.2) {
            this.possession.set(currentPossession === 'home' ? 'away' : 'home');
        }

        // Find players of current controlling team
        const teamPlayers = allPlayers.filter(p => p.team === this.possession());

        // Pick a random player to "receive" the pass
        // Ideally pass to someone close, but random teammate is okay for basic simulation
        const receiver = teamPlayers[Math.floor(Math.random() * teamPlayers.length)];

        // Move ball to receiver
        if (receiver) {
            this.ball.set({ x: receiver.x, y: receiver.y });
            this.ballOwnerId.set(receiver.id);

            // Scoring Chance
            if (this.possession() === 'home' && receiver.x > 80 && Math.random() < 0.05) {
                this.homeScore.update(s => s + 1);
                this.lastEvent.set(`Goal! Home #${receiver.number}`);
                this.resetKickoff('away');
            } else if (this.possession() === 'away' && receiver.x < 20 && Math.random() < 0.05) {
                this.awayScore.update(s => s + 1);
                this.lastEvent.set(`Goal! Away #${receiver.number}`);
                this.resetKickoff('home');
            }
        }

        // Increment Time (e.g. 1 minute every 10 ticks, or just 0.5 min per tick)
        this.matchTime.update(t => t + 0.5);
        if (this.matchTime() >= 90) {
            this.stopMatch();
            this.lastEvent.set('Full Time!');
        }
    }

    resetKickoff(startingTeam: 'home' | 'away') {
        this.stopMatch();
        this.players.set(this.getInitialPositions());
        this.ball.set({ x: 50, y: 50 });
        this.possession.set(startingTeam);
        setTimeout(() => this.startMatch(), 2000);
    }

    ngOnDestroy() {
        this.stopMatch();
    }
}
