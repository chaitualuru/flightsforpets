import { useMemo, useState } from 'react';
import { ArrowUpDown } from 'lucide-react';
import { BookingModal } from './components/BookingModal';
import { FilterSidebar } from './components/FilterSidebar';
import { FlightCard } from './components/FlightCard';
import { Header } from './components/Header';
import { SearchForm } from './components/SearchForm';
import { AIRPORT_MAP } from './data/airports';
import { getAvailableCarriersForRoute, searchFlights } from './services/flightSearch';
import { FlightResult, SearchQuery, SortOption } from './types/flight';

const INITIAL_QUERY: SearchQuery = {
  origin: 'SFO',
  destination: 'JFK',
  departureDate: '2026-12-18',
  passengers: 1,
  cabinClass: 'Economy',
  selectedAirlines: [],
  nonstopOnly: false,
  sortBy: 'best',
};

export function App() {
  const [query, setQuery] = useState<SearchQuery>(INITIAL_QUERY);
  const [selectedFlight, setSelectedFlight] = useState<FlightResult | null>(null);

  const updateQuery = (patch: Partial<SearchQuery>) => {
    setQuery((prev) => ({ ...prev, ...patch }));
  };

  const carriers = useMemo(
    () => getAvailableCarriersForRoute(query.origin, query.destination),
    [query.origin, query.destination]
  );

  const flights = useMemo(() => searchFlights(query), [query]);

  const toggleAirline = (code: string) => {
    setQuery((prev) => {
      const exists = prev.selectedAirlines.includes(code);
      return {
        ...prev,
        selectedAirlines: exists
          ? prev.selectedAirlines.filter((c) => c !== code)
          : [...prev.selectedAirlines, code],
      };
    });
  };

  const originCity = AIRPORT_MAP[query.origin]?.city ?? query.origin;
  const destCity = AIRPORT_MAP[query.destination]?.city ?? query.destination;

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <SearchForm query={query} onChange={updateQuery} />

      <main id="results" className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <FilterSidebar
              carriers={carriers}
              selectedAirlines={query.selectedAirlines}
              nonstopOnly={query.nonstopOnly}
              onToggleAirline={toggleAirline}
              onToggleNonstop={(nonstopOnly) => updateQuery({ nonstopOnly })}
              onReset={() => updateQuery({ selectedAirlines: [], nonstopOnly: false })}
            />
          </div>

          <section className="space-y-4 lg:col-span-9">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-sm">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  {originCity} ({query.origin}) to {destCity} ({query.destination})
                </h2>
                <p className="text-xs text-slate-500">
                  Showing {flights.length} {flights.length === 1 ? 'flight' : 'flights'} ·{' '}
                  {query.departureDate} · {query.cabinClass}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <ArrowUpDown className="h-4 w-4 text-slate-400" />
                <label htmlFor="sort-select" className="text-xs font-medium text-slate-500">
                  Sort by:
                </label>
                <select
                  id="sort-select"
                  value={query.sortBy}
                  onChange={(e) => updateQuery({ sortBy: e.target.value as SortOption })}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800 focus:border-sky-500 focus:outline-none"
                >
                  <option value="best">Best match</option>
                  <option value="cheapest">Cheapest first</option>
                  <option value="fastest">Fastest first</option>
                  <option value="departure">Earliest departure</option>
                </select>
              </div>
            </div>

            {flights.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
                <p className="text-sm font-semibold text-slate-900">
                  No flights match your current filters.
                </p>
                <button
                  type="button"
                  onClick={() => updateQuery({ selectedAirlines: [], nonstopOnly: false })}
                  className="mt-3 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="space-y-3.5">
                {flights.map((flight) => (
                  <FlightCard
                    key={flight.id}
                    flight={flight}
                    onSelect={(chosen) => setSelectedFlight(chosen)}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {selectedFlight && (
        <BookingModal
          flight={selectedFlight}
          departureDate={query.departureDate}
          onClose={() => setSelectedFlight(null)}
        />
      )}
    </div>
  );
}

export default App;
