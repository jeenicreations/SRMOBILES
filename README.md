# SR MOBILES — Darsi

Official website for **SR MOBILES**, a second-hand mobile phone shop and repair centre at Clock Tower Center, Darsi, Andhra Pradesh, India.

## Running locally

```bash
npm install
npm run dev
```

To create a static production build (output in `dist/`):

```bash
npm run build
npm run preview
```

## Updating owner-supplied details

- **Business details & Map link**: Edit [`src/config/business.ts`](src/config/business.ts) to update `mapsUrl` once an exact shop Google Maps pin is available, or to adjust the WhatsApp number (`whatsappNumberE164` / `whatsappDisplay`).
- **Founder portrait**: Replace `public/images/founder.jpg` with an updated 4:5 portrait image (recommended `800×1000`). No code changes are required; if the image file is removed or fails to load, the page falls back cleanly to an `SR` monogram emblem.
- **Confirmed shop stock**: Edit [`src/data/inventory.ts`](src/data/inventory.ts) and add verified devices to `CONFIRMED_STOCK` with model, storage, condition, optional price in rupees, and local photo paths under `public/images/stock/`. Leave `CONFIRMED_STOCK` empty (`[]`) when no verified list is maintained.
- **Brands & translations**: Brand definitions live in [`src/data/brands.ts`](src/data/brands.ts) and all English / Telugu strings live in [`src/data/translations.ts`](src/data/translations.ts).
