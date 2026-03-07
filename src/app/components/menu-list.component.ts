import {
  Component,
  ChangeDetectionStrategy,
  inject,
  signal,
  computed,
  OnInit
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Food, CategoryMeta, MenuCategory } from '../models/food.model';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-menu-list',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],

template:`
<div class="menu-wrapper">

  <!-- HEADER -->
  <div class="page-header">
    <div class="header-overlay"></div>
    <div class="header-content">
      <p class="header-eyebrow">EST. 1919</p>
      <h1 class="header-title">THE HILTON</h1>
      <p class="header-tagline">Online Menu and Orders</p>
    </div>
  </div>

  <!-- CATEGORY TABS -->
  <div class="category-tabs">
    @for (cat of categories; track cat.key) {
      <button
        class="cat-tab"
        [class.active]="activeCategory() === cat.key"
        (click)="setCategory(cat.key)">
        {{cat.label}}
      </button>
    }
  </div>

  <!-- CONTENT -->
  <div class="menu-content">
    <!-- LOADING -->
    @if (loading()) {
      <div class="loading-state">
        <mat-spinner diameter="48"></mat-spinner>
      </div>
    } @else {
      <!-- MENU LIST -->
      <div class="menu-list">
        @for (food of filteredFoods(); track food.id) {
          <div class="food-row">
            <div class="food-details">
              <div class="veg-badge">
                <div class="dot"></div>
              </div>
              <h3 class="food-name">{{food.name}}</h3>
              <div class="food-price">₹{{food.price}}</div>
              
              <div class="food-rating">
                <mat-icon class="star-icon">star</mat-icon>
                <span>{{food.rating}}</span>
              </div>
              
              <p class="food-desc">{{food.description}}</p>
            </div>
            
            <div class="food-image-wrapper">
              <img class="food-image" [src]="food.image" [alt]="food.name" />
              <button class="add-button" (click)="addToCart(food)">
                ADD
              </button>
            </div>
          </div>
        }
      </div>
    }
  </div>

</div>
`,

