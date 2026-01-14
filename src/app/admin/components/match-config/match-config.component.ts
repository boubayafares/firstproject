import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../../services/admin.service';

@Component({
    selector: 'app-match-config',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './match-config.component.html',
    styleUrl: './match-config.component.css'
})
export class MatchConfigComponent {
    adminService = inject(AdminService);
    settings = this.adminService.settings;

    saveConfig(duration: string, difficulty: string) {
        this.adminService.updateSettings({
            matchDuration: Number(duration),
            difficulty: difficulty as any
        });
        alert('Match Configuration Updated!');
    }
}
