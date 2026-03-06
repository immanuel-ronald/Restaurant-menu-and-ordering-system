import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CartService } from '../services/cart.service';
import { OrderService } from '../services/order.service';

@Component({
  selector: 'app-order-form',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule, MatSnackBarModule],
  template: `
    <div class="checkout-container">
      <h1>Checkout</h1>
      <form [formGroup]="form" (ngSubmit)="submit()">
        <mat-form-field appearance="fill" class="full">
          <mat-label>Name</mat-label>
          <input matInput formControlName="name" />
          <div *ngIf="form.controls.name.invalid && form.controls.name.touched" class="error">Name is required</div>
        </mat-form-field>

        <mat-form-field appearance="fill" class="full">
          <mat-label>Email</mat-label>
          <input matInput formControlName="email" />
          <div *ngIf="form.controls.email.invalid && form.controls.email.touched" class="error">Valid email required</div>
        </mat-form-field>

        <mat-form-field appearance="fill" class="full">
          <mat-label>Address</mat-label>
          <input matInput formControlName="address" />
          <div *ngIf="form.controls.address.invalid && form.controls.address.touched" class="error">Address is required</div>
        </mat-form-field>

        <mat-form-field appearance="fill" class="full">
          <mat-label>Payment Method</mat-label>
          <mat-select formControlName="payment">
            <mat-option value="card">Card</mat-option>
            <mat-option value="cod">Cash on Delivery</mat-option>
          </mat-select>
        </mat-form-field>

        <div class="order-summary">
          <h3>Order Summary</h3>
          <div *ngFor="let it of cart.cartItems$()"> 
            <div class="row">
              <span>{{ it.name }} x {{ it.quantity }}</span>
              <span>{{ '₹' + (it.price * it.quantity).toFixed(2) }}</span>
            </div>
          </div>
          <div class="total">Total: {{ '₹' + cart.totalPrice() }}</div>
        </div>

        <button mat-raised-button color="primary" class="pay" type="submit" [disabled]="form.invalid">Place Order</button>
      </form>
    </div>
  `,
  styles: [`
    .checkout-container { max-width: 760px; margin: 0 auto; padding: 24px; }
    .full { width: 100%; display: block; margin-bottom: 12px; }
    .error { color: #d32f2f; font-size: 0.85em; margin-top: 6px; }
    .order-summary { background: #fff; padding: 12px; border-radius: 8px; margin: 16px 0; }
    .row { display:flex; justify-content: space-between; padding: 6px 0; }
    .total { font-weight: 700; margin-top: 8px; text-align: right; }
    .pay { width: 100%; padding: 12px; font-size: 1.05em; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OrderFormComponent {
  private fb = inject(FormBuilder);
  cart = inject(CartService);
  private orderService = inject(OrderService);
  private snack = inject(MatSnackBar);
  private router = inject(Router);

  form = this.fb.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    address: ['', [Validators.required]],
    payment: ['card']
  });

  async submit(): Promise<void> {
    if (this.form.invalid) return;
    const payload = {
      customer: this.form.value,
      items: this.cart.cartItems$(),
      total: this.cart.totalPrice()
    };

    try {
      await this.orderService.placeOrder(payload);
      this.snack.open('Order placed successfully!', 'OK', { duration: 3000 });
      this.cart.clearCart();
      this.router.navigate(['/menu']);
    } catch (e) {
      this.snack.open('Failed to place order', 'OK', { duration: 3000 });
    }
  }
}
