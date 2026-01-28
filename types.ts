export enum Category {
  DANBING = '蛋餅系列',
  TOAST_BURGER = '吐司/漢堡',
  SNACKS = '精選點心',
  DRINKS = '飲料/研磨',
  NOODLES = '鐵板麵'
}

export interface ModifierOption {
  name: string;
  priceDelta: number;
}

export interface ModifierGroup {
  id: string;
  name: string;
  type: 'single' | 'multiple'; // single selection (radio) or multiple (checkbox)
  options: ModifierOption[];
  required: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  modifierGroups?: ModifierGroup[];
}

export interface CartItem extends MenuItem {
  cartId: string; // Unique ID for this specific instance in cart
  selectedModifiers: Record<string, string[]>; // groupId -> optionName[]
  totalPrice: number;
  quantity: number;
}

export interface OrderSummary {
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
}
