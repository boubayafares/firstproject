import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../../services/admin.service';

@Component({
    selector: 'app-admin-overview',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './admin-overview.component.html',
    styleUrl: './admin-overview.component.css'
})
export class AdminOverviewComponent {
    adminService = inject(AdminService);
    logs = this.adminService.logs;
}
