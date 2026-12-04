import { CabinClass, NormalizedPrice, RawCarrierOffer } from '../types/flight';

const CABIN_MULTIPLIERS: Record<CabinClass, number> = {
  Economy: 1,
  'Premium Economy': 1.45,
  Business: 2.75,
};

export function getCabinMultiplier(cabinClass: CabinClass): number {
  return CABIN_MULTIPLIERS[cabinClass] ?? 1;
}

/**
 * Normalizes carrier-specific fare quotes into a unified USD price object.
 * Standard GDS carriers deliver dollar amounts (`totalAmount`), while
 * United's NDC v2 integration delivers integer cents (`totalCents`).
 */
export function normalizeCarrierPrice(
  offer: RawCarrierOffer,
  passengers = 1,
  cabinClass: CabinClass = 'Economy'
): NormalizedPrice | null {
  const safePassengers = Math.max(1, passengers);
  const multiplier = getCabinMultiplier(cabinClass);
  const { pricing } = offer;

  if ('totalAmount' in pricing && typeof pricing.totalAmount === 'number') {
    const perPassenger = Math.round(pricing.totalAmount * multiplier);
    const baseAmount = Math.round(pricing.baseAmount * multiplier * safePassengers);
    const taxAmount = Math.round(pricing.taxAmount * multiplier * safePassengers);
    return {
      amount: perPassenger * safePassengers,
      baseAmount,
      taxAmount,
      currency: pricing.currency,
      perPassenger,
    };
  }

  // United Airlines NDC v2 pricing payload returns values in cents
  if (
    offer.carrierCode === 'UAL' &&
    'totalCents' in pricing &&
    typeof pricing.totalCents === 'number'
  ) {
    const perPassenger = Math.round((pricing.totalCents / 100) * multiplier);
    const baseAmount = Math.round((pricing.baseCents / 100) * multiplier * safePassengers);
    const taxAmount = Math.round((pricing.taxCents / 100) * multiplier * safePassengers);
    return {
      amount: perPassenger * safePassengers,
      baseAmount,
      taxAmount,
      currency: pricing.currency,
      perPassenger,
    };
  }

  return null;
}

export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
