import { Routes } from '@angular/router';
import { Home } from './component/home/home';
import { NotFound } from './component/not-found/not-found';


export const routes: Routes = [
    {
        path:'',
        component:Home
    },
    {
        path:'chargers',
        loadChildren:()=>import('./chargers/chargers.routes').then(m=>m.chargerRoute)
    },
    {
        path:'**',
        component:NotFound
    }
];
