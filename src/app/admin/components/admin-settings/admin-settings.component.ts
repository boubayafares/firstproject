import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../../services/admin.service';

@Component({
    selector: 'app-admin-settings',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './admin-settings.component.html',
    styleUrl: './admin-settings.component.css'
})
export class AdminSettingsComponent {
    adminService = inject(AdminService);
    settings = this.adminService.settings;

    toggleSound(checked: boolean) {
        this.adminService.updateSettings({ soundEffects: checked });
    }
}