styles:[`
/* PAGE BACKGROUND */
.menu-wrapper {
  min-height: 100vh;
  background: #f8f9fa;
  font-family: 'Roboto', sans-serif;
}

/* HEADER */
.page-header {
  position: relative;
  height: 240px;
  background: url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80') center/cover no-repeat;
  display: flex;
  justify-content: center;
  align-items: center;
}

.header-overlay {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: rgba(30, 58, 138, 0.75); /* Deep blue overlay instead of black */
}

.header-content {
  position: relative;
  text-align: center;
  color: white;
  z-index: 2;
}

.header-eyebrow {
  letter-spacing: 4px;
  font-size: 13px;
  opacity: 0.9;
  text-transform: uppercase;
}

.header-title {
  font-size: 48px;
  font-weight: 800;
  margin: 10px 0;
  letter-spacing: 2px;
}

.header-tagline {
  font-size: 16px;
  opacity: 0.9;
}

/* CATEGORY TABS */
.category-tabs {
  display: flex;
  justify-content: flex-start;
  gap: 12px;
  background: white;
  padding: 16px 24px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  position: sticky;
  top: 60px; /* Below navbar */
  z-index: 50;
  overflow-x: auto;
  white-space: nowrap;
}

.category-tabs::-webkit-scrollbar {
  display: none;
}

.cat-tab {
  border: 1px solid #e5e7eb;
  background: white;
  color: #4b5563;
  border-radius: 24px;
  padding: 8px 20px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.9em;
  transition: all 0.2s;
}

.cat-tab:hover {
  background: #f3f4f6;
}

.cat-tab.active {
  background: #eff6ff;
  color: #2563eb;
  border-color: #bfdbfe;
}

/* CONTENT LAYOUT */
.menu-content {
  max-width: 800px;
  margin: 24px auto;
  padding: 0 16px;
}

/* LOADING */
.loading-state {
  display: flex;
  justify-content: center;
  margin-top: 60px;
}

/* LIST VIEW */
.menu-list {
  display: flex;
  flex-direction: column;
  background: white;
  border-radius: 16px;
  padding: 16px 24px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.04);
}

/* FOOD ROW */
.food-row {
  display: flex;
  justify-content: space-between;
  padding: 24px 0;
  border-bottom: 1px solid #f3f4f6;
  gap: 24px;
}

.food-row:last-child {
  border-bottom: none;
}

/* FOOD DETAILS */
.food-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.veg-badge {
  width: 14px;
  height: 14px;
  border: 1px solid #16a34a;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 2px;
  margin-bottom: 4px;
}

.veg-badge .dot {
  width: 8px;
  height: 8px;
  background: #16a34a;
  border-radius: 50%;
}

.food-name {
  margin: 0;
  font-size: 1.25em;
  color: #1f2937;
  font-weight: 700;
}

.food-price {
  font-size: 1.1em;
  font-weight: 600;
  color: #374151;
}

.food-rating {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: #16a34a;
  font-weight: 700;
  font-size: 0.9em;
}

.star-icon {
  font-size: 16px !important;
  width: 16px !important;
  height: 16px !important;
}

.food-desc {
  margin: 8px 0 0 0;
  font-size: 0.9em;
  color: #6b7280;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* FOOD IMAGE & BUTTON */
.food-image-wrapper {
  position: relative;
  width: 130px;
  height: 130px;
  flex-shrink: 0;
}

.food-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.08);
}

.add-button {
  position: absolute;
  bottom: -14px;
  left: 50%;
  transform: translateX(-50%);
  background: white;
  color: #1e3a8a;
  border: 1px solid #bfdbfe;
  font-weight: 800;
  font-size: 0.95em;
  padding: 8px 24px;
  border-radius: 8px;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  transition: all 0.2s;
  letter-spacing: 0.5px;
}

.add-button:hover {
  background: #eff6ff;
  box-shadow: 0 6px 16px rgba(0,0,0,0.15);
}

.add-button:active {
  transform: translateX(-50%) scale(0.95);
}

@media (max-width: 600px) {
  .food-row {
    flex-direction: column-reverse;
  }
  .food-image-wrapper {
    width: 100%;
    height: 180px;
    margin-bottom: 24px;
  }
  .add-button {
    bottom: -16px;
  }
}
`],

changeDetection: ChangeDetectionStrategy.OnPush
})
export class MenuListComponent implements OnInit{

private http = inject(HttpClient);
private cartService = inject(CartService);

private allFoods = signal<Food[]>([]);
loading = signal(true);

activeCategory = signal<MenuCategory | 'all'>('all');

filteredFoods = computed(() => {

const cat = this.activeCategory();
let list = this.allFoods().filter(f => f.isAvailable);

if(cat !== 'all'){
list = list.filter(f => f.category === cat);
}

return list;

});


categories: CategoryMeta[] = [

{ key:'all',label:'ALL',icon:'restaurant_menu',description:'' },

{ key:'starters',label:'STARTERS',icon:'soup_kitchen',description:'' },

{ key:'main',label:'MAIN',icon:'dinner_dining',description:'' },

{ key:'curries',label:'CURRIES',icon:'local_fire_department',description:'' },

{ key:'beverages',label:'DRINKS',icon:'local_bar',description:'' },

{ key:'desserts',label:'DESSERTS',icon:'cake',description:'' },

{ key:'specials',label:'SPECIALS',icon:'star',description:'' }

];


ngOnInit(){

this.http
.get<{menuItems:Food[]}>('assets/data/menu.json')
.subscribe({

next:data=>{
this.allFoods.set(data.menuItems);
this.loading.set(false);
},

error:()=>{
console.error('Failed to load menu.json');
this.loading.set(false);
}

});

}


setCategory(key:MenuCategory | 'all'){
this.activeCategory.set(key);
}


addToCart(food:Food){
this.cartService.addToCart(food);
}


getStarArr(rating:number){
return Array.from({length:Math.round(rating)});
}

}