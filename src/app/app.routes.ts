import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Home } from './home/home';
import { Register } from './register/register';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Recipes } from './recipes/recipes';
import { Viewrecipe } from './viewrecipe/viewrecipe';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [

    {
        path:'admin',
        canActivate:[authGuard],
        loadChildren:()=>import('./admin/admin-module').then((m)=>m.AdminModule)
    },

    {
        path: "", component: Home, title: "Home"
    },
    {
        path: 'login', component: Login, title: 'Login'
    },
    {
        path: 'register', component: Register, title: 'Register'
    },
    {
        path: 'About', component: About, title: 'About'
    },
    {
        path: 'contact', component: Contact, title: 'Contact'
    },
    {
        path: 'recipes', component: Recipes, title: 'Recipes'
    },
    {
        path:'view/:id/recipe',component:Viewrecipe,title:"View Recipe"
    }

];
