import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-user-management',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './user-management.component.html',
    styleUrl: './user-management.component.css'
})
export class UserManagementComponent {
    users = [
        { id: 1, name: 'Admin User', role: 'Super Admin', status: 'Active', lastLogin: 'Now' },
        { id: 2, name: 'Coach Mike', role: 'Coach', status: 'Active', lastLogin: '2h ago' },
        { id: 3, name: 'Guest_123', role: 'Viewer', status: 'Inactive', lastLogin: '1d ago' },
        { id: 4, name: 'Analyst_Anna', role: 'Analyst', status: 'Active', lastLogin: '5h ago' },
    ];
}
