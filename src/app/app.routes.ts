import { Routes } from '@angular/router';

import { LoginComponent } from './auth/login/login.component';


import { AuthGuard } from './auth/auth.guard';
import { MainComponent } from './layouts/components/main/main/main.component';
import { ListComponent } from './feactures/products/components/list/list.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },

  {
    path: 'main',
    component: MainComponent,
    canActivate: [AuthGuard],
    canActivateChild: [AuthGuard],
    children: [
      { path: 'products', component: ListComponent },
      {
        path: 'providers',
        loadComponent: () =>
          import('../app/feactures/providers/components/list/list-providers/list-providers.component')
            .then(m => m.ListProvidersComponent),
        data: { role: 'Administrador' }  // 🔐 solo admin
      },
      {
        path: 'users',
        loadComponent: () =>
          import('../app/feactures/users/components/list/user-list/user-list.component')
            .then(m => m.UserListComponent),
        data: { role: 'Administrador' }  // 🔐 solo admin
      },
      {
        path: 'stock',
        loadComponent: () =>
          import('../app/feactures/stock/components/list/stock-list/stock-list.component')
            .then(m => m.StockListComponent),
        data: { role: 'Administrador' }  // 🔐 solo admin
      },
      { path: '', redirectTo: 'products', pathMatch: 'full' },
    ],
  },

  { path: '', redirectTo: 'main', pathMatch: 'full' },
  { path: '**', redirectTo: 'main', pathMatch: 'full' },
];

// UserListComponent
// ListProvidersComponent
