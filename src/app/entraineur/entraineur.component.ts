import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-entraineur',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './entraineur.component.html',
    styleUrl: './entraineur.component.css'
})
export class EntraineurComponent {
    players = [
        { number: 1, name: "Neuer", pos: "GK", fit: true },
        { number: 4, name: "Ramos", pos: "DEF", fit: true },
        { number: 5, name: "Van Dijk", pos: "DEF", fit: true },
        { number: 10, name: "Messi", pos: "FWD", fit: true },
        { number: 7, name: "Ronaldo", pos: "FWD", fit: true },
        { number: 6, name: "Pogba", pos: "MID", fit: false }, // Injured
        { number: 11, name: "Neymar", pos: "FWD", fit: true },
        { number: 8, name: "Kroos", pos: "MID", fit: true },
        { number: 8, name: "Kroos", pos: "MID", fit: true },
    ];

    // Settings State
    trainingIntensity = 7;
    autoSubs = true;

    saveSettings(intensity: string, autoSubs: boolean) {
        this.trainingIntensity = Number(intensity);
        this.autoSubs = autoSubs;
        alert('Team Settings Updated!');
    }
}
