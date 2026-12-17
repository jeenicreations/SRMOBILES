import { BUSINESS_CONFIG } from '../config/business';

export type Language = 'en' | 'te';

/**
 * Single shared helper for every WhatsApp enquiry link on the site.
 * Always builds from the configured number with encodeURIComponent.
 */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumberE164}?text=${encodeURIComponent(message)}`;
}

/**
 * Formats an integer or numeric string into Indian rupee notation (e.g. 25000 -> ₹25,000).
 */
export function formatRupeeBudget(rawBudget: string): string {
  const trimmed = rawBudget.trim();
  if (!trimmed) return '';
  const digitsOnly = trimmed.replace(/[₹,\s]/g, '');
  if (/^\d+$/.test(digitsOnly)) {
    const num = Number(digitsOnly);
    return `₹${num.toLocaleString('en-IN')}`;
  }
  return trimmed.startsWith('₹') ? trimmed : `₹${trimmed}`;
}

export function buildGeneralEnquiryMessage(lang: Language): string {
  if (lang === 'te') {
    return `నమస్తే ${BUSINESS_CONFIG.shopName}, మీ దర్శి షాపులో ఏయే సెకండ్ హ్యాండ్ ఫోన్లు అందుబాటులో ఉన్నాయో చెప్పగలరా?`;
  }
  return `Hello ${BUSINESS_CONFIG.shopName}, I’d like to know which second-hand phones are available at your Darsi shop.`;
}

export interface PhoneEnquiryInput {
  brandName?: string;
  customBrand?: string;
  model?: string;
  storage?: string;
  budget?: string;
  notes?: string;
}

function combineBrandAndModel(brandName?: string, customBrand?: string, model?: string): string {
  const resolvedBrand = (customBrand?.trim() || brandName?.trim() || '').replace(/\s*\(iPhone\)\s*$/i, '');
  const trimmedModel = model?.trim() || '';
  if (resolvedBrand && trimmedModel) {
    const lowerBrand = resolvedBrand.toLowerCase();
    const lowerModel = trimmedModel.toLowerCase();
    // Avoid duplicating "Apple iPhone 13" or "Samsung Samsung A54"
    if (
      lowerModel.startsWith(lowerBrand) ||
      (lowerBrand === 'apple' && lowerModel.includes('iphone')) ||
      (lowerBrand === 'google pixel' && lowerModel.includes('pixel'))
    ) {
      return trimmedModel;
    }
    if (lowerBrand === 'google pixel') {
      return `Google ${trimmedModel}`;
    }
    return `${resolvedBrand} ${trimmedModel}`;
  }
  return trimmedModel || resolvedBrand;
}

export function buildPhoneEnquiryMessage(lang: Language, input: PhoneEnquiryInput): string {
  const device = combineBrandAndModel(input.brandName, input.customBrand, input.model);
  const storage = input.storage?.trim() || '';
  const budget = formatRupeeBudget(input.budget || '');
  const notes = input.notes?.trim() || '';

  if (lang === 'te') {
    const parts: string[] = [];
    if (device) {
      const storagePart = storage ? ` ${storage}` : '';
      parts.push(`నమస్తే ${BUSINESS_CONFIG.shopName}, మీ దగ్గర సెకండ్ హ్యాండ్ ${device}${storagePart} ఉందా?`);
    } else if (budget) {
      const storagePart = storage ? ` (${storage})` : '';
      parts.push(
        `నమస్తే ${BUSINESS_CONFIG.shopName}, ${budget} బడ్జెట్‌లో${storagePart} మంచి సెకండ్ హ్యాండ్ ఫోన్ కావాలి.`,
      );
    } else {
      return buildGeneralEnquiryMessage('te');
    }

    if (device && budget) {
      parts.push(`నా బడ్జెట్ ${budget}.`);
    }
    if (notes) {
      parts.push(`అదనపు వివరాలు: ${notes}.`);
    }
    parts.push('ధర, ఫోన్ కండిషన్ వివరాలు, అసలు ఫోటోలు పంపగలరా?');
    return parts.join(' ');
  }

  const parts: string[] = [];
  if (device) {
    const storagePart = storage ? ` with ${storage} storage` : '';
    parts.push(`Hello ${BUSINESS_CONFIG.shopName}, do you have a second-hand ${device}${storagePart}?`);
  } else if (budget) {
    const storagePart = storage ? ` with ${storage} storage` : '';
    parts.push(
      `Hello ${BUSINESS_CONFIG.shopName}, I’m looking for a second-hand phone${storagePart} around a budget of ${budget}.`,
    );
  } else {
    return buildGeneralEnquiryMessage('en');
  }

  if (device && budget) {
    parts.push(`My budget is ${budget}.`);
  }
  if (notes) {
    parts.push(`Details: ${notes}.`);
  }
  parts.push('Please share the price, condition and actual photos.');
  return parts.join(' ');
}

export type RepairIssueId =
  | 'display'
  | 'battery'
  | 'charging'
  | 'audio'
  | 'camera'
  | 'software'
  | 'other';

const REPAIR_PHRASES: Record<RepairIssueId, { en: string; te: string }> = {
  display: {
    en: 'has a display or touch issue',
    te: 'డిస్‌ప్లే లేదా టచ్ సమస్య ఉంది',
  },
  battery: {
    en: 'has a battery issue',
    te: 'బ్యాటరీ సమస్య ఉంది',
  },
  charging: {
    en: 'isn’t charging',
    te: 'ఛార్జ్ అవ్వడం లేదు',
  },
  audio: {
    en: 'has a speaker or microphone issue',
    te: 'స్పీకర్ లేదా మైక్రోఫోన్ సమస్య ఉంది',
  },
  camera: {
    en: 'has a camera issue',
    te: 'కెమెరా సమస్య ఉంది',
  },
  software: {
    en: 'has a software issue',
    te: 'సాఫ్ట్‌వేర్ సమస్య ఉంది',
  },
  other: {
    en: 'needs a repair',
    te: 'రిపేర్ సమస్య ఉంది',
  },
};

export interface RepairEnquiryInput {
  model: string;
  issue: RepairIssueId;
  details?: string;
}

export function buildRepairEnquiryMessage(lang: Language, input: RepairEnquiryInput): string {
  const model = input.model.trim();
  const details = input.details?.trim() || '';
  const phrase = REPAIR_PHRASES[input.issue][lang];

  if (lang === 'te') {
    const base = `నమస్తే ${BUSINESS_CONFIG.shopName}, నా ${model} ${phrase}.`;
    const extra = details ? ` వివరాలు: ${details}.` : '';
    return `${base}${extra} రిపేర్‌కి సుమారుగా ఎంత ఖర్చవుతుంది? ఎంత సమయం పడుతుంది?`;
  }

  const base = `Hello ${BUSINESS_CONFIG.shopName}, my ${model} ${phrase}.`;
  const extra = details ? ` Details: ${details}.` : '';
  return `${base}${extra} Could you share the estimated repair cost and time?`;
}

export type AccessoryId = 'pouch' | 'cover' | 'guard';

const ACCESSORY_PHRASES: Record<AccessoryId, { en: string; te: string }> = {
  pouch: {
    en: 'a mobile pouch',
    te: 'మొబైల్ పౌచ్',
  },
  cover: {
    en: 'a back cover',
    te: 'బ్యాక్ కవర్',
  },
  guard: {
    en: 'a screen guard',
    te: 'స్క్రీన్ గార్డ్',
  },
};

export interface AccessoryEnquiryInput {
  accessory: AccessoryId;
  model?: string;
}

export function buildAccessoryEnquiryMessage(lang: Language, input: AccessoryEnquiryInput): string {
  const item = ACCESSORY_PHRASES[input.accessory][lang];
  const model = input.model?.trim() || '';

  if (lang === 'te') {
    if (model) {
      return `నమస్తే ${BUSINESS_CONFIG.shopName}, మీ దగ్గర ${model}కి ${item} ఉందా? ధర ఎంత?`;
    }
    return `నమస్తే ${BUSINESS_CONFIG.shopName}, మీ దగ్గర ${item} అందుబాటులో ఉందా? ధర ఎంత?`;
  }

  if (model) {
    return `Hello ${BUSINESS_CONFIG.shopName}, do you have ${item} for ${model}? What is the price?`;
  }
  return `Hello ${BUSINESS_CONFIG.shopName}, do you have ${item} available? What is the price?`;
}
