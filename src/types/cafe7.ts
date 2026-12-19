// CAFE 7 - Digital Menu & Ordering System Types

export type MenuCategoryType = 'savories' | 'beverages' | 'desserts' | 'burgers';

export type VegType = boolean; // true = Veg, false = Non-Veg

export interface CustomizationOption {
  id: string;
  name: string;
  price: number;
}

export interface CustomizationGroup {
  id: string;
  name: string;
  required?: boolean;
  maxSelect?: number;
  options: CustomizationOption[];
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryType; // 'burgers' | 'beverages'
  subCategory: string; // e.g. 'Chicken Crunch', 'Gourmet Grilled', 'Hot Coffee', 'Mojitos', etc.
  subCategoryId: string;
  price: number;
  description: string;
  isVeg: boolean;
  image: string;
  badge?: string; // e.g. 'Popular', "Chef's Special", 'Bestseller'
  isSpicy?: boolean;
  isAvailable: boolean;
  customizationGroups?: CustomizationGroup[];
  createdAt?: string;
  updatedAt?: string;
}

export interface SelectedCustomization {
  groupId: string;
  groupName: string;
  optionId: string;
  optionName: string;
  price: number;
}

export interface CartItem {
  cartItemId: string; // unique hash of productId + customizations
  product: MenuItem;
  quantity: number;
  selectedOptions: SelectedCustomization[];
  specialInstructions?: string;
  unitPrice: number; // base price + selected options
  totalPrice: number; // unitPrice * quantity
}

export type OrderType = 'dine-in' | 'takeaway';

export type OrderStatus =
  | 'pending'
  | 'accepted'
  | 'preparing'
  | 'ready'
  | 'completed'
  | 'cancelled';

export interface OrderItem {
  productId: string;
  name: string;
  category: MenuCategoryType;
  price: number;
  quantity: number;
  selectedOptions: SelectedCustomization[];
  specialInstructions?: string;
  itemTotal: number;
}

export interface Order {
  id: string;
  orderNumber: string; // e.g. C7-8492
  customerName: string;
  customerPhone: string;
  orderType: OrderType;
  tableNumber?: string;
  specialInstructions?: string;
  items: OrderItem[];
  subtotal: number;
  taxAmount: number; // 5% GST
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}

export interface AdminUser {
  id: string;
  username: string;
  role: 'admin';
}
