import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { PlayerService } from '../services/player.service';
import { AvatarComponent } from '../avatar/avatar.component';

@Component({
    selector: 'app-player-profile',
    standalone: true,
    imports: [CommonModule, AvatarComponent],
    templateUrl: './player-profile.component.html',
    styleUrl: './player-profile.component.css'
})
export class PlayerProfileComponent implements OnInit {
    playerId = signal<number | null>(null);

    private playerService = inject(PlayerService);

    // Compute player from service based on ID
    player = computed(() => {
        const id = this.playerId();
        if (!id) return null;
        return this.playerService.getPlayer(id) || null;
    });

    constructor(private route: ActivatedRoute) { }

    ngOnInit() {
        this.route.paramMap.subscribe(params => {
            const id = params.get('id');
            if (id) {
                this.playerId.set(Number(id));
            }
        });
    }
}
