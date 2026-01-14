import { Component, Input, computed, signal, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Player } from '../stadium/stadium.component';

@Component({
    selector: 'app-jouer',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './jouer.component.html',
    styleUrl: './jouer.component.css'
})
export class JouerComponent {
    player = input.required<Player>();
    is3d = input<boolean>(false);

    constructor(private router: Router) { }

    goToProfile() {
        // Navigate to /player/:id
        this.router.navigate(['/player', this.player().id]);
    }
}
