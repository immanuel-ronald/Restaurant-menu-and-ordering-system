import { Component, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { OrderService } from '../services/order.service';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, DatePipe],
  template: `
    <div class="orders-container">
      <h1>Your Orders</h1>
      
      @for (order of orders(); track order.id) {
        <div class="order-card">
          <div class="order-header">
            <div>
              <span class="order-id">#{{ order.id }}</span>
              <span class="order-date">{{ order.date | date:'mediumDate' }}</span>
            </div>
            <span class="order-status" [class]="order.status.toLowerCase()">
              {{ order.status }}
            </span>
          </div>

          <div class="order-items">
            @for (item of order.items; track item.name) {
              <div class="item">
                <span>{{ item.quantity }}x {{ item.name }}</span>
                <span>₹{{ (item.price * item.quantity).toFixed(2) }}</span>
              </div>
            }
          </div>

          <div class="order-footer">
            <span class="total-label">Total Amount</span>
            <span class="total-amount">₹{{ order.total.toFixed(2) }}</span>
          </div>
        </div>
      } @empty {
        <div class="no-orders">
          <p>You haven't placed any orders yet.</p>
        </div>
      }
    </div>
  `,
  styles: [`
    .orders-container {
      max-width: 800px;
      margin: 24px auto;
      padding: 0 16px;
      font-family: 'Roboto', sans-serif;
    }

    h1 {
      color: #1e3a8a;
      font-size: 2em;
      margin-bottom: 24px;
      font-weight: 800;
    }

    .order-card {
      background: white;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 20px;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
      border: 1px solid #f3f4f6;
    }

    .order-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
      padding-bottom: 16px;
      border-bottom: 1px solid #f3f4f6;
    }

    .order-id {
      font-weight: 700;
      color: #1e3a8a;
      font-size: 1.1em;
      margin-right: 12px;
    }

    .order-date {
      color: #6b7280;
      font-size: 0.9em;
    }

    .order-status {
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 0.85em;
      font-weight: 600;
    }

    .order-status.delivered {
      background: #dcfce7;
      color: #166534;
    }

    .order-status.processing {
      background: #fef08a;
      color: #854d0e;
    }

    .order-status.preparing {
      background: #fef08a;
      color: #854d0e;
    }

    .order-items {
      margin-bottom: 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .item {
      display: flex;
      justify-content: space-between;
      color: #4b5563;
      font-size: 0.95em;
    }

    .order-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 16px;
      border-top: 1px dashed #e5e7eb;
    }

    .total-label {
      color: #6b7280;
      font-weight: 500;
    }

    .total-amount {
      font-weight: 800;
      color: #1e3a8a;
      font-size: 1.25em;
    }

    .no-orders {
      text-align: center;
      padding: 48px;
      background: white;
      border-radius: 12px;
      color: #6b7280;
      box-shadow: 0 2px 12px rgba(0,0,0,0.05);
    }
  `]
})
export class OrdersComponent {
  private orderService = inject(OrderService);
  
  orders() {
    return this.orderService.orders$();
  }
}
