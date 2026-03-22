export interface Property {
  id: string;
  name: string;
  location: string;
  city: string;
  state: string;
  description: string;
  guests: number;
  bedrooms: number;
  bathrooms: number;
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  status: "available" | "reserved";
  images: string[];
  amenities: Amenity[];
  reservedDates: ReservedRange[];
}

export interface Amenity {
  icon: string;
  label: string;
}

export interface ReservedRange {
  start: string; // ISO date string YYYY-MM-DD
  end: string;
}

export interface Reservation {
  id: string;
  propertyId: string;
  propertyName: string;
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  totalValue: number;
  entryValue: number;
  remainingValue: number;
  paymentType: "full" | "partial";
  status: "confirmed" | "pending" | "cancelled";
  createdAt: string;
}

export interface BookingForm {
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  paymentType: "full" | "partial";
  entryValue: number;
}

export interface UserAccount {
  email: string;
  name: string;
  phone: string;
  createdAt: string;
}

export interface UserSession {
  email: string;
}
