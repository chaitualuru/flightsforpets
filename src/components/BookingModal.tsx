import { useState } from 'react';
import { CheckCircle2, Plane, X } from 'lucide-react';
import { AIRPORT_MAP } from '../data/airports';
import { formatDuration } from '../services/flightSearch';
import { formatCurrency } from '../services/pricingNormalizer';
import { FlightResult } from '../types/flight';

interface BookingModalProps {
  flight: FlightResult;
  departureDate: string;
  onClose: () => void;
}

export function BookingModal({ flight, departureDate, onClose }: BookingModalProps) {
  const [travelerName, setTravelerName] = useState('Alex Rivera');
  const [travelerEmail, setTravelerEmail] = useState('alex.rivera@example.com');
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);

  if (!flight.price) return null;

  const originAirport = AIRPORT_MAP[flight.origin];
  const destAirport = AIRPORT_MAP[flight.destination];

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = `FFP${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedCode(randomCode);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div className="flex items-center gap-2">
            <Plane className="h-4 w-4 text-sky-600" />
            <h2 className="text-base font-bold text-slate-900">
              {confirmedCode ? 'Booking Confirmed' : 'Review & Book Flight'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {confirmedCode ? (
          <div className="p-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">You&apos;re all set!</h3>
            <p className="mt-1 text-sm text-slate-600">
              Confirmation <span className="font-mono font-bold text-slate-900">{confirmedCode}</span>{' '}
              sent to {travelerEmail}.
            </p>
            <div className="mt-5 rounded-xl bg-slate-50 p-4 text-left text-sm">
              <div className="font-semibold text-slate-900">
                {flight.carrierName} · {flight.flightNumber}
              </div>
              <div className="mt-1 text-slate-600">
                {flight.origin} ({flight.departureTime}) → {flight.destination} ({flight.arrivalTime}) ·{' '}
                {departureDate}
              </div>
              <div className="mt-2 font-bold text-sky-700">
                Total charged: {formatCurrency(flight.price.amount, flight.price.currency)}
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full rounded-xl bg-sky-600 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleConfirm} className="space-y-5 p-6">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-900">
                  {flight.carrierName} · {flight.flightNumber}
                </span>
                <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-semibold text-sky-700">
                  {flight.cabinClass}
                </span>
              </div>
              <div className="mt-2 text-sm text-slate-700">
                {originAirport?.city ?? flight.origin} ({flight.origin}) {flight.departureTime} →{' '}
                {destAirport?.city ?? flight.destination} ({flight.destination}) {flight.arrivalTime}
              </div>
              <div className="mt-1 text-xs text-slate-500">
                {departureDate} · {formatDuration(flight.durationMinutes)} ·{' '}
                {flight.stops === 0 ? 'Nonstop' : `1 stop in ${flight.stopAirport}`}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">
                  Primary traveler name
                </label>
                <input
                  type="text"
                  required
                  value={travelerName}
                  onChange={(e) => setTravelerName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">
                  Confirmation email
                </label>
                <input
                  type="email"
                  required
                  value={travelerEmail}
                  onChange={(e) => setTravelerEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
                />
              </div>
            </div>

            <div className="space-y-1.5 border-t border-slate-100 pt-4 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>
                  Base fare ({flight.passengers} {flight.passengers === 1 ? 'traveler' : 'travelers'})
                </span>
                <span>{formatCurrency(flight.price.baseAmount, flight.price.currency)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Taxes & carrier fees</span>
                <span>{formatCurrency(flight.price.taxAmount, flight.price.currency)}</span>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-2 text-base font-bold text-slate-900">
                <span>Total due</span>
                <span>{formatCurrency(flight.price.amount, flight.price.currency)}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 rounded-xl bg-sky-600 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-sky-700"
              >
                Confirm booking
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
