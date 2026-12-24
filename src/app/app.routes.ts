import { Routes } from '@angular/router';

import { Dashboard } from './components/dashboard/dashboard';
import { AddEmployee } from './components/employee/add-employee/add-employee';
import { EditEmployee } from './components/employee/edit-employee/edit-employee';
import { ViewEmployee } from './components/employee/view-employee/view-employee';
import { Todolist } from './todolist/todolist';
import { SignIn } from './sign-in/sign-in';
import { Header } from './header/header';
import { PageNotFound } from './common-components/page-not-found/page-not-found';
import { SignUp } from './sign-up/sign-up';
import { SelectRole } from './select-role/select-role';

export const routes: Routes = [
    {
        path: '',
        component: SelectRole
    },
    {
        path: ':role/sign-in',
        component: SignIn
    },
    {
        path: ':role/sign-up',
        component: SignUp
    },
    {
        path: ':role',
        data: { roles: ['admin', 'emp', 'hr'] },
        component: Header,
        children: [
            {
                path: 'dashboard',
                component: Dashboard,
                data: { roles: ['admin', 'emp', 'hr'] }
            },
            {
                path: 'add/employee',
                component: AddEmployee,
                data: { roles: ['admin', 'hr'] }
            },
            {
                path: 'view/employee',
                component: ViewEmployee,
                data: { roles: ['admin', 'hr'] }
            },
            {
                path: 'view/employee/:id',
                component: ViewEmployee,
                data: { roles: ['admin', 'emp', 'hr'] }
            },
            {
                path: '',
                redirectTo: 'dashboard',
                pathMatch: 'full'
            }
        ]
    },
    {
        path: '**',
        component: PageNotFound
    }
];