import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule, MatIconModule, MatTableModule, MatInputModule],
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
                <input type="number" [value]="item.quantity" (change)="updateQuantity(item.id, $event)" readonly />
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
          <button mat-raised-button color="primary" class="checkout-btn" routerLink="/checkout">
            Proceed to Checkout
          </button>
        </div>
      }
    </div>
  `,
  styles: [`
    .cart-container {
      padding: 24px;
      background: #f8f9fa;
      min-height: 100vh;
    }

    h1 {
      text-align: center;
      color: #1e3a8a;
      margin-bottom: 32px;
      font-size: 2.5em;
    }

    .empty-cart {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 400px;
      color: #1e3a8a;
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
    }

    .empty-cart mat-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      margin-bottom: 16px;
      opacity: 0.8;
      color: #d1d5db;
    }

    .empty-cart p {
      font-size: 1.5em;
      margin: 0;
      color: #4b5563;
    }

    .cart-items {
      max-width: 900px;
      margin: 0 auto 24px;
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
    }

    .cart-item {
      display: grid;
      grid-template-columns: 1fr 100px 120px 100px 50px;
      gap: 16px;
      align-items: center;
      padding: 16px;
      border-bottom: 1px solid #f3f4f6;
    }

    .cart-item:last-child {
      border-bottom: none;
    }

    .item-info h3 {
      margin: 0 0 8px 0;
      color: #1e3a8a;
      font-size: 1.1em;
      font-weight: 600;
    }

    .item-info p {
      margin: 0;
      color: #6b7280;
      font-size: 0.9em;
    }

    .item-price {
      text-align: center;
    }

    .unit-price {
      margin: 0;
      color: #4b5563;
      font-weight: 600;
      font-size: 1.05em;
    }

    .item-quantity {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      border: 1px solid #e5e7eb;
      border-radius: 6px;
      padding: 4px;
    }

    .item-quantity input {
      width: 40px;
      text-align: center;
      border: none;
      font-weight: 700;
      font-size: 1em;
      color: #1e3a8a;
    }

    .item-total {
      text-align: right;
    }

    .item-total p {
      margin: 0;
      color: #1e3a8a;
      font-weight: 700;
      font-size: 1.15em;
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
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
    }

    .summary-row {
      display: flex;
      justify-content: space-between;
      font-size: 1em;
      color: #4b5563;
      margin-bottom: 12px;
      padding-bottom: 12px;
      border-bottom: 1px solid #f3f4f6;
    }

    .summary-total {
      display: flex;
      justify-content: space-between;
      font-size: 1.5em;
      font-weight: 800;
      color: #1e3a8a;
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 2px solid #2563eb;
    }

    .checkout-btn {
      width: 100%;
      padding: 12px;
      font-size: 1.1em;
      background: #1e3a8a !important;
      color: white !important;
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
