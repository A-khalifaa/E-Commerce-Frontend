import { Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { Home as LayoutHome } from './layout/home/home';
import { ProductList } from './layout/product-list/product-list';
import { Account } from './layout/account/account';
import { Dashboard } from './dashboard/dashboard';
import { Home } from './dashboard/home/home';
import { Addproduct } from './dashboard/addproduct/addproduct';
import { Editproduct } from './dashboard/editproduct/editproduct';
import { Login } from './login/login';
import { NotFound } from './not-found/not-found';
import { ProductDetails } from './layout/product-details/product-details';
import { ListUser } from './dashboard/list-user/list-user';
import { Orders } from './dashboard/orders/orders';
import { Reports } from './dashboard/reports/reports';
import { authGuard } from './core/guards/auth-guard';
import { adminGuard } from './core/guards/admin-guard';

import { Regist } from './layout/regist/regist';
import { Cart } from './layout/cart/cart';
import { About } from './layout/about/about';
import { Contact } from './layout/contact/contact';
import { Testimonials } from './layout/testimonials/testimonials';
import { Faq } from './layout/faq/faq';
import { TestimonialModeration } from './dashboard/testimonial-moderation/testimonial-moderation';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'home' },

    {path:'',component:Layout,children:[
        {path:'home',component:LayoutHome},
        {path:'products',component:ProductList},

        {path:'products/:slug',component:ProductDetails},
        { path: 'cart', component: Cart },
        { path: 'account', component: Account, canActivate: [authGuard] },
        { path: 'about',component: About},
        { path: 'contact', component: Contact },
        { path: 'faq', component: Faq },
        { path: 'testimonials', component: Testimonials },
        {path: 'auth/register',component: Regist},
        {path: 'auth/login',component: Login},
    ]},
    {path:'dashboard',component:Dashboard, canActivate:[adminGuard],children:[
        {path:'',redirectTo:'overview',pathMatch:'full'},
        {path:'overview',component:Home},
        {path:'products/new',component:Addproduct},
        {path:'products/:id/edit',component:Editproduct},
        {path:'users',component:ListUser},
        {path:'orders',component:Orders},
        {path:'reports',component:Reports},
        {path:'testimonials',component:TestimonialModeration},
    ]},

    // Legacy redirects to preserve old links.
    { path: 'productlist', redirectTo: 'products', pathMatch: 'full' },
    { path: 'productdetails/:slug', redirectTo: 'products/:slug', pathMatch: 'full' },
    { path: 'register', redirectTo: 'auth/register', pathMatch: 'full' },
    { path: 'login', redirectTo: 'auth/login', pathMatch: 'full' },
    { path: 'dashboard/home', redirectTo: 'dashboard/overview', pathMatch: 'full' },
    { path: 'dashboard/addproduct', redirectTo: 'dashboard/products/new', pathMatch: 'full' },
    { path: 'dashboard/editproduct/:id', redirectTo: 'dashboard/products/:id/edit', pathMatch: 'full' },
    { path: 'dashboard/userslist', redirectTo: 'dashboard/users', pathMatch: 'full' },

    {path:'**',component:NotFound}
];
