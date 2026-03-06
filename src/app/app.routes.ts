import { Routes } from '@angular/router';
import { MenuListComponent } from './components/menu-list.component';
import { CartComponent } from './components/cart.component';
import { MenuDetailComponent } from './components/menu-detail.component';
import { OrderFormComponent } from './components/order-form.component';
import { cartGuard } from './guards/cart.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/menu', pathMatch: 'full' },
  { path: 'menu', component: MenuListComponent },
  { path: 'menu/:id', component: MenuDetailComponent },
  { path: 'cart', component: CartComponent },
  { path: 'checkout', component: OrderFormComponent, canActivate: [cartGuard] }
];
