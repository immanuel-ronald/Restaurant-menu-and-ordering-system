export interface Food {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
}

export interface CartItem extends Food {
  quantity: number;
}
