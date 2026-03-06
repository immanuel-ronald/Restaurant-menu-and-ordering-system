import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Food } from '../models/food.model';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-menu-detail',
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule, NgOptimizedImage],
  template: `
    <div class="detail-container" *ngIf="food">
      <mat-card class="detail-card">
        <img [ngSrc]="food.image" width="800" height="400" alt="{{ food.name }}" class="detail-image" />
        <mat-card-header>
          <mat-card-title>{{ food.name }}</mat-card-title>
          <mat-card-subtitle class="price">{{ '₹' + food.price.toFixed(2) }}</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <p>{{ food.description }}</p>
        </mat-card-content>
        <mat-card-actions>
          <button mat-raised-button color="primary" (click)="addToCart()">
            <mat-icon>shopping_cart</mat-icon>
            Add to Cart
          </button>
          <a routerLink="/menu" class="back-link">← Back to Menu</a>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
    .detail-container { max-width: 900px; margin: 0 auto; padding: 24px; }
    .detail-card { display: block; }
    .detail-image { width: 100%; height: 360px; object-fit: cover; border-radius: 6px; }
    .price { color: #0b6fa8; font-weight: 700; }
    .back-link { margin-left: 16px; color: #036688; text-decoration: none; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MenuDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private cart = inject(CartService);

  food: Food | undefined;

  async ngOnInit(): Promise<void> {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    try {
      const res = await fetch('/data/menu.json');
      if (res.ok) {
        const items: Food[] = await res.json();
        this.food = items.find(i => i.id === id);
        return;
      }
    } catch (e) {
      // fallback
    }

    // fallback static
    const fallback: Food[] = [
      { id: 1, name: 'Spring Rolls', description: 'Crispy vegetable spring rolls', price: 149, image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&h=400&fit=crop' }
    ];
    this.food = fallback.find(i => i.id === id);
  }

  addToCart(): void {
    if (this.food) this.cart.addToCart(this.food);
  }
}
