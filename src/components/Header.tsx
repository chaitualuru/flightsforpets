import { ShieldCheck, Globe } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <img
            src="./logo.png"
            alt="Flights for Pets logo"
            className="h-9 w-9 rounded-xl object-cover shadow-sm ring-1 ring-slate-900/5"
          />
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Flights for Pets
            </span>
            <span className="hidden rounded-full bg-sky-50 px-2 py-0.5 text-[11px] font-semibold text-sky-700 sm:inline-block">
              Pet-Friendly Fares
            </span>
          </div>
        </div>

        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
          <a href="#results" className="text-sky-600">
            Search Flights
          </a>
          <span className="cursor-default hover:text-slate-900">Cabin Pet Policies</span>
          <span className="cursor-default hover:text-slate-900">My Trips</span>
          <span className="cursor-default hover:text-slate-900">Help Center</span>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 sm:flex">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Verified Pet-In-Cabin</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600">
            <Globe className="h-3.5 w-3.5 text-slate-400" />
            <span>USD</span>
          </div>
        </div>
      </div>
    </header>
  );
}
