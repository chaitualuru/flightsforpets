import { AlertCircle, Clock, PawPrint, Plane, Wifi } from 'lucide-react';
import { CARRIER_META } from '../data/airports';
import { formatDuration } from '../services/flightSearch';
import { formatCurrency } from '../services/pricingNormalizer';
import { FlightResult } from '../types/flight';

interface FlightCardProps {
  flight: FlightResult;
  onSelect: (flight: FlightResult) => void;
}

export function FlightCard({ flight, onSelect }: FlightCardProps) {
  const carrier = CARRIER_META[flight.carrierCode] ?? {
    name: flight.carrierName,
    color: '#0F172A',
    bg: '#F1F5F9',
    shortLabel: flight.carrierCode,
  };

  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-sky-300 hover:shadow-md">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        {/* Airline Identity */}
        <div className="flex items-center gap-3.5 lg:w-52">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold tracking-tight"
            style={{ backgroundColor: carrier.bg, color: carrier.color }}
          >
            {carrier.shortLabel}
          </div>
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-slate-900">
              {flight.carrierName}
            </h3>
            <p className="text-xs text-slate-500">
              {flight.flightNumber} · {flight.aircraft}
            </p>
          </div>
        </div>

        {/* Route & Schedule */}
        <div className="flex flex-1 items-center justify-between gap-4 sm:justify-center">
          <div className="text-left sm:text-right">
            <div className="text-lg font-bold tracking-tight text-slate-900">
              {flight.departureTime}
            </div>
            <div className="text-xs font-semibold text-slate-500">{flight.origin}</div>
          </div>

          <div className="flex min-w-[120px] max-w-[180px] flex-1 flex-col items-center">
            <span className="text-[11px] font-medium text-slate-500">
              {formatDuration(flight.durationMinutes)}
            </span>
            <div className="my-1 flex w-full items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
              <div className="h-[1.5px] flex-1 bg-slate-200" />
              <Plane className="h-3.5 w-3.5 text-sky-600" />
              <div className="h-[1.5px] flex-1 bg-slate-200" />
              <span className="h-1.5 w-1.5 rounded-full bg-sky-600" />
            </div>
            <span
              className={`text-[11px] font-semibold ${
                flight.stops === 0 ? 'text-emerald-600' : 'text-amber-600'
              }`}
            >
              {flight.stops === 0 ? 'Nonstop' : `1 stop · ${flight.stopAirport}`}
            </span>
          </div>

          <div className="text-right sm:text-left">
            <div className="text-lg font-bold tracking-tight text-slate-900">
              {flight.arrivalTime}
            </div>
            <div className="text-xs font-semibold text-slate-500">{flight.destination}</div>
          </div>
        </div>

        {/* Pricing & CTA */}
        <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-4 lg:w-52 lg:flex-col lg:items-end lg:justify-center lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
          {flight.price ? (
            <>
              <div className="lg:text-right">
                <div className="text-2xl font-bold tracking-tight text-slate-900">
                  {formatCurrency(flight.price.amount, flight.price.currency)}
                </div>
                <div className="text-xs text-slate-500">
                  {flight.passengers > 1
                    ? `${formatCurrency(flight.price.perPassenger, flight.price.currency)} / traveler`
                    : `${flight.cabinClass} · taxes incl.`}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSelect(flight)}
                className="rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 active:scale-[0.99] lg:w-full"
              >
                Select flight
              </button>
            </>
          ) : (
            <>
              <div className="lg:text-right">
                <div className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-2.5 py-1 text-sm font-semibold text-amber-800 ring-1 ring-amber-200/80">
                  <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" />
                  <span>Price unavailable</span>
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  Unable to retrieve live fare
                </div>
              </div>
              <button
                type="button"
                disabled
                className="cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-400 lg:w-full"
              >
                Unavailable
              </button>
            </>
          )}
        </div>
      </div>

      {/* Footer metadata */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 font-medium text-emerald-700">
            <PawPrint className="h-3 w-3" />
            In-cabin pet OK
          </span>
          {flight.amenities.map((amenity) => (
            <span
              key={amenity}
              className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-600"
            >
              {amenity.toLowerCase().includes('wi-fi') && <Wifi className="h-3 w-3 text-slate-400" />}
              {amenity}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 text-slate-500">
            <Clock className="h-3.5 w-3.5 text-slate-400" />
            {flight.onTimePercent}% on-time
          </span>
          {flight.seatsRemaining <= 5 && (
            <span className="font-semibold text-rose-600">
              Only {flight.seatsRemaining} seats left
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
