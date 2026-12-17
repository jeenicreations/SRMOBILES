/**
 * Central business configuration for SR MOBILES.
 * Owner can update the WhatsApp number, founder portrait path, or exact Google Maps pin here.
 */
export const BUSINESS_CONFIG = {
  shopName: 'SR MOBILES',
  founderName: 'BADAMSIVA KOTIREDDY',
  whatsappNumberE164: '919848041423',
  whatsappDisplay: '98480 41423',
  address: {
    en: 'Clock Tower Center, Darsi, Andhra Pradesh, India',
    te: 'క్లాక్ టవర్ సెంటర్, దర్శి, ఆంధ్రప్రదేశ్, భారతదేశం',
  },
  shortLocation: {
    en: 'Clock Tower Center, Darsi',
    te: 'క్లాక్ టవర్ సెంటర్, దర్శి',
  },
  /**
   * Replace with an exact shop pin URL when available.
   * Currently points to the Clock Tower Center landmark search in Darsi.
   */
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Clock%20Tower%20Center%2C%20Darsi%2C%20Andhra%20Pradesh%2C%20India',
  founderPortraitPath: '/images/founder.jpg',
} as const;
