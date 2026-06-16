export type CategoryId = "mobile" | "laptop" | "tablet" | "macbook";

export interface Category {
  id: CategoryId;
  name: string;
  icon: string;
  description: string;
}

export interface Brand {
  id: string;
  name: string;
  logo?: string;
  categoryId: CategoryId;
}

export interface DeviceModel {
  id: string;
  brandId: string;
  categoryId: CategoryId;
  name: string;
  basePrice: number;
  image?: string;
  releasedYear: number;
}

export interface DeviceVariant {
  id: string;
  modelId: string;
  name: string; // e.g., "128 GB" or "16GB RAM / 512GB SSD"
  priceOffset: number; // raw value added to basePrice
}

export type DeviceCondition = "like-new" | "good" | "damaged" | "not-working";

export interface ConditionInfo {
  type: DeviceCondition;
  name: string;
  description: string;
  multiplier: number;
}

export interface Booking {
  id: string;
  deviceCategory: CategoryId;
  deviceBrand: string;
  deviceModel: string;
  deviceVariant: string;
  deviceCondition: DeviceCondition;
  finalQuote: number;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  address: string;
  city: string;
  latitude?: number;
  longitude?: number;
  pickupDate: string;
  pickupTime: string;
  paymentMethod: "upi" | "bank-transfer" | "cash";
  paymentDetails: string; // UPI ID or Account Number or "Cash-on-Delivery"
  status: "scheduled" | "verification-in-progress" | "inspected" | "payment-disbursed" | "cancelled";
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  deviceSold: string;
  payout: number;
  avatarLetter: string;
}
