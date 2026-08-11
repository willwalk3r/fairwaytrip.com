# Fairwaytrip v7 — Southeast live-inventory build

This version keeps the Gulf Shores visual experience and adds a provider-backed pricing layer. It **does not fabricate prices** when credentials are missing.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Live providers

### Duffel Flights
Set `DUFFEL_ACCESS_TOKEN` in `.env.local`. The trip builder sends a round-trip offer request and displays returned offer totals as **Live fare**.

### Booking.com Demand API v3.2
Set:
- `BOOKING_API_BASE`
- `BOOKING_API_TOKEN`
- `BOOKING_AFFILIATE_ID`

Set the destination's Booking.com city ID in the trip builder. For Gulf Shores, use the city identifier supplied by Booking.com rather than guessing one.

Booking.com access requires Managed Affiliate Partner credentials. Their sandbox supports accommodation search/availability and end-to-end accommodation testing without affecting production inventory.

### Tee times
GolfNow provides an official Affiliate & Partner API, but access is partner-gated. This build intentionally leaves the request mapping isolated until approved partner credentials and the provider contract are available.

## Pricing rules

- No provider credentials = no live price displayed.
- Live prices are labeled with their provider.
- Selected hotel/flight prices are added only after the user selects live results.
- Production checkout should revalidate/reprice inventory immediately before charging the customer.
- Booking.com `/orders/preview` should be used before `/orders/create` for accommodation booking.

## Next production work

1. Obtain Booking.com Managed Affiliate access.
2. Obtain Duffel production access/ticketing setup.
3. Apply for GolfNow Affiliate & Partner API access.
4. Add provider-specific tee-time adapter.
5. Add persistent trips/authentication.
6. Add Stripe checkout and a final repricing step.
7. Add unified booking confirmation and cancellation management.
