export type MenuCategory =
  | 'All Items'
  | 'Starters'
  | 'Soups'
  | 'Biriyani'
  | 'Main Course'
  | 'Indian Cuisine'
  | 'Chinese Cuisine'
  | 'Grilled & BBQ'
  | 'Burgers & Sandwiches'
  | 'Desserts'
  | 'Beverages';

export type DietaryType = 'veg' | 'non-veg';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All Items'>;
  description: string;
  storyNote: string;
  price: number;
  dietary: DietaryType;
  bestseller?: boolean;
  signature?: boolean;
  prepTime: string;
  spiceLevel?: 'Mild' | 'Medium' | 'Aromatic' | 'Spiced';
  allergens: string[];
  image: string;
  imageFocus?: string;
  visualKind?: 'photo' | 'soup-art' | 'beverage-art';
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface SpecialOffer {
  id: string;
  kicker: string;
  title: string;
  subtitle: string;
  description: string;
  samplePrice: number;
  originalSamplePrice: number;
  availability: string;
  image: string;
  menuItemEquivalent: MenuItem;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  spanClass: string;
  aspectClass: string;
}

export interface GuestReview {
  id: string;
  guestName: string;
  occasion: string;
  rating: number;
  visitLabel: string;
  quote: string;
}

export interface ReservationResponse {
  id: string;
  confirmationCode: string;
  fullName: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  specialRequests: string;
  status: 'confirmed';
  createdAt: string;
}

export interface OrderResponse {
  id: string;
  orderNumber: string;
  customerName: string;
  phone: string;
  email: string;
  fulfillmentType: 'pickup' | 'delivery';
  deliveryAddress: string;
  notes: string;
  items: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
  }>;
  subtotal: number;
  tax: number;
  deliveryFee: number;
  total: number;
  status: 'received';
  createdAt: string;
}
