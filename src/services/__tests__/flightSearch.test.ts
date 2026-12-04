import { describe, expect, it } from 'vitest';
import { searchFlights } from '../flightSearch';
import { SearchQuery } from '../../types/flight';

const query: SearchQuery = {
  origin: 'LAX',
  destination: 'ORD',
  departureDate: '2026-12-18',
  passengers: 1,
  cabinClass: 'Economy',
  selectedAirlines: [],
  nonstopOnly: false,
  sortBy: 'best',
};

describe('searchFlights pricing', () => {
  it.each([
    ['LAX', 'ORD', 'UA 682', 249],
    ['SFO', 'JFK', 'UA 502', 318],
    ['SFO', 'JFK', 'UA 1874', 345],
    ['SFO', 'JFK', 'UA 911', 285],
    ['SEA', 'BOS', 'UA 2041', 289],
    ['SFO', 'LHR', 'UA 901', 745],
    ['JFK', 'BOS', 'UA 744', 278],
  ])('prices %s to %s United offer %s', (origin, destination, flightNumber, amount) => {
    const flight = searchFlights({ ...query, origin, destination }).find(
      (result) => result.flightNumber === flightNumber
    );

    expect(flight?.carrierCode).toBe('UA');
    expect(flight?.price).toMatchObject({ amount, perPassenger: amount, currency: 'USD' });
  });

  it('preserves UA 682 fare components and passenger/cabin scaling', () => {
    const economy = searchFlights(query).find((flight) => flight.flightNumber === 'UA 682');
    expect(economy?.price).toEqual({
      amount: 249,
      baseAmount: 212,
      taxAmount: 37,
      currency: 'USD',
      perPassenger: 249,
    });

    const premium = searchFlights({ ...query, passengers: 2, cabinClass: 'Premium Economy' })
      .find((flight) => flight.flightNumber === 'UA 682');
    expect(premium?.price).toEqual({
      amount: 722,
      baseAmount: 615,
      taxAmount: 107,
      currency: 'USD',
      perPassenger: 361,
    });
  });

  it('preserves dollar-based fares for other carriers on LAX to ORD', () => {
    const fares = searchFlights(query)
      .filter((flight) => flight.carrierCode !== 'UA')
      .map((flight) => [flight.carrierCode, flight.price?.amount]);

    expect(fares).toHaveLength(3);
    expect(fares).toEqual(expect.arrayContaining([['AA', 269], ['DL', 284], ['WN', 243]]));
  });
});
