import { Injectable, signal } from '@angular/core';

export interface Order {
  id: string;
  date: Date;
  status: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
}

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private orders = signal<Order[]>([]);

  readonly orders$ = this.orders.asReadonly();

  addOrder(order: Order) {
    this.orders.update(current => [order, ...current]);
  }
}
