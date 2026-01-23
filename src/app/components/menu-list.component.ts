import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Food } from '../models/food.model';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-menu-list',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatCardModule, MatIconModule],
  template: `
    <div class="menu-container">
      <h1>Restaurant Menu</h1>
      <div class="menu-grid">
        @for (food of foods; track food.id) {
          <mat-card class="food-card">
            <div class="food-image" [style.background-image]="'url(' + food.image + ')'"></div>
            <mat-card-header>
              <mat-card-title>{{ food.name }}</mat-card-title>
              <mat-card-subtitle class="price">{{ '₹' + food.price.toFixed(2) }}</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p>{{ food.description }}</p>
            </mat-card-content>
            <mat-card-actions>
              <button mat-raised-button color="primary" (click)="addToCart(food)">
                <mat-icon>shopping_cart</mat-icon>
                Add to Cart
              </button>
            </mat-card-actions>
          </mat-card>
        }
      </div>
    </div>
  `,
  styles: [`
    .menu-container {
      padding: 24px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
    }

    h1 {
      text-align: center;
      color: white;
      margin-bottom: 32px;
      font-size: 2.5em;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
    }

    .menu-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 24px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .food-card {
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
      display: flex;
      flex-direction: column;
    }

    .food-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
    }

    .food-image {
      width: 100%;
      height: 200px;
      background-size: cover;
      background-position: center;
      background-color: #e0e0e0;
    }

    mat-card-header {
      padding: 16px;
      border-bottom: 2px solid #667eea;
    }

    mat-card-title {
      font-size: 1.5em;
      color: #333;
      margin: 0;
    }

    .price {
      font-size: 1.3em;
      color: #764ba2;
      font-weight: 700;
      margin-top: 8px;
    }

    mat-card-content {
      padding: 16px;
      flex-grow: 1;
      color: #666;
      font-size: 0.95em;
      line-height: 1.5;
    }

    mat-card-actions {
      padding: 16px;
      border-top: 1px solid #f0f0f0;
    }

    button {
      width: 100%;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MenuListComponent {
  private cartService = inject(CartService);

  foods: Food[] = [
    {
      id: 1,
      name: 'Delicious Burger',
      description: 'Juicy beef patty with lettuce, tomato, and special sauce',
      price: 299.99,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      name: 'Margherita Pizza',
      description: 'Fresh mozzarella, basil, and tomato on crispy dough',
      price: 449.99,
      image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      name: 'Crispy Chicken Wings',
      description: 'Golden fried wings with spicy buffalo sauce',
      price: 349.99,
      image: '/download.jpg'
    }
  ];


  addToCart(food: Food): void {
    this.cartService.addToCart(food);
  }
}
