import { Routes } from '@angular/router';

import { List } from './list/list';
import { Detail } from './detail/detail';
import { Form } from './form/form';

export const chargerRoute: Routes = [
    {
        path:'',
       component:List
    },
    {
        path:'new',
        component:Form
    },
    {
        path:':id',
        component:Detail
    }
    
];