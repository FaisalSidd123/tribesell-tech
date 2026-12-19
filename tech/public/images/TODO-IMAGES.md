# Optional Photo Swap Guide (Unsplash / Pexels)

All images already exist in `/public/images/` and render live. To swap in real Unsplash/Pexels photos or real TribeSell dealership screenshots:

## Dealership Photography (`/public/images/`)
- `hero-car.png` — "white suv studio", "silver car studio front three quarter" (transparent PNG cutout)
- `drive-car-side.png` — "car side profile white background", "sedan side view studio" (transparent PNG cutout, facing right)
- `top-down-car.png` — "car top view isolated" (transparent PNG cutout, facing right)
- `showroom-dark.jpg` — "car showroom spotlight dark", "car studio dark lighting" (16:9)
- `dealer-lot.jpg` — "used car dealership lot", "car dealership outdoor rows" (3:2)
- `paperwork.jpg` — "stack of paperwork desk", "messy office documents" (4:3)
- `month-end.jpg` — "calculator receipts desk", "accounting paperwork night" (4:3)
- `invoice-hand.jpg` — "writing invoice by hand", "receipt book pen" (4:3)
- `keys-handover.jpg` — "car keys handover dealership", "car dealer giving keys" (4:5)
- `listing-1.jpg` … `listing-3.jpg` — "toyota camry", "honda crv", "nissan rogue" (4:3)

## Real Product Screenshots (`/public/screens/`)
Once ready, export clean demo-data screenshots from the live TribeSell Tech dealership system and swap them into `src/components/mockups/DashboardMockups.jsx`:
- `inventory.png`
- `customer.png`
- `documents.png`
- `invoice.png`
- `sales.png`
- `mobile-inventory.png`
