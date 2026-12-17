/**
 * Owner-maintained confirmed shop stock.
 *
 * Keep this array empty unless the shop owner supplies verified, currently available units.
 * Never add placeholder listings, guessed prices, or sample devices here.
 *
 * Example record shape when adding real stock:
 * {
 *   id: 'stock-01',
 *   brand: 'Apple',
 *   model: 'iPhone 13',
 *   storage: '128 GB',
 *   condition: 'Clean body, minor usage marks',
 *   conditionTe: 'మంచి కండిషన్',
 *   priceInr: 25000,
 *   photo: '/images/stock/iphone-13-01.jpg',
 *   notes: 'Box available'
 * }
 */
export interface StockItem {
  id: string;
  brand: string;
  model: string;
  storage?: string;
  condition?: string;
  conditionTe?: string;
  priceInr?: number;
  photo?: string;
  notes?: string;
}

export const CONFIRMED_STOCK: StockItem[] = [];
