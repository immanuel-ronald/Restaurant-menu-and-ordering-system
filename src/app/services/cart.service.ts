import { Injectable, signal, computed } from '@angular/core';
import { CartItem, Food } from '../models/food.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems = signal<CartItem[]>([]);

  cartItems$ = this.cartItems.asReadonly();

  totalPrice = computed(() => {
    return this.cartItems().reduce((sum, item) => sum + item.price * item.quantity, 0);
  });

  itemCount = computed(() => {
    return this.cartItems().reduce((sum, item) => sum + item.quantity, 0);
  });

  addToCart(food: Food): void {
    const items = this.cartItems();
    const existingItem = items.find(item => item.id === food.id);

    if (existingItem) {
      this.cartItems.update(current =>
        current.map(item =>
          item.id === food.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      this.cartItems.update(current => [...current, { ...food, quantity: 1 }]);
    }
  }

  removeFromCart(foodId: number): void {
    this.cartItems.update(current => current.filter(item => item.id !== foodId));
  }

  updateQuantity(foodId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(foodId);
      return;
    }
    this.cartItems.update(current =>
      current.map(item =>
        item.id === foodId ? { ...item, quantity } : item
      )
    );
  }

  clearCart(): void {
    this.cartItems.set([]);
  }
}
