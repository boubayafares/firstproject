import { Component, input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-avatar',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './avatar.component.html',
    styleUrl: './avatar.component.css'
})
export class AvatarComponent {
    name = input.required<string>();
    size = input<number>(40);
    image = input<string | undefined>(undefined);

    initials = computed(() => {
        const n = this.name().trim();
        if (!n) return '?';
        const parts = n.split(' ');
        if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    });

    color = computed(() => {
        // Generate consistent color from name
        let hash = 0;
        for (let i = 0; i < this.name().length; i++) {
            hash = this.name().charCodeAt(i) + ((hash << 5) - hash);
        }
        const c = (hash & 0x00FFFFFF).toString(16).toUpperCase();
        return '#' + '00000'.substring(0, 6 - c.length) + c;
    });
}
