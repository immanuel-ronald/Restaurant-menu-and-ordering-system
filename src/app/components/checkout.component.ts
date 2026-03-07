import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../services/cart.service';
import { OrderService, Order } from '../services/order.service';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatRadioModule } from '@angular/material/radio';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatButtonModule, MatCardModule, MatIconModule,
    MatInputModule, MatFormFieldModule, MatRadioModule, MatDividerModule
  ],
  template: `
  <div class="checkout-page">

    <!-- HEADER -->
    <div class="checkout-header">
      <h1>🧾 Checkout</h1>
      <p>Almost there! Complete your order below.</p>
    </div>

    <div class="checkout-body">

      <!-- LEFT: Address + Payment -->
      <div class="left-panel">

        <!-- DELIVERY ADDRESS -->
        <div class="section-card">
          <div class="section-title">
            <mat-icon>location_on</mat-icon>
            <span>Delivery Address</span>
          </div>

          <div class="form-group">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Full Name</mat-label>
              <input matInput [(ngModel)]="address.name" placeholder="John Doe" />
              <mat-icon matSuffix>person</mat-icon>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Phone Number</mat-label>
              <input matInput [(ngModel)]="address.phone" placeholder="+91 9999999999" />
              <mat-icon matSuffix>phone</mat-icon>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>House / Flat / Floor</mat-label>
              <input matInput [(ngModel)]="address.line1" placeholder="Flat 4B, Sunrise Apartments" />
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Street / Area</mat-label>
              <input matInput [(ngModel)]="address.line2" placeholder="MG Road, Koramangala" />
            </mat-form-field>

            <div class="row-fields">
              <mat-form-field appearance="outline" class="half-width">
                <mat-label>City</mat-label>
                <input matInput [(ngModel)]="address.city" placeholder="Bengaluru" />
              </mat-form-field>

              <mat-form-field appearance="outline" class="half-width">
                <mat-label>PIN Code</mat-label>
                <input matInput [(ngModel)]="address.pin" placeholder="560001" maxlength="6" />
              </mat-form-field>
            </div>
          </div>
        </div>

        <!-- PAYMENT METHOD -->
        <div class="section-card">
          <div class="section-title">
            <mat-icon>payment</mat-icon>
            <span>Payment Method</span>
          </div>

          <div class="payment-options">

            <label class="payment-option" [class.selected]="paymentMethod() === 'card'" (click)="paymentMethod.set('card')">
              <div class="payment-radio">
                <div class="radio-dot" [class.active]="paymentMethod() === 'card'"></div>
              </div>
              <mat-icon class="pay-icon card">credit_card</mat-icon>
              <div class="pay-label">
                <strong>Credit / Debit Card</strong>
                <span>Visa, Mastercard, RuPay</span>
              </div>
            </label>

            @if (paymentMethod() === 'card') {
              <div class="card-fields">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>Card Number</mat-label>
                  <input matInput [(ngModel)]="card.number" placeholder="1234 5678 9012 3456" maxlength="19" />
                  <mat-icon matSuffix>credit_card</mat-icon>
                </mat-form-field>
                <div class="row-fields">
                  <mat-form-field appearance="outline" class="half-width">
                    <mat-label>Expiry</mat-label>
                    <input matInput [(ngModel)]="card.expiry" placeholder="MM/YY" maxlength="5" />
                  </mat-form-field>
                  <mat-form-field appearance="outline" class="half-width">
                    <mat-label>CVV</mat-label>
                    <input matInput [(ngModel)]="card.cvv" placeholder="•••" maxlength="3" type="password" />
                  </mat-form-field>
                </div>
              </div>
            }

            <label class="payment-option" [class.selected]="paymentMethod() === 'upi'" (click)="paymentMethod.set('upi')">
              <div class="payment-radio">
                <div class="radio-dot" [class.active]="paymentMethod() === 'upi'"></div>
              </div>
              <mat-icon class="pay-icon upi">qr_code</mat-icon>
              <div class="pay-label">
                <strong>UPI</strong>
                <span>GPay, PhonePe, Paytm</span>
              </div>
            </label>

            @if (paymentMethod() === 'upi') {
              <div class="card-fields">
                <mat-form-field appearance="outline" class="full-width">
                  <mat-label>UPI ID</mat-label>
                  <input matInput [(ngModel)]="upiId" placeholder="yourname@upi" />
                  <mat-icon matSuffix>qr_code_2</mat-icon>
                </mat-form-field>
              </div>
            }

            <label class="payment-option" [class.selected]="paymentMethod() === 'cod'" (click)="paymentMethod.set('cod')">
              <div class="payment-radio">
                <div class="radio-dot" [class.active]="paymentMethod() === 'cod'"></div>
              </div>
              <mat-icon class="pay-icon cod">local_atm</mat-icon>
              <div class="pay-label">
                <strong>Cash on Delivery</strong>
                <span>Pay when your order arrives</span>
              </div>
            </label>

          </div>
        </div>

      </div>

      <!-- RIGHT: Order Summary -->
      <div class="right-panel">
        <div class="section-card summary-card">
          <div class="section-title">
            <mat-icon>receipt_long</mat-icon>
            <span>Order Summary</span>
          </div>

          <div class="order-items">
            @for (item of cartItems(); track item.id) {
              <div class="order-item">
                <div class="item-info">
                  <span class="dot" [class.veg]="true"></span>
                  <span class="item-name">{{ item.name }}</span>
                  <span class="item-qty">x{{ item.quantity }}</span>
                </div>
                <span class="item-price">₹{{ (item.price * item.quantity).toFixed(2) }}</span>
              </div>
            }
          </div>

          <mat-divider></mat-divider>

          <div class="bill-details">
            <div class="bill-row">
              <span>Item Total</span>
              <span>₹{{ totalPrice().toFixed(2) }}</span>
            </div>
            <div class="bill-row">
              <span>Delivery Fee</span>
              <span class="free">FREE</span>
            </div>
            <div class="bill-row">
              <span>Taxes & Charges</span>
              <span>₹{{ (totalPrice() * 0.05).toFixed(2) }}</span>
            </div>
          </div>

          <mat-divider></mat-divider>

          <div class="grand-total">
            <span>TO PAY</span>
            <span>₹{{ (totalPrice() * 1.05).toFixed(2) }}</span>
          </div>

          <button
            mat-raised-button
            class="place-order-btn"
            (click)="placeOrder()">
            <mat-icon>check_circle</mat-icon>
            Place Order
          </button>

          @if (showError()) {
            <div class="error-msg">
              <mat-icon>error_outline</mat-icon>
              Please fill in your delivery address before placing the order.
            </div>
          }

        </div>
      </div>

    </div>
  </div>
  `,
  styles: [`
  .checkout-page {
    min-height: 100vh;
    background: #f2f2f2;
    font-family: 'Roboto', sans-serif;
  }

  .checkout-header {
    background: linear-gradient(135deg, #1e3a8a, #2563eb);
    padding: 28px 40px;
    color: white;
  }

  .checkout-header h1 {
    margin: 0;
    font-size: 2em;
    font-weight: 700;
  }

  .checkout-header p {
    margin: 4px 0 0;
    opacity: 0.85;
  }

  .checkout-body {
    display: grid;
    grid-template-columns: 1fr 380px;
    gap: 24px;
    max-width: 1100px;
    margin: 32px auto;
    padding: 0 24px;
  }

  @media (max-width: 900px) {
    .checkout-body {
      grid-template-columns: 1fr;
    }
  }

  .section-card {
    background: white;
    border-radius: 16px;
    padding: 24px;
    margin-bottom: 20px;
    box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  }

  .section-title {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 1.15em;
    font-weight: 700;
    color: #282c3f;
    margin-bottom: 20px;
  }

  .section-title mat-icon {
    color: #2563eb;
  }

  .form-group {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .full-width { width: 100%; }

  .row-fields {
    display: flex;
    gap: 12px;
  }

  .half-width { flex: 1; }

  /* Payment options */
  .payment-options {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .payment-option {
    display: flex;
    align-items: center;
    gap: 14px;
    border: 2px solid #e9e9eb;
    border-radius: 12px;
    padding: 14px 16px;
    cursor: pointer;
    transition: all 0.2s;
  }

  .payment-option.selected {
    border-color: #2563eb;
    background: #eff6ff;
  }

  .payment-radio {
    width: 20px;
    height: 20px;
    border: 2px solid #ccc;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .radio-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: transparent;
    transition: background 0.2s;
  }

  .radio-dot.active {
    background: #2563eb;
  }

  .pay-icon {
    font-size: 28px !important;
    width: 28px !important;
    height: 28px !important;
  }

  .pay-icon.card { color: #1e4ed8; }
  .pay-icon.upi { color: #5b21b6; }
  .pay-icon.cod { color: #15803d; }

  .pay-label {
    display: flex;
    flex-direction: column;
  }

  .pay-label strong {
    font-size: 0.95em;
    color: #282c3f;
  }

  .pay-label span {
    font-size: 0.8em;
    color: #93959f;
  }

  .card-fields {
    padding: 0 8px 8px 44px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  /* Order Summary */
  .summary-card { position: sticky; top: 80px; }

  .order-items {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 16px;
  }

  .order-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.9em;
  }

  .item-info {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .dot {
    width: 12px;
    height: 12px;
    border: 2px solid #15803d;
    border-radius: 2px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .dot::after {
    content: '';
    width: 6px;
    height: 6px;
    background: #15803d;
    border-radius: 50%;
  }

  .item-name { color: #282c3f; font-weight: 500; }
  .item-qty { color: #93959f; font-size: 0.85em; }
  .item-price { font-weight: 600; color: #282c3f; }

  .bill-details {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 16px 0;
  }

  .bill-row {
    display: flex;
    justify-content: space-between;
    font-size: 0.9em;
    color: #535665;
  }

  .free { color: #48c479; font-weight: 600; }

  .grand-total {
    display: flex;
    justify-content: space-between;
    font-size: 1.1em;
    font-weight: 700;
    color: #282c3f;
    margin: 16px 0;
  }

  .place-order-btn {
    width: 100%;
    padding: 14px !important;
    background: #2563eb !important;
    color: white !important;
    font-size: 1em !important;
    font-weight: 700 !important;
    border-radius: 10px !important;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  .error-msg {
    display: flex;
    align-items: center;
    gap: 6px;
    color: #e53935;
    font-size: 0.85em;
    margin-top: 12px;
    padding: 10px;
    background: #fdecea;
    border-radius: 8px;
  }
  `]
})
export class CheckoutComponent {
  private cartService = inject(CartService);
  private orderService = inject(OrderService);
  private router = inject(Router);

  paymentMethod = signal<'card' | 'upi' | 'cod'>('cod');
  showError = signal(false);

  address = {
    name: '', phone: '', line1: '', line2: '', city: '', pin: ''
  };

  card = { number: '', expiry: '', cvv: '' };
  upiId = '';

  cartItems() {
  return this.cartService.cartItems$();
}

totalPrice() {
  return this.cartService.totalPrice();
}

  placeOrder() {
    if (!this.address.name || !this.address.line1 || !this.address.city || !this.address.pin) {
      this.showError.set(true);
      return;
    }
    this.showError.set(false);
    
    // Save to order service
    const orderItems = this.cartItems().map(item => ({
      name: item.name,
      quantity: item.quantity,
      price: item.price
    }));
    
    if (orderItems.length > 0) {
      const newOrder: Order = {
        id: Math.random().toString(36).substring(2, 8).toUpperCase(),
        date: new Date(),
        status: 'Preparing',
        items: orderItems,
        total: this.totalPrice() * 1.05 // Includes 5% tax wrapper
      };
      
      this.orderService.addOrder(newOrder);
    }
    
    this.cartService.clearCart();
    this.router.navigate(['/order-confirmation']);
  }
}