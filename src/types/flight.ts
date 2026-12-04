export type CabinClass = 'Economy' | 'Premium Economy' | 'Business';

export type SortOption = 'best' | 'cheapest' | 'fastest' | 'departure';

export interface Airport {
  code: string;
  city: string;
  name: string;
  region: string;
}

export interface StandardCarrierPricing {
  totalAmount: number;
  baseAmount: number;
  taxAmount: number;
  currency: string;
}

export interface NdcCentsCarrierPricing {
  totalCents: number;
  baseCents: number;
  taxCents: number;
  currency: string;
}

export type RawCarrierPricing = StandardCarrierPricing | NdcCentsCarrierPricing;

export interface RawCarrierOffer {
  id: string;
  carrierCode: string;
  carrierName: string;
  flightNumber: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
  stops: number;
  stopAirport?: string;
  aircraft: string;
  amenities: string[];
  seatsRemaining: number;
  onTimePercent: number;
  pricing: RawCarrierPricing;
}

export interface NormalizedPrice {
  amount: number;
  baseAmount: number;
  taxAmount: number;
  currency: string;
  perPassenger: number;
}

export interface FlightResult {
  id: string;
  carrierCode: string;
  carrierName: string;
  flightNumber: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
  stops: number;
  stopAirport?: string;
  aircraft: string;
  amenities: string[];
  seatsRemaining: number;
  onTimePercent: number;
  cabinClass: CabinClass;
  passengers: number;
  price: NormalizedPrice | null;
}

export interface SearchQuery {
  origin: string;
  destination: string;
  departureDate: string;
  passengers: number;
  cabinClass: CabinClass;
  selectedAirlines: string[];
  nonstopOnly: boolean;
  sortBy: SortOption;
}
