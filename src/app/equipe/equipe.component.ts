import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JouerComponent } from '../jouer/jouer.component';
import { Player } from '../stadium/stadium.component';

@Component({
    selector: 'app-equipe',
    standalone: true,
    imports: [CommonModule, JouerComponent],
    templateUrl: './equipe.component.html',
    styleUrl: './equipe.component.css'
})
export class EquipeComponent {
    players = input.required<Player[]>();
    is3d = input<boolean>(false);
}
