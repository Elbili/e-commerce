import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { AUTH_ROUTES } from './modules/auth/auth.routes';

export const routes: Routes = [
    {path:"",
        loadChildren:()=> import('./modules/auth/auth.routes').then((m)=>m.AUTH_ROUTES)
    },
    {path:"",
    loadChildren:()=> import('./modules/user/user.routes').then((m)=>m.USER_ROUTES)
    }
];
