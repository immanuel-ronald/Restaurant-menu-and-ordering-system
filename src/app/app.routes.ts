import { Routes } from '@angular/router';
import { MenuListComponent } from './components/menu-list.component';
import { CartComponent } from './components/cart.component';

export const routes: Routes = [
  { path: '', redirectTo: '/menu', pathMatch: 'full' },
  { path: 'menu', component: MenuListComponent },
  { path: 'cart', component: CartComponent }
];
