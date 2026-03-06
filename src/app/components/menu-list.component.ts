import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { Food } from '../models/food.model';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-menu-list',
  imports: [CommonModule, MatButtonModule, MatCardModule, MatIconModule, NgOptimizedImage, RouterLink],
  template: `
    <div class="menu-container">
      <h1>THE HILTON — Menu</h1>
      <div *ngIf="categories.length === 0" class="menu-grid">
          @for (food of foods; track food.id) {
          <mat-card class="food-card" [routerLink]="['/menu', food.id]">
            <img [ngSrc]="food.image" width="400" height="200" alt="{{ food.name }}" class="food-image" />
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

      <div *ngIf="categories.length > 0">
        @for (category of categories; track category) {
          <section class="category-section">
            <h2 class="category-title">{{ category }}</h2>
            <div class="menu-grid">
                @for (food of grouped[category]; track food.id) {
                <mat-card class="food-card" [routerLink]="['/menu', food.id]">
                  <img [ngSrc]="food.image" width="400" height="200" alt="{{ food.name }}" class="food-image" />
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
          </section>
        }
      </div>
    </div>
  `,
  styles: [`
    .menu-container {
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
      object-fit: cover;
      background-color: #e0e0e0;
      display: block;
    }

    mat-card-header {
      padding: 16px;
      border-bottom: 2px solid #87CEEB;
    }

    mat-card-title {
      font-size: 1.5em;
      color: #333;
      margin: 0;
    }

    .price {
      font-size: 1.3em;
      color: #0b6fa8;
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
export class MenuListComponent implements OnInit {
  private cartService = inject(CartService);

  foods: Food[] = [];
  grouped: Record<string, Food[]> = {};
  categories: string[] = [];

  async ngOnInit(): Promise<void> {
    try {
      const res = await fetch('/data/menu.json');
      if (res.ok) {
        this.foods = await res.json();
        this.computeGrouping();
        return;
      }
    } catch (e) {
      // ignore and use fallback
    }

    this.foods = [
      { id: 1, name: 'Delicious Burger', description: 'Juicy beef patty with lettuce, tomato, and special sauce', price: 299.99, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=400&fit=crop' },
      { id: 2, name: 'Margherita Pizza', description: 'Fresh mozzarella, basil, and tomato on crispy dough', price: 449.99, image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=800&h=400&fit=crop' },
      { id: 3, name: 'Crispy Chicken Wings', description: 'Golden fried wings with spicy buffalo sauce', price: 349.99, image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&h=400&fit=crop' },
      { id: 4, name: 'Grilled Salmon', description: 'Freshly grilled salmon with lemon butter', price: 599.99, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=400&fit=crop' },
      { id: 5, name: 'Vegan Bowl', description: 'Quinoa, roasted veggies, and tahini dressing', price: 399.99, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=400&fit=crop' },
      { id: 6, name: 'Pancake Stack', description: 'Fluffy pancakes with maple syrup and berries', price: 249.99, image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=800&h=400&fit=crop' },
      { id: 7, name: 'Caesar Salad', description: 'Crisp romaine with parmesan and house dressing', price: 199.99, image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=400&fit=crop' },
      { id: 8, name: 'Chocolate Lava Cake', description: 'Warm chocolate cake with gooey center', price: 199.99, image: 'https://images.unsplash.com/photo-1542831371-d531d36971e6?w=800&h=400&fit=crop' }
    ];

    // compute grouping if items include category
    this.computeGrouping();
  }

  addToCart(food: Food): void {
    this.cartService.addToCart(food);
  }

  private computeGrouping(): void {
    const grouped: Record<string, Food[]> = {};
    for (const f of this.foods) {
      const cat = f.category ?? 'Uncategorized';
      if (!grouped[cat]) grouped[cat] = [];
      grouped[cat].push(f);
    }
    this.grouped = grouped;
    this.categories = Object.keys(grouped);
  }
}
