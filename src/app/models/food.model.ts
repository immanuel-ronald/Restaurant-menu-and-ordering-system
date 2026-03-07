export type MenuCategory =
  | 'starters'
  | 'main'
  | 'curries'
  | 'beverages'
  | 'desserts'
  | 'specials';

export type BadgeType = 'rec' | 'spicy' | 'veg' | 'new' | 'hot' | null;

export interface Food {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: MenuCategory;
  rating: number;
  reviewCount: number;
  badge: BadgeType;
  badgeLabel: string;
  tags: string[];
  ingredients: string[];
  calories: number;
  prepTime: number;
  isAvailable: boolean;
}

export interface CartItem extends Food {
  quantity: number;
}

export interface CategoryMeta {
  key: MenuCategory | 'all';
  label: string;
  icon: string;
  description: string;
}