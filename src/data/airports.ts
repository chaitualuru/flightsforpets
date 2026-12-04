import { Airport } from '../types/flight';

export const AIRPORTS: Airport[] = [
  { code: 'SFO', city: 'San Francisco', name: 'San Francisco Intl', region: 'CA, USA' },
  { code: 'JFK', city: 'New York', name: 'John F. Kennedy Intl', region: 'NY, USA' },
  { code: 'EWR', city: 'Newark', name: 'Newark Liberty Intl', region: 'NJ, USA' },
  { code: 'LAX', city: 'Los Angeles', name: 'Los Angeles Intl', region: 'CA, USA' },
  { code: 'ORD', city: 'Chicago', name: "O'Hare Intl", region: 'IL, USA' },
  { code: 'SEA', city: 'Seattle', name: 'Seattle-Tacoma Intl', region: 'WA, USA' },
  { code: 'BOS', city: 'Boston', name: 'Logan Intl', region: 'MA, USA' },
  { code: 'DEN', city: 'Denver', name: 'Denver Intl', region: 'CO, USA' },
  { code: 'MIA', city: 'Miami', name: 'Miami Intl', region: 'FL, USA' },
  { code: 'LHR', city: 'London', name: 'Heathrow', region: 'United Kingdom' },
];

export const AIRPORT_MAP: Record<string, Airport> = Object.fromEntries(
  AIRPORTS.map((airport) => [airport.code, airport])
);

export const CARRIER_META: Record<
  string,
  { name: string; color: string; bg: string; shortLabel: string }
> = {
  UA: { name: 'United Airlines', color: '#005DAA', bg: '#E6F1FA', shortLabel: 'UA' },
  DL: { name: 'Delta Air Lines', color: '#9B1631', bg: '#FCEBEF', shortLabel: 'DL' },
  AA: { name: 'American Airlines', color: '#0078D2', bg: '#E8F4FD', shortLabel: 'AA' },
  B6: { name: 'JetBlue', color: '#003876', bg: '#E7EEF6', shortLabel: 'B6' },
  AS: { name: 'Alaska Airlines', color: '#01426A', bg: '#E6F4F1', shortLabel: 'AS' },
  WN: { name: 'Southwest Airlines', color: '#304CB2', bg: '#EEF1FB', shortLabel: 'WN' },
};
