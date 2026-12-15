import { Routes } from '@angular/router';

import { Dashboard } from './components/dashboard/dashboard';
import { AddEmployee } from './components/employee/add-employee/add-employee';
import { EditEmployee } from './components/employee/edit-employee/edit-employee';
import { ViewEmployee } from './components/employee/view-employee/view-employee';
import { Todolist } from './todolist/todolist';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
    },
    {
        path: 'dashboard',
        component: Todolist
    },
    {
        path: 'add/employee',
        component: AddEmployee
    },
    {
        path: 'edit/employee',
        component: EditEmployee
    },
    {
        path: 'view/employee',
        component: ViewEmployee
    },
    {
        path: '**',
        redirectTo: 'dashboard'
    }

];