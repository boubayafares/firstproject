import { Routes } from '@angular/router';

import { AdminComponent } from './admin/admin.component';
import { EntraineurComponent } from './entraineur/entraineur.component';
import { StadiumComponent } from './stadium/stadium.component';
import { PlayerProfileComponent } from './jouer-profile/player-profile.component';

import { LoginComponent } from './auth/login/login.component';
import { SignupComponent } from './auth/signup/signup.component';

import { AdminOverviewComponent } from './admin/components/admin-overview/admin-overview.component';
import { MatchConfigComponent } from './admin/components/match-config/match-config.component';
import { UserManagementComponent } from './admin/components/user-management/user-management.component';
import { AdminSettingsComponent } from './admin/components/admin-settings/admin-settings.component';

export const routes: Routes = [
    { path: '', component: StadiumComponent },
    { path: 'login', component: LoginComponent },
    { path: 'signup', component: SignupComponent },
    {
        path: 'admin',
        component: AdminComponent,
        children: [
            { path: '', redirectTo: 'overview', pathMatch: 'full' },
            { path: 'overview', component: AdminOverviewComponent },
            { path: 'matches', component: MatchConfigComponent },
            { path: 'users', component: UserManagementComponent },
            { path: 'settings', component: AdminSettingsComponent }
        ]
    },
    { path: 'coach', component: EntraineurComponent },
    { path: 'player/:id', component: PlayerProfileComponent },
];
