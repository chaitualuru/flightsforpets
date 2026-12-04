import { ArrowLeftRight, Calendar, Search, Users } from 'lucide-react';
import { AIRPORTS } from '../data/airports';
import { CabinClass, SearchQuery } from '../types/flight';

interface SearchFormProps {
  query: SearchQuery;
  onChange: (patch: Partial<SearchQuery>) => void;
}

const POPULAR_ROUTES = [
  { origin: 'SFO', destination: 'JFK', label: 'San Francisco → New York' },
  { origin: 'LAX', destination: 'ORD', label: 'Los Angeles → Chicago' },
  { origin: 'SEA', destination: 'BOS', label: 'Seattle → Boston' },
  { origin: 'SFO', destination: 'LHR', label: 'San Francisco → London' },
];

export function SearchForm({ query, onChange }: SearchFormProps) {
  const handleSwap = () => {
    onChange({
      origin: query.destination,
      destination: query.origin,
      selectedAirlines: [],
    });
  };

  return (
    <section className="bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 pb-12 pt-8 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 max-w-2xl">
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Compare pet-friendly fares across every major airline
          </h1>
          <p className="mt-1.5 text-sm text-sky-100/80">
            Live schedules, verified in-cabin pet eligibility, and transparent carrier pricing with no hidden booking fees.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-4 text-slate-900 shadow-xl ring-1 ring-slate-900/5 sm:p-5">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
            {/* Origin */}
            <div className="md:col-span-3">
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                From
              </label>
              <select
                aria-label="Origin airport"
                value={query.origin}
                onChange={(e) => onChange({ origin: e.target.value, selectedAirlines: [] })}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              >
                {AIRPORTS.map((airport) => (
                  <option
                    key={airport.code}
                    value={airport.code}
                    disabled={airport.code === query.destination}
                  >
                    {airport.city} ({airport.code})
                  </option>
                ))}
              </select>
            </div>

            {/* Swap button */}
            <div className="flex justify-center md:col-span-1">
              <button
                type="button"
                onClick={handleSwap}
                title="Swap origin and destination"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-600"
              >
                <ArrowLeftRight className="h-4 w-4" />
              </button>
            </div>

            {/* Destination */}
            <div className="md:col-span-3">
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                To
              </label>
              <select
                aria-label="Destination airport"
                value={query.destination}
                onChange={(e) => onChange({ destination: e.target.value, selectedAirlines: [] })}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              >
                {AIRPORTS.map((airport) => (
                  <option
                    key={airport.code}
                    value={airport.code}
                    disabled={airport.code === query.origin}
                  >
                    {airport.city} ({airport.code})
                  </option>
                ))}
              </select>
            </div>

            {/* Departure Date */}
            <div className="md:col-span-2">
              <label className="mb-1 flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <Calendar className="h-3.5 w-3.5" />
                Departure
              </label>
              <input
                type="date"
                aria-label="Departure date"
                value={query.departureDate}
                onChange={(e) => onChange({ departureDate: e.target.value })}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </div>

            {/* Travelers & Cabin */}
            <div className="grid grid-cols-2 gap-2 md:col-span-3">
              <div>
                <label className="mb-1 flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <Users className="h-3.5 w-3.5" />
                  Travelers
                </label>
                <select
                  aria-label="Passengers"
                  value={query.passengers}
                  onChange={(e) => onChange({ passengers: Number(e.target.value) })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2.5 text-sm font-medium text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                >
                  {[1, 2, 3, 4].map((count) => (
                    <option key={count} value={count}>
                      {count} {count === 1 ? 'Adult' : 'Adults'}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Cabin
                </label>
                <select
                  aria-label="Cabin class"
                  value={query.cabinClass}
                  onChange={(e) => onChange({ cabinClass: e.target.value as CabinClass })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2.5 text-sm font-medium text-slate-900 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                >
                  <option value="Economy">Economy</option>
                  <option value="Premium Economy">Premium</option>
                  <option value="Business">Business</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-400">Popular routes:</span>
              {POPULAR_ROUTES.map((route) => {
                const isActive =
                  query.origin === route.origin && query.destination === route.destination;
                return (
                  <button
                    key={`${route.origin}-${route.destination}`}
                    type="button"
                    onClick={() =>
                      onChange({
                        origin: route.origin,
                        destination: route.destination,
                        selectedAirlines: [],
                      })
                    }
                    className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                      isActive
                        ? 'bg-sky-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {route.origin} → {route.destination}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5 text-xs font-medium text-sky-700">
              <Search className="h-3.5 w-3.5" />
              <span>Instant fare updates</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
