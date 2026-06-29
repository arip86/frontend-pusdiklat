import { Routes } from '@angular/router';
import { Main } from './components/main/main';
import { CustomerComponent } from './pages/customer/customer';
import { Dashboard } from './pages/dashboard/dashboard';


import { LeadsComponent } from './pages/leads/leads';
import { Login } from './pages/auth/login/login';
import { guestGuard } from './guards/guest_guards';
import { authGuard } from './guards/auth_guards';
import { Register } from './pages/auth/register/register';
import { DealsComponent } from './pages/deals/deals';

export const routes: Routes = [

    // {path: 'login', component: Login},
    //guest/user yang belum login hanya bisa akses halaman ini 
    {path: 'login', component: Login, canActivate: [guestGuard]},
    {path: 'register', component: Register, canActivate: [guestGuard]},
        {
        path: '',
        component: Main, //menggunakan main sebagai layout dasar
        canActivate: [authGuard],
        canActivateChild: [authGuard],
        children: [
            {path: 'customers', component: CustomerComponent}, //url customers
            {path: 'leads', component: LeadsComponent},
            {path: 'deals', component: DealsComponent},
            {path: 'dashboard', component: Dashboard},
            {path: '', redirectTo: 'dashboard', pathMatch: 'full'}
        ]
    },
    {path: '**', redirectTo: 'login'}
];

