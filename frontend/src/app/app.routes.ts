// import { Routes } from '@angular/router';
// import { authGuard } from './core/guards/auth.guard';
// import { roleGuard } from './core/guards/role.guard';
// import { LoginComponent } from './features/auth/login/login.component';
// import { RegisterComponent } from './features/auth/register/register.component';
// import { DashboardComponent } from './features/dashboard/dashboard.component';
// import { EmployeeListComponent } from './features/employees/employee-list/employee-list.component';
// import { EmployeeAddComponent } from './features/employees/employee-add/employee-add.component';
// import { EmployeeEditComponent } from './features/employees/employee-edit/employee-edit.component';
// import { EmployeeDetailsComponent } from './features/employees/employee-details/employee-details.component';

// export const routes: Routes = [
//   { path: '', redirectTo: 'login', pathMatch: 'full' },
//   { path: 'login', component: LoginComponent },
//   { path: 'register', component: RegisterComponent },
//   {
//     path: 'dashboard',
//     component: DashboardComponent,
//     canActivate: [authGuard],
//   },
//   {
//     path: 'employees',
//     canActivate: [authGuard],
//     children: [
//       { path: '', component: EmployeeListComponent },
//       {
//         path: 'add',
//         component: EmployeeAddComponent,
//         canActivate: [roleGuard],
//       },
//       {
//         path: 'edit/:id',
//         component: EmployeeEditComponent,
//         canActivate: [roleGuard],
//       },
//       { path: 'details/:id', component: EmployeeDetailsComponent },
//     ],
//   },
//   { path: '**', redirectTo: 'login' },
// ];

import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { EmployeeListComponent } from './features/employees/employee-list/employee-list.component';
import { EmployeeAddComponent } from './features/employees/employee-add/employee-add.component';
import { EmployeeEditComponent } from './features/employees/employee-edit/employee-edit.component';
import { EmployeeDetailsComponent } from './features/employees/employee-details/employee-details.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard],
  },
  {
    path: 'employees',
    canActivate: [authGuard],
    children: [
      { path: '', component: EmployeeListComponent },
      {
        path: 'add',
        component: EmployeeAddComponent,
        canActivate: [roleGuard],
      },
      {
        path: 'edit/:id',
        component: EmployeeEditComponent,
        canActivate: [roleGuard],
      },
      { path: ':id', component: EmployeeDetailsComponent },
    ],
  },
  { path: '**', redirectTo: 'login' },
];
