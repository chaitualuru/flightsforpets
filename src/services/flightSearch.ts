import { CARRIER_OFFERS, buildDynamicOffers } from '../data/carrierFeeds';
import { FlightResult, RawCarrierOffer, SearchQuery } from '../types/flight';
import { normalizeCarrierPrice } from './pricingNormalizer';

export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
}

function getRouteOffers(origin: string, destination: string): RawCarrierOffer[] {
  const exact = CARRIER_OFFERS.filter(
    (offer) => offer.origin === origin && offer.destination === destination
  );
  if (exact.length > 0) {
    return exact;
  }

  // Support reverse direction of catalog routes seamlessly
  const reverse = CARRIER_OFFERS.filter(
    (offer) => offer.origin === destination && offer.destination === origin
  );
  if (reverse.length > 0) {
    return reverse.map((offer) => ({
      ...offer,
      id: `${offer.id}-rev`,
      origin,
      destination,
    }));
  }

  return buildDynamicOffers(origin, destination);
}

export function searchFlights(query: SearchQuery): FlightResult[] {
  const rawOffers = getRouteOffers(query.origin, query.destination);

  let results: FlightResult[] = rawOffers.map((offer) => ({
    id: offer.id,
    carrierCode: offer.carrierCode,
    carrierName: offer.carrierName,
    flightNumber: offer.flightNumber,
    origin: offer.origin,
    destination: offer.destination,
    departureTime: offer.departureTime,
    arrivalTime: offer.arrivalTime,
    durationMinutes: offer.durationMinutes,
    stops: offer.stops,
    stopAirport: offer.stopAirport,
    aircraft: offer.aircraft,
    amenities: offer.amenities,
    seatsRemaining: offer.seatsRemaining,
    onTimePercent: offer.onTimePercent,
    cabinClass: query.cabinClass,
    passengers: query.passengers,
    price: normalizeCarrierPrice(offer, query.passengers, query.cabinClass),
  }));

  if (query.nonstopOnly) {
    results = results.filter((flight) => flight.stops === 0);
  }

  if (query.selectedAirlines.length > 0) {
    results = results.filter((flight) => query.selectedAirlines.includes(flight.carrierCode));
  }

  switch (query.sortBy) {
    case 'cheapest':
      results.sort((a, b) => {
        const priceA = a.price?.amount ?? Number.POSITIVE_INFINITY;
        const priceB = b.price?.amount ?? Number.POSITIVE_INFINITY;
        return priceA - priceB;
      });
      break;
    case 'fastest':
      results.sort((a, b) => a.durationMinutes - b.durationMinutes);
      break;
    case 'departure':
      results.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
      break;
    case 'best':
    default:
      // Rank by stops, duration, and departure cadence so nonstop flights appear first
      results.sort((a, b) => {
        if (a.stops !== b.stops) return a.stops - b.stops;
        const scoreA = a.durationMinutes - a.onTimePercent * 0.8;
        const scoreB = b.durationMinutes - b.onTimePercent * 0.8;
        return scoreA - scoreB;
      });
      break;
  }

  return results;
}

export function getAvailableCarriersForRoute(
  origin: string,
  destination: string
): Array<{ code: string; name: string; count: number }> {
  const offers = getRouteOffers(origin, destination);
  const map = new Map<string, { code: string; name: string; count: number }>();

  for (const offer of offers) {
    const existing = map.get(offer.carrierCode);
    if (existing) {
      existing.count += 1;
    } else {
      map.set(offer.carrierCode, {
        code: offer.carrierCode,
        name: offer.carrierName,
        count: 1,
      });
    }
  }

  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
}
