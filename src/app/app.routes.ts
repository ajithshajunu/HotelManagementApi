import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { HotelDashboard } from './components/hotel-dashboard/hotel-dashboard';
import { HotelFormComponent } from './components/hotel-form-component/hotel-form-component';
import { Notfound } from './notfound/notfound';

export const routes: Routes = [
    {path:'',component:Home
    },
    {path:'hoteldashboard',component:HotelDashboard},
    {path:'hotelform',component:HotelFormComponent},
    { path: 'hotelform/:id', component: HotelFormComponent },
    {path:'notfound',component:Notfound},
    {path:'**',component:Notfound}
];
