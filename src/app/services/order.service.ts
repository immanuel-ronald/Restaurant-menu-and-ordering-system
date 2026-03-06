import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class OrderService {
  async placeOrder(payload: any): Promise<void> {
    // Simple mock: store orders in localStorage and simulate network delay
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const id = (orders.length ? orders[orders.length - 1].id + 1 : 1);
    const order = { id, createdAt: new Date().toISOString(), ...payload };
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    // simulate delay
    await new Promise((resolve) => setTimeout(resolve, 600));
  }
}
