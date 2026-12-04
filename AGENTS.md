# Flights for Pets — Developer Guide

## Architecture
- `src/types/flight.ts` — Core carrier offer, normalized flight, and search filter types.
- `src/data/airports.ts` — Supported airport catalog and route metadata.
- `src/data/carrierFeeds.ts` — Raw carrier offer feeds returned by airline pricing integrations.
- `src/services/pricingNormalizer.ts` — Normalizes carrier-specific fare payloads into unified USD `NormalizedPrice` values.
- `src/services/flightSearch.ts` — Filters, normalizes, and sorts flights for search queries.
- `src/components/` — React UI components (`Header`, `SearchForm`, `FilterSidebar`, `FlightCard`, `BookingModal`).

## Verification Commands
Run these checks before opening a pull request:

```bash
npm test
npm run build
```

## Coding Conventions
- Keep TypeScript strict with no unused variables or implicit `any`.
- Add or update unit tests in `src/services/__tests__/` whenever modifying fare parsing or search logic.
- Carrier offers use standard 2-letter IATA airline codes (`DL`, `UA`, `AA`, `B6`, `AS`, `WN`).
