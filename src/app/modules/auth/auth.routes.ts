import { Route, Routes } from "@angular/router";
import { AuthLayoutComponent } from "../../layouts/auth-layout/auth-layout.component";

export const AUTH_ROUTES : Routes = [
  {path:"",component:AuthLayoutComponent,
children : [
    {path:'',redirectTo:'login',pathMatch:'full'},
    {path : 'register',loadComponent:()=>import('./pages/register/register.component').then((c)=>c.RegisterComponent),title:"Register"},
    {path : 'login',loadComponent:()=>import('./pages/login/login.component').then((c)=>c.LoginComponent),title:"Login"},
    {path : 'forgot-passwor',loadComponent:()=>import('./pages/forgot-password/forgot-password.component').then((c)=>c.ForgotPasswordComponent),title:"ForgotPasswor"},
    {path:'**',
    loadComponent:()=> import('../../shared/components/not-found/not-found.component').then((c)=>c.NotFoundComponent)
    }
]
}
]