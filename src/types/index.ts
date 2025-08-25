export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: 'user' | 'team_admin' | 'admin' | 'super_admin';
  avatar?: string;
  companyName?: string;
  createdAt: string;
  updatedAt: string;
  preferences?: UserPreferences;
}

export interface UserPreferences {
  notifications: {
    email: boolean;
    sms: boolean;
    push: boolean;
  };
  preferredLocations: string[];
  defaultPaymentMethod?: string;
}

export interface Space {
  id: string;
  name: string;
  description: string;
  type: SpaceType;
  capacity: number;
  location: Location;
  amenities: Amenity[];
  pricing: Pricing;
  images: string[];
  videos?: string[];
  floorPlan?: string;
  availability: Availability[];
  rating: number;
  reviewCount: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export type SpaceType = 'hot_desk' | 'dedicated_desk' | 'meeting_room' | 'private_office' | 'event_space';

export interface Location {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  timezone: string;
}

export interface Amenity {
  id: string;
  name: string;
  icon: string;
  category: 'basic' | 'premium' | 'technology' | 'food_beverage';
}

export interface Pricing {
  hourly?: number;
  daily?: number;
  weekly?: number;
  monthly?: number;
  currency: string;
  taxRate: number;
  discounts?: Discount[];
}

export interface Discount {
  type: 'duration' | 'volume' | 'early_bird';
  value: number;
  isPercentage: boolean;
  minDuration?: number;
  conditions?: string;
}

export interface Availability {
  dayOfWeek: number; // 0 = Sunday
  startTime: string;
  endTime: string;
  isAvailable: boolean;
}

export interface Booking {
  id: string;
  userId: string;
  spaceId: string;
  startTime: string;
  endTime: string;
  status: BookingStatus;
  totalAmount: number;
  currency: string;
  paymentStatus: PaymentStatus;
  paymentIntentId?: string;
  attendees: number;
  addOns: AddOn[];
  specialRequests?: string;
  qrCode?: string;
  createdAt: string;
  updatedAt: string;
  user?: User;
  space?: Space;
}

export type BookingStatus = 'pending' | 'confirmed' | 'checked_in' | 'completed' | 'cancelled' | 'no_show';
export type PaymentStatus = 'pending' | 'succeeded' | 'failed' | 'refunded' | 'partially_refunded';

export interface AddOn {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Review {
  id: string;
  userId: string;
  spaceId: string;
  bookingId: string;
  rating: number;
  comment: string;
  images?: string[];
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  user?: User;
}

export interface SearchFilters {
  location?: string;
  startDate?: string;
  endDate?: string;
  capacity?: number;
  spaceType?: SpaceType[];
  amenities?: string[];
  priceRange?: [number, number];
  rating?: number;
}

export interface DashboardStats {
  totalBookings: number;
  totalRevenue: number;
  occupancyRate: number;
  averageRating: number;
  activeUsers: number;
  popularSpaces: Space[];
  recentBookings: Booking[];
  revenueChart: ChartData[];
}

export interface ChartData {
  date: string;
  value: number;
  label?: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: string[];
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}