export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
}

export enum GeminiModel {
  FLASH = 'gemini-2.5-flash',
}

export type District = 'Hoàn Kiếm' | 'Ba Đình' | 'Đống Đa' | 'Hai Bà Trưng' | 'Cầu Giấy' | 'Tây Hồ' | 'Thanh Xuân' | 'Khác';

export type PriceRange = 'cheap' | 'medium' | 'expensive';

export interface Review {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number; // 1-5
  comment: string;
  timestamp: Date;
}

export interface Restaurant {
  id: string;
  name: string;
  address: string;
  district: District;
  priceRange: PriceRange;
  cuisine: string[]; // e.g., ['Phở', 'Ăn sáng']
  rating: number; // The average rating (e.g., 4.5)
  reviewCount?: number; // Total number of reviews
  reviews?: Review[]; // Array of detailed reviews
  score?: number; // Calculated Weighted Rating (Bayesian)
  imageUrl?: string;
  description?: string;
  googleMapsUrl?: string; // Optional: Specific link for exact location
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  bio: string; // Food preference description
  favoriteCuisine: string[];
  status: 'none' | 'pending_sent' | 'pending_received' | 'friend';
}

export interface SharedActivity {
  id: string;
  fromUserId: string;
  restaurantId: string;
  timestamp: Date;
  message?: string;
}