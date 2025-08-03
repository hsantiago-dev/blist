export interface ShoppingItem {
  id: string;
  name: string;
  quantity: number;
  isCompleted: boolean;
  addedAt: Date;
}

export interface ShoppingList {
  id: string;
  name: string;
  items: ShoppingItem[];
  createdAt: Date;
  updatedAt: Date;
} 