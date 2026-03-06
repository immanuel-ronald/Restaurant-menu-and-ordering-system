import { inject } from '@angular/core';
import { CartService } from '../services/cart.service';
import { Router } from '@angular/router';

export function cartGuard() {
  const cart = inject(CartService);
  const router = inject(Router);
  return cart.itemCount() > 0 || router.createUrlTree(['/cart']);
}
