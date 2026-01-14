import { Injectable, signal } from '@angular/core';

export interface AdminSettings {
    matchDuration: number;
    difficulty: 'Easy' | 'Normal' | 'Hard';
    soundEffects: boolean;
}

export interface SystemLog {
    time: string;
    event: string;
    user: string;
    status: 'Success' | 'Failed' | 'Warning';
}

@Injectable({
    providedIn: 'root'
})
export class AdminService {
    settings = signal<AdminSettings>({
        matchDuration: 90,
        difficulty: 'Normal',
        soundEffects: true
    });

    logs = signal<SystemLog[]>([
        { time: '10:45 AM', event: 'Match Started', user: 'System', status: 'Success' },
        { time: '10:30 AM', event: 'User Login', user: 'Coach_Mike', status: 'Success' },
        { time: '09:15 AM', event: 'Connection Error', user: 'Guest', status: 'Failed' }
    ]);

    constructor() { }

    updateSettings(newSettings: Partial<AdminSettings>) {
        this.settings.update(current => ({ ...current, ...newSettings }));
        this.addLog('Settings Updated', 'Admin', 'Success');
    }

    addLog(event: string, user: string, status: 'Success' | 'Failed' | 'Warning') {
        const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        this.logs.update(logs => [{ time, event, user, status }, ...logs]);
    }
}
