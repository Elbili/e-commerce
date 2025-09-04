import { Routes } from "@angular/router";
import { UserLayoutComponent } from "../../layouts/user-layout/user-layout.component";
import { HomeComponent } from "./home/home.component";


export const USER_ROUTES : Routes =[
    {path:'',component:UserLayoutComponent,
    children : [
        {path : 'products',loadComponent:()=>import('./products/pages/products/products.component').then((c)=>c.ProductsComponent),title:"Product"},
        { path:"products-details",loadComponent:()=>import('./products/pages/products-details/products-details.component').then((c)=>c.ProductsDetailsComponent),title:"Products-Details"}
    ]
    },
    
]