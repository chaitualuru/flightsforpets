import { SlidersHorizontal } from 'lucide-react';
import { CARRIER_META } from '../data/airports';

interface FilterSidebarProps {
  carriers: Array<{ code: string; name: string; count: number }>;
  selectedAirlines: string[];
  nonstopOnly: boolean;
  onToggleAirline: (code: string) => void;
  onToggleNonstop: (value: boolean) => void;
  onReset: () => void;
}

export function FilterSidebar({
  carriers,
  selectedAirlines,
  nonstopOnly,
  onToggleAirline,
  onToggleNonstop,
  onReset,
}: FilterSidebarProps) {
  const hasFilters = selectedAirlines.length > 0 || nonstopOnly;

  return (
    <aside className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <SlidersHorizontal className="h-4 w-4 text-sky-600" />
            <span>Filters</span>
          </div>
          {hasFilters && (
            <button
              type="button"
              onClick={onReset}
              className="text-xs font-semibold text-sky-600 hover:text-sky-700"
            >
              Reset
            </button>
          )}
        </div>

        {/* Stops */}
        <div className="border-b border-slate-100 py-4">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Stops
          </h3>
          <label className="flex cursor-pointer items-center justify-between text-sm text-slate-700">
            <span className="flex items-center gap-2.5">
              <input
                type="checkbox"
                checked={nonstopOnly}
                onChange={(e) => onToggleNonstop(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
              />
              <span>Nonstop flights only</span>
            </span>
          </label>
        </div>

        {/* Airlines */}
        <div className="pt-4">
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Airlines
          </h3>
          <div className="space-y-2.5">
            {carriers.map((carrier) => {
              const checked = selectedAirlines.includes(carrier.code);
              const meta = CARRIER_META[carrier.code];
              return (
                <label
                  key={carrier.code}
                  className="flex cursor-pointer items-center justify-between rounded-lg px-1.5 py-1 text-sm text-slate-700 transition hover:bg-slate-50"
                >
                  <span className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleAirline(carrier.code)}
                      className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                    />
                    <span
                      className="inline-flex h-5 w-6 items-center justify-center rounded text-[10px] font-bold"
                      style={{
                        backgroundColor: meta?.bg ?? '#F1F5F9',
                        color: meta?.color ?? '#334155',
                      }}
                    >
                      {carrier.code}
                    </span>
                    <span className="font-medium text-slate-800">{carrier.name}</span>
                  </span>
                  <span className="text-xs text-slate-400">{carrier.count}</span>
                </label>
              );
            })}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-4 text-xs text-sky-900">
        <p className="font-semibold">Flights for Pets Guarantee</p>
        <p className="mt-1 leading-relaxed text-sky-800/80">
          Every listed flight supports small dogs and cats in approved under-seat carriers. All
          fares include base ticket cost and estimated U.S. transportation taxes.
        </p>
      </div>
    </aside>
  );
}
