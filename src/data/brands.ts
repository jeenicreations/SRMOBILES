export interface BrandOption {
  id: string;
  name: string;
  nameTe: string;
  featured: boolean;
  image: string;
  imageAlt: {
    en: string;
    te: string;
  };
  familyLabel: {
    en: string;
    te: string;
  };
  keywords: string[];
  modelPlaceholder: {
    en: string;
    te: string;
  };
}

/**
 * Brand catalog for SR MOBILES.
 * The first 7 brands are featured prominently above the "Show all brands" control.
 * Local illustrations live under /images/brands/ and can be replaced with real shop photos.
 */
export const BRANDS: BrandOption[] = [
  {
    id: 'apple',
    name: 'Apple (iPhone)',
    nameTe: 'Apple (iPhone)',
    featured: true,
    image: '/images/brands/apple.svg',
    imageAlt: {
      en: 'Example Apple iPhone handset illustration with triple rear camera array',
      te: 'ట్రిపుల్ కెమెరా మాడ్యూల్‌తో ఉన్న నమూనా Apple iPhone చిత్రం',
    },
    familyLabel: {
      en: 'iPhone series',
      te: 'iPhone సిరీస్',
    },
    keywords: ['apple', 'iphone', 'ios', 'pro', 'plus', 'mini', 'se', '11', '12', '13', '14', '15', '16'],
    modelPlaceholder: {
      en: 'e.g. iPhone 13, iPhone 14 Pro',
      te: 'ఉదా. iPhone 13, iPhone 14 Pro',
    },
  },
  {
    id: 'samsung',
    name: 'Samsung',
    nameTe: 'Samsung',
    featured: true,
    image: '/images/brands/samsung.svg',
    imageAlt: {
      en: 'Example Samsung Galaxy S style handset illustration with vertical triple cameras',
      te: 'నిలువు ట్రిపుల్ కెమెరాలతో ఉన్న నమూనా Samsung Galaxy ఫోన్ చిత్రం',
    },
    familyLabel: {
      en: 'Galaxy S, A, M & Z series',
      te: 'Galaxy S, A, M & Z సిరీస్',
    },
    keywords: ['samsung', 'galaxy', 's21', 's22', 's23', 's24', 'a54', 'a55', 'a34', 'm34', 'f54', 'fold', 'flip'],
    modelPlaceholder: {
      en: 'e.g. Galaxy S23, Galaxy A54',
      te: 'ఉదా. Galaxy S23, Galaxy A54',
    },
  },
  {
    id: 'vivo',
    name: 'vivo',
    nameTe: 'vivo',
    featured: true,
    image: '/images/brands/vivo.svg',
    imageAlt: {
      en: 'Example vivo smartphone illustration with circular rear camera ring',
      te: 'వృత్తాకార కెమెరా మాడ్యూల్‌తో ఉన్న నమూనా vivo ఫోన్ చిత్రం',
    },
    familyLabel: {
      en: 'V, X, T & Y series',
      te: 'V, X, T & Y సిరీస్',
    },
    keywords: ['vivo', 'v29', 'v30', 'v40', 'x100', 't3', 'y200', 'aura'],
    modelPlaceholder: {
      en: 'e.g. vivo V30, vivo T3',
      te: 'ఉదా. vivo V30, vivo T3',
    },
  },
  {
    id: 'oppo',
    name: 'OPPO',
    nameTe: 'OPPO',
    featured: true,
    image: '/images/brands/oppo.svg',
    imageAlt: {
      en: 'Example OPPO smartphone illustration with centered dual-ring camera island',
      te: 'మధ్యలో కెమెరా రింగ్‌తో ఉన్న నమూనా OPPO ఫోన్ చిత్రం',
    },
    familyLabel: {
      en: 'Reno, Find & F series',
      te: 'Reno, Find & F సిరీస్',
    },
    keywords: ['oppo', 'reno', 'find', 'f25', 'f27', 'k12', 'a79'],
    modelPlaceholder: {
      en: 'e.g. Reno 11, F27 Pro+',
      te: 'ఉదా. Reno 11, F27 Pro+',
    },
  },
  {
    id: 'iqoo',
    name: 'iQOO',
    nameTe: 'iQOO',
    featured: true,
    image: '/images/brands/iqoo.svg',
    imageAlt: {
      en: 'Example iQOO smartphone illustration with stepped rectangular camera island',
      te: 'దీర్ఘచతురస్రాకార కెమెరా ఐలాండ్‌తో ఉన్న నమూనా iQOO ఫోన్ చిత్రం',
    },
    familyLabel: {
      en: 'Neo, Z & flagship series',
      te: 'Neo, Z & ఫ్లాగ్‌షిప్ సిరీస్',
    },
    keywords: ['iqoo', 'neo', 'z7', 'z9', '11', '12'],
    modelPlaceholder: {
      en: 'e.g. iQOO Neo 9 Pro, iQOO Z9',
      te: 'ఉదా. iQOO Neo 9 Pro, iQOO Z9',
    },
  },
  {
    id: 'pixel',
    name: 'Google Pixel',
    nameTe: 'Google Pixel',
    featured: true,
    image: '/images/brands/pixel.svg',
    imageAlt: {
      en: 'Example Google Pixel handset illustration with signature horizontal camera bar',
      te: 'క్షితిజ సమాంతర కెమెరా బార్‌తో ఉన్న నమూనా Google Pixel ఫోన్ చిత్రం',
    },
    familyLabel: {
      en: 'Pixel & Pixel a series',
      te: 'Pixel & Pixel a సిరీస్',
    },
    keywords: ['google', 'pixel', '6a', '7', '7a', '8', '8a', '9'],
    modelPlaceholder: {
      en: 'e.g. Pixel 7a, Pixel 8',
      te: 'ఉదా. Pixel 7a, Pixel 8',
    },
  },
  {
    id: 'nothing',
    name: 'Nothing',
    nameTe: 'Nothing',
    featured: true,
    image: '/images/brands/nothing.svg',
    imageAlt: {
      en: 'Example Nothing Phone illustration with translucent back and Glyph light arcs',
      te: 'పారదర్శక బ్యాక్ మరియు గ్లిఫ్ లైట్ ఆర్క్‌లతో ఉన్న నమూనా Nothing Phone చిత్రం',
    },
    familyLabel: {
      en: 'Phone & CMF series',
      te: 'Phone & CMF సిరీస్',
    },
    keywords: ['nothing', 'glyph', 'phone 1', 'phone 2', '2a', 'cmf'],
    modelPlaceholder: {
      en: 'e.g. Nothing Phone (2a), Phone (2)',
      te: 'ఉదా. Nothing Phone (2a), Phone (2)',
    },
  },
  {
    id: 'oneplus',
    name: 'OnePlus',
    nameTe: 'OnePlus',
    featured: false,
    image: '/images/brands/oneplus.svg',
    imageAlt: {
      en: 'Example OnePlus smartphone illustration with circular corner camera disc',
      te: 'వృత్తాకార కెమెరా డిస్క్‌తో ఉన్న నమూనా OnePlus ఫోన్ చిత్రం',
    },
    familyLabel: {
      en: 'Number, R & Nord series',
      te: 'Number, R & Nord సిరీస్',
    },
    keywords: ['oneplus', 'nord', '11r', '12r', 'ce', '11', '12'],
    modelPlaceholder: {
      en: 'e.g. OnePlus 11R, Nord CE 4',
      te: 'ఉదా. OnePlus 11R, Nord CE 4',
    },
  },
  {
    id: 'xiaomi',
    name: 'Xiaomi',
    nameTe: 'Xiaomi',
    featured: false,
    image: '/images/brands/xiaomi.svg',
    imageAlt: {
      en: 'Example Xiaomi flagship smartphone illustration with square quad-lens island',
      te: 'చదరపు క్వాడ్-లెన్స్ మాడ్యూల్‌తో ఉన్న నమూనా Xiaomi ఫోన్ చిత్రం',
    },
    familyLabel: {
      en: 'Xiaomi flagship & Civi',
      te: 'Xiaomi ఫ్లాగ్‌షిప్ & Civi',
    },
    keywords: ['xiaomi', 'mi', '13', '14', 'civi', 'ultra'],
    modelPlaceholder: {
      en: 'e.g. Xiaomi 14, Xiaomi 13 Pro',
      te: 'ఉదా. Xiaomi 14, Xiaomi 13 Pro',
    },
  },
  {
    id: 'redmi',
    name: 'Redmi',
    nameTe: 'Redmi',
    featured: false,
    image: '/images/brands/redmi.svg',
    imageAlt: {
      en: 'Example Redmi smartphone illustration with dual-ring upper-left camera array',
      te: 'ఎగువ ఎడమవైపు కెమెరా రింగ్‌లతో ఉన్న నమూనా Redmi ఫోన్ చిత్రం',
    },
    familyLabel: {
      en: 'Redmi Note & number series',
      te: 'Redmi Note & నంబర్ సిరీస్',
    },
    keywords: ['redmi', 'note', '12', '13', '14', 'k50i', 'pro+'],
    modelPlaceholder: {
      en: 'e.g. Redmi Note 13 Pro',
      te: 'ఉదా. Redmi Note 13 Pro',
    },
  },
  {
    id: 'poco',
    name: 'POCO',
    nameTe: 'POCO',
    featured: false,
    image: '/images/brands/poco.svg',
    imageAlt: {
      en: 'Example POCO smartphone illustration with bold full-width dark camera visor',
      te: 'వెడల్పాటి కెమెరా బ్యాండ్‌తో ఉన్న నమూనా POCO ఫోన్ చిత్రం',
    },
    familyLabel: {
      en: 'F, X, M & C series',
      te: 'F, X, M & C సిరీస్',
    },
    keywords: ['poco', 'x6', 'f5', 'f6', 'm6', 'x5'],
    modelPlaceholder: {
      en: 'e.g. POCO X6 Pro, POCO F6',
      te: 'ఉదా. POCO X6 Pro, POCO F6',
    },
  },
  {
    id: 'realme',
    name: 'realme',
    nameTe: 'realme',
    featured: false,
    image: '/images/brands/realme.svg',
    imageAlt: {
      en: 'Example realme smartphone illustration with centered fluted-ring camera module',
      te: 'మధ్యలో వృత్తాకార కెమెరా మాడ్యూల్‌తో ఉన్న నమూనా realme ఫోన్ చిత్రం',
    },
    familyLabel: {
      en: 'GT, Number & Narzo series',
      te: 'GT, నంబర్ & Narzo సిరీస్',
    },
    keywords: ['realme', 'gt', 'narzo', '12 pro', '13 pro', 'p1'],
    modelPlaceholder: {
      en: 'e.g. realme 12 Pro+, Narzo 70',
      te: 'ఉదా. realme 12 Pro+, Narzo 70',
    },
  },
  {
    id: 'motorola',
    name: 'Motorola',
    nameTe: 'Motorola',
    featured: false,
    image: '/images/brands/motorola.svg',
    imageAlt: {
      en: 'Example Motorola smartphone illustration with contoured corner camera bump',
      te: 'కొనలో మృదువైన కెమెరా బంప్‌తో ఉన్న నమూనా Motorola ఫోన్ చిత్రం',
    },
    familyLabel: {
      en: 'Edge, Razr & Moto G series',
      te: 'Edge, Razr & Moto G సిరీస్',
    },
    keywords: ['motorola', 'moto', 'edge', 'g84', 'g85', 'g54', 'razr'],
    modelPlaceholder: {
      en: 'e.g. Edge 50 Pro, Moto G85',
      te: 'ఉదా. Edge 50 Pro, Moto G85',
    },
  },
  {
    id: 'honor',
    name: 'HONOR',
    nameTe: 'HONOR',
    featured: false,
    image: '/images/brands/honor.svg',
    imageAlt: {
      en: 'Example HONOR smartphone illustration with oval dual-ring rear camera island',
      te: 'ఓవల్ ఆకార కెమెరా ఐలాండ్‌తో ఉన్న నమూనా HONOR ఫోన్ చిత్రం',
    },
    familyLabel: {
      en: 'HONOR Magic & X series',
      te: 'HONOR Magic & X సిరీస్',
    },
    keywords: ['honor', '90', '200', 'magic', 'x9b'],
    modelPlaceholder: {
      en: 'e.g. HONOR 200, HONOR X9b',
      te: 'ఉదా. HONOR 200, HONOR X9b',
    },
  },
  {
    id: 'infinix',
    name: 'Infinix',
    nameTe: 'Infinix',
    featured: false,
    image: '/images/brands/infinix.svg',
    imageAlt: {
      en: 'Example Infinix smartphone illustration with triangular triple-ring camera cluster',
      te: 'త్రికోణ కెమెరా రింగ్‌లతో ఉన్న నమూనా Infinix ఫోన్ చిత్రం',
    },
    familyLabel: {
      en: 'Note, GT & Zero series',
      te: 'Note, GT & Zero సిరీస్',
    },
    keywords: ['infinix', 'gt', 'zero', 'note 40', 'hot'],
    modelPlaceholder: {
      en: 'e.g. Infinix Note 40 Pro, GT 20',
      te: 'ఉదా. Infinix Note 40 Pro, GT 20',
    },
  },
  {
    id: 'tecno',
    name: 'TECNO',
    nameTe: 'TECNO',
    featured: false,
    image: '/images/brands/tecno.svg',
    imageAlt: {
      en: 'Example TECNO smartphone illustration with geometric triple-lens island',
      te: 'జామెట్రిక్ ట్రిపుల్-లెన్స్ ఐలాండ్‌తో ఉన్న నమూనా TECNO ఫోన్ చిత్రం',
    },
    familyLabel: {
      en: 'Camon, Pova & Phantom series',
      te: 'Camon, Pova & Phantom సిరీస్',
    },
    keywords: ['tecno', 'camon', 'pova', 'spark', 'phantom'],
    modelPlaceholder: {
      en: 'e.g. Camon 30, Pova 6 Pro',
      te: 'ఉదా. Camon 30, Pova 6 Pro',
    },
  },
  {
    id: 'nokia',
    name: 'Nokia',
    nameTe: 'Nokia',
    featured: false,
    image: '/images/brands/nokia.svg',
    imageAlt: {
      en: 'Example Nokia smartphone illustration with clean centered vertical camera pill',
      te: 'మధ్యలో నిలువు కెమెరా మాడ్యూల్‌తో ఉన్న నమూనా Nokia ఫోన్ చిత్రం',
    },
    familyLabel: {
      en: 'Nokia G & X series',
      te: 'Nokia G & X సిరీస్',
    },
    keywords: ['nokia', 'g42', 'x30', 'hmd'],
    modelPlaceholder: {
      en: 'e.g. Nokia G42 5G',
      te: 'ఉదా. Nokia G42 5G',
    },
  },
  {
    id: 'other',
    name: 'Other brand',
    nameTe: 'ఇతర బ్రాండ్',
    featured: false,
    image: '/images/brands/other.svg',
    imageAlt: {
      en: 'Example unbranded smartphone silhouette for any other brand enquiry',
      te: 'ఏదైనా ఇతర బ్రాండ్ విచారణ కోసం నమూనా స్మార్ట్‌ఫోన్ చిత్రం',
    },
    familyLabel: {
      en: 'Enter any brand & model',
      te: 'ఏ బ్రాండ్ లేదా మోడల్ అయినా రాయండి',
    },
    keywords: ['other', 'sony', 'asus', 'rog', 'lenovo', 'lg', 'lava', 'micromax', 'htc'],
    modelPlaceholder: {
      en: 'e.g. Lava Agni 2, Asus ROG',
      te: 'ఉదా. Lava Agni 2, Asus ROG',
    },
  },
];

export const STORAGE_OPTIONS = ['64 GB', '128 GB', '256 GB', '512 GB', '1 TB'] as const;

export const BUDGET_PRESETS = ['10000', '15000', '25000', '40000'] as const;
