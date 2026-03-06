import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { RouterLink } from '@angular/router';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, MatButtonModule, MatIconModule, MatTableModule, MatInputModule, RouterLink],
  template: `
    <div class="cart-container">
      <h1>Shopping Cart</h1>

      @if (cartService.cartItems$().length === 0) {
        <div class="empty-cart">
          <mat-icon>shopping_cart</mat-icon>
          <p>Your cart is empty</p>
        </div>
      } @else {
        <div class="cart-items">
          @for (item of cartService.cartItems$(); track item.id) {
            <div class="cart-item">
              <div class="item-info">
                <h3>{{ item.name }}</h3>
                <p>{{ item.description }}</p>
              </div>
              <div class="item-price">
                <p class="unit-price">{{ '₹' + item.price.toFixed(2) }}</p>
              </div>
              <div class="item-quantity">
                <button mat-icon-button (click)="decreaseQuantity(item.id)" [disabled]="item.quantity <= 1">
                  <mat-icon>remove</mat-icon>
                </button>
                <input type="number" [value]="item.quantity" (change)="updateQuantity(item.id, $event)" />
                <button mat-icon-button (click)="increaseQuantity(item.id)">
                  <mat-icon>add</mat-icon>
                </button>
              </div>
              <div class="item-total">
                <p>{{ '₹' + (item.price * item.quantity).toFixed(2) }}</p>
              </div>
              <div class="item-actions">
                <button mat-icon-button color="warn" (click)="removeFromCart(item.id)">
                  <mat-icon>delete</mat-icon>
                </button>
              </div>
            </div>
          }
        </div>

        <div class="cart-summary">
          <div class="summary-row">
            <span>Subtotal:</span>
            <span>{{ '₹' + cartService.totalPrice().toFixed(2) }}</span>
          </div>
          <div class="summary-row">
            <span>Items:</span>
            <span>{{ cartService.itemCount() }}</span>
          </div>
          <div class="summary-total">
            <span>Total:</span>
            <span>{{ '₹' + cartService.totalPrice().toFixed(2) }}</span>
          </div>
          <button mat-raised-button color="accent" class="checkout-btn" [routerLink]="['/checkout']" [disabled]="cartService.itemCount() === 0">
            Proceed to Checkout
          </button>
        </div>
      }
    </div>
  `,
  styles: [`
    .cart-container {
      padding: 24px;
      background: linear-gradient(135deg, #e6f7ff 0%, #ffffff 100%);
      min-height: 100vh;
    }

    h1 {
      text-align: center;
      color: #036688;
      margin-bottom: 32px;
      font-size: 2.5em;
    }

    .empty-cart {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 400px;
      color: white;
      background: rgba(255, 255, 255, 0.9);
      border-radius: 12px;
      backdrop-filter: blur(10px);
    }

    .empty-cart mat-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      margin-bottom: 16px;
      opacity: 0.8;
    }

    .empty-cart p {
      font-size: 1.5em;
      margin: 0;
    }

    .cart-items {
      max-width: 900px;
      margin: 0 auto 24px;
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
    }

    .cart-item {
      display: grid;
      grid-template-columns: 1fr 100px 120px 100px 50px;
      gap: 16px;
      align-items: center;
      padding: 16px;
      border-bottom: 1px solid #f0f0f0;
    }

    .cart-item:last-child {
      border-bottom: none;
    }

    .item-info h3 {
      margin: 0 0 8px 0;
      color: #333;
      font-size: 1.1em;
    }

    .item-info p {
      margin: 0;
      color: #999;
      font-size: 0.9em;
    }

    .item-price {
      text-align: center;
    }

    .unit-price {
      margin: 0;
      color: #0b6fa8;
      font-weight: 700;
      font-size: 1.1em;
    }

    .item-quantity {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      border: 1px solid #ddd;
      border-radius: 6px;
      padding: 4px;
    }

    .item-quantity input {
      width: 40px;
      text-align: center;
      border: none;
      font-weight: 700;
      font-size: 1em;
    }

    .item-total {
      text-align: right;
    }

    .item-total p {
      margin: 0;
      color: #87CEEB;
      font-weight: 700;
      font-size: 1.2em;
    }

    .item-actions {
      text-align: center;
    }

    .cart-summary {
      max-width: 900px;
      margin: 0 auto;
      background: white;
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
    }

    .summary-row {
      display: flex;
      justify-content: space-between;
      font-size: 1em;
      color: #666;
      margin-bottom: 12px;
      padding-bottom: 12px;
      border-bottom: 1px solid #f0f0f0;
    }

    .summary-total {
      display: flex;
      justify-content: space-between;
      font-size: 1.5em;
      font-weight: 700;
      color: #0b6fa8;
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 2px solid #87CEEB;
    }

    .checkout-btn {
      width: 100%;
      padding: 12px;
      font-size: 1.1em;
      background: linear-gradient(135deg, #87CEEB 0%, #0b6fa8 100%);
      color: white;
    }

    @media (max-width: 768px) {
      .cart-item {
        grid-template-columns: 1fr;
        gap: 12px;
      }

      .item-quantity {
        width: 100%;
      }

      .item-quantity input {
        flex: 1;
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CartComponent {
  cartService = inject(CartService);

  increaseQuantity(foodId: number): void {
    const item = this.cartService.cartItems$().find((i) => i.id === foodId);
    if (item) {
      this.cartService.updateQuantity(foodId, item.quantity + 1);
    }
  }

  decreaseQuantity(foodId: number): void {
    const item = this.cartService.cartItems$().find((i) => i.id === foodId);
    if (item && item.quantity > 1) {
      this.cartService.updateQuantity(foodId, item.quantity - 1);
    }
  }

  updateQuantity(foodId: number, event: Event): void {
    const input = event.target as HTMLInputElement;
    const quantity = parseInt(input.value, 10);
    if (!isNaN(quantity) && quantity > 0) {
      this.cartService.updateQuantity(foodId, quantity);
    }
  }

  removeFromCart(foodId: number): void {
    this.cartService.removeFromCart(foodId);
  }
}
