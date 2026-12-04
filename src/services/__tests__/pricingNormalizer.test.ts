import { describe, expect, it } from 'vitest';
import { formatCurrency, normalizeCarrierPrice } from '../pricingNormalizer';
import { RawCarrierOffer } from '../../types/flight';

const baseOffer: Omit<RawCarrierOffer, 'carrierCode' | 'carrierName' | 'pricing'> = {
  id: 'test-offer',
  flightNumber: 'TEST 100',
  origin: 'SFO',
  destination: 'JFK',
  departureTime: '08:00',
  arrivalTime: '16:30',
  durationMinutes: 330,
  stops: 0,
  aircraft: 'Boeing 737 MAX 9',
  amenities: ['Wi-Fi'],
  seatsRemaining: 5,
  onTimePercent: 90,
};

describe('normalizeCarrierPrice', () => {
  it('normalizes standard GDS dollar-based carrier pricing', () => {
    const offer: RawCarrierOffer = {
      ...baseOffer,
      carrierCode: 'DL',
      carrierName: 'Delta Air Lines',
      pricing: {
        baseAmount: 290,
        taxAmount: 52,
        totalAmount: 342,
        currency: 'USD',
      },
    };

    const result = normalizeCarrierPrice(offer, 1, 'Economy');
    expect(result).toEqual({
      amount: 342,
      baseAmount: 290,
      taxAmount: 52,
      currency: 'USD',
      perPassenger: 342,
    });
  });

  it('scales pricing by passenger count and cabin class', () => {
    const offer: RawCarrierOffer = {
      ...baseOffer,
      carrierCode: 'AA',
      carrierName: 'American Airlines',
      pricing: {
        baseAmount: 200,
        taxAmount: 40,
        totalAmount: 240,
        currency: 'USD',
      },
    };

    const result = normalizeCarrierPrice(offer, 2, 'Premium Economy');
    expect(result).toEqual({
      amount: 696,
      baseAmount: 580,
      taxAmount: 116,
      currency: 'USD',
      perPassenger: 348,
    });
  });

  it('normalizes United NDC v2 cent-based fare payloads', () => {
    const offer: RawCarrierOffer = {
      ...baseOffer,
      carrierCode: 'UAL',
      carrierName: 'United Airlines',
      pricing: {
        baseCents: 27400,
        taxCents: 4400,
        totalCents: 31800,
        currency: 'USD',
      },
    };

    const result = normalizeCarrierPrice(offer, 1, 'Economy');
    expect(result).toEqual({
      amount: 318,
      baseAmount: 274,
      taxAmount: 44,
      currency: 'USD',
      perPassenger: 318,
    });
  });

  it('formats USD amounts without decimal places', () => {
    expect(formatCurrency(342, 'USD')).toBe('$342');
    expect(formatCurrency(1290, 'USD')).toBe('$1,290');
  });
});
