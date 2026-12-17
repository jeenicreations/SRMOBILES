import type { Language } from '../utils/whatsapp';

export interface SiteCopy {
  nav: {
    shop: string;
    repairs: string;
    accessories: string;
    about: string;
    visit: string;
    whatsappCta: string;
    menuOpen: string;
    menuClose: string;
    skipToContent: string;
  };
  hero: {
    location: string;
    headline: string;
    supporting: string;
    primaryCta: string;
    secondaryCta: string;
    dragHint: string;
    frontBtn: string;
    backBtn: string;
    viewerLabel: string;
    staticNote: string;
    quickWhatsapp: string;
  };
  shop: {
    eyebrow: string;
    heading: string;
    subheading: string;
    confirmedStockTitle: string;
    confirmedStockNote: string;
    confirmedStockAsk: string;
    exampleSectionNote: string;
    exampleBadge: string;
    searchLabel: string;
    searchPlaceholder: string;
    clearSearch: string;
    budgetShortcut: string;
    showAllBrands: string;
    showFeaturedBrands: string;
    noMatchTitle: string;
    noMatchBody: string;
    askAboutTyped: string;
    panelTitle: string;
    panelBudgetTitle: string;
    panelClose: string;
    brandLabel: string;
    customBrandLabel: string;
    customBrandPlaceholder: string;
    modelLabel: string;
    modelPlaceholder: string;
    storageLabel: string;
    storageAny: string;
    budgetLabel: string;
    budgetPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    draftPreviewLabel: string;
    checkWhatsappBtn: string;
    shopConfirmNote: string;
    validationNeedInput: string;
  };
  repairs: {
    eyebrow: string;
    heading: string;
    subheading: string;
    disclaimer: string;
    issueGroupLabel: string;
    modelLabel: string;
    modelPlaceholder: string;
    detailsLabel: string;
    detailsPlaceholder: string;
    submitBtn: string;
    errNoModel: string;
    errNoIssue: string;
    draftPreviewLabel: string;
  };
  accessories: {
    eyebrow: string;
    heading: string;
    subheading: string;
    exampleTag: string;
    selectedTag: string;
    selectItemBtn: string;
    modelLabel: string;
    modelPlaceholder: string;
    checkFitBtn: string;
  };
  founder: {
    eyebrow: string;
    heading: string;
    name: string;
    role: string;
    bio: string;
    altText: string;
  };
  visit: {
    eyebrow: string;
    heading: string;
    addressLabel: string;
    whatsappLabel: string;
    chatBtn: string;
    mapBtn: string;
    copyNumber: string;
    copiedNumber: string;
    disclaimer: string;
  };
  stickyBar: {
    whatsappLabel: string;
    copyLabel: string;
    copiedLabel: string;
  };
  footer: {
    tagline: string;
    rights: string;
  };
}

export const TRANSLATIONS: Record<Language, SiteCopy> = {
  en: {
    nav: {
      shop: 'Shop',
      repairs: 'Repairs',
      accessories: 'Accessories',
      about: 'About',
      visit: 'Visit Us',
      whatsappCta: 'WhatsApp',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      skipToContent: 'Skip to main content',
    },
    hero: {
      location: 'Clock Tower Center, Darsi',
      headline: 'Second-hand phones in Darsi',
      supporting:
        'Tell us your budget or the model you want. We also repair phones and stock covers and screen guards.',
      primaryCta: 'Browse phones',
      secondaryCta: 'Request a repair',
      dragHint: 'Drag to rotate',
      frontBtn: 'Front',
      backBtn: 'Back',
      viewerLabel: 'Interactive smartphone preview',
      staticNote: 'Unbranded reference handset',
      quickWhatsapp: 'Ask on WhatsApp',
    },
    shop: {
      eyebrow: 'Second-hand phones',
      heading: 'Enquire across all brands',
      subheading:
        'Pick a phone family, search any model, or share your budget. Actual stock, condition, photos and prices are confirmed directly by the shop on WhatsApp.',
      confirmedStockTitle: 'Confirmed in-store stock',
      confirmedStockNote: 'Verified units shared by SR MOBILES. Visit or message to reserve an inspection.',
      confirmedStockAsk: 'Ask about this phone',
      exampleSectionNote: 'Illustrative brand silhouettes — ask on WhatsApp for today’s actual phones and photos.',
      exampleBadge: 'Example',
      searchLabel: 'Search by brand or model',
      searchPlaceholder: 'Search brand or model (e.g. iPhone 13, Galaxy A54, vivo V30)',
      clearSearch: 'Clear',
      budgetShortcut: 'Only know your budget?',
      showAllBrands: 'Show all brands',
      showFeaturedBrands: 'Show top 7 brands',
      noMatchTitle: 'No preset brand matched',
      noMatchBody: 'We support enquiries for any brand or model.',
      askAboutTyped: 'Ask about this phone',
      panelTitle: 'Check availability on WhatsApp',
      panelBudgetTitle: 'Find a phone by budget',
      panelClose: 'Close panel',
      brandLabel: 'Brand',
      customBrandLabel: 'Brand name',
      customBrandPlaceholder: 'Enter brand name (optional)',
      modelLabel: 'Model (optional)',
      modelPlaceholder: 'e.g. iPhone 13, Galaxy A54',
      storageLabel: 'Preferred storage (optional)',
      storageAny: 'Any storage',
      budgetLabel: 'Budget in ₹ (optional)',
      budgetPlaceholder: 'e.g. 25000',
      notesLabel: 'Preferences (optional)',
      notesPlaceholder: 'e.g. 5G, good camera, clean condition',
      draftPreviewLabel: 'WhatsApp message draft',
      checkWhatsappBtn: 'Check availability on WhatsApp',
      shopConfirmNote: 'Availability, condition, photos and final price are confirmed by SR MOBILES.',
      validationNeedInput: 'Please choose a brand, enter a model, or enter your budget in rupees.',
    },
    repairs: {
      eyebrow: 'Mobile repairs',
      heading: 'What’s wrong with your phone?',
      subheading:
        'Select the issue and tell us your phone brand or model. We check feasibility, repair cost and timing after reviewing your enquiry.',
      disclaimer:
        'Enquiry only — SR MOBILES is an independent repair centre and confirms parts, estimate and timing directly. Never share passcodes or IMEI online.',
      issueGroupLabel: 'Select an issue category',
      modelLabel: 'Phone brand or model',
      modelPlaceholder: 'e.g. Samsung Galaxy A54, iPhone 12',
      detailsLabel: 'Optional details',
      detailsPlaceholder: 'e.g. Charging cable feels loose, cracked corner glass',
      submitBtn: 'Ask for a repair estimate',
      errNoModel: 'Please enter your phone brand or model.',
      errNoIssue: 'Please choose what issue your phone is having.',
      draftPreviewLabel: 'WhatsApp repair draft',
    },
    accessories: {
      eyebrow: 'Covers & protection',
      heading: 'Pouches, back covers & screen guards',
      subheading:
        'Choose an accessory type and enter your phone model to check fit and price with the shop.',
      exampleTag: 'Example',
      selectedTag: 'Selected',
      selectItemBtn: 'Select',
      modelLabel: 'Your phone model (optional)',
      modelPlaceholder: 'e.g. vivo V30, Redmi Note 13',
      checkFitBtn: 'Check fit & price on WhatsApp',
    },
    founder: {
      eyebrow: 'Meet the founder',
      heading: 'Trusted local guidance in Darsi',
      name: 'BADAMSIVA KOTIREDDY',
      role: 'Founder, SR MOBILES',
      bio: 'Looking for a phone within your budget? Visit SR MOBILES at Clock Tower Center in Darsi. Bring your current phone if you need help with a repair or want to check the fit of a cover.',
      altText: 'BADAMSIVA KOTIREDDY, founder of SR MOBILES',
    },
    visit: {
      eyebrow: 'Store location',
      heading: 'Visit SR MOBILES',
      addressLabel: 'Address',
      whatsappLabel: 'WhatsApp',
      chatBtn: 'Chat on WhatsApp',
      mapBtn: 'Find Clock Tower Center',
      copyNumber: 'Copy number',
      copiedNumber: 'Copied',
      disclaimer:
        'Independent multi-brand second-hand phone shop and repair centre. Availability, condition, price and repair estimates are confirmed directly at the shop or on WhatsApp.',
    },
    stickyBar: {
      whatsappLabel: 'Chat on WhatsApp',
      copyLabel: 'Copy 98480 41423',
      copiedLabel: 'Number copied',
    },
    footer: {
      tagline: 'Second-hand phones, mobile repairs & accessories — Clock Tower Center, Darsi.',
      rights: 'SR MOBILES · Darsi, Andhra Pradesh',
    },
  },
  te: {
    nav: {
      shop: 'షాప్',
      repairs: 'రిపేర్లు',
      accessories: 'యాక్సెసరీలు',
      about: 'మా గురించి',
      visit: 'సందర్శించండి',
      whatsappCta: 'WhatsApp',
      menuOpen: 'మెనూ తెరవండి',
      menuClose: 'మెనూ మూసివేయండి',
      skipToContent: 'ప్రధాన విషయానికి వెళ్ళండి',
    },
    hero: {
      location: 'క్లాక్ టవర్ సెంటర్, దర్శి',
      headline: 'దర్శిలో సెకండ్ హ్యాండ్ ఫోన్లు',
      supporting:
        'మీ బడ్జెట్ లేదా మీకు కావాల్సిన మోడల్ చెప్పండి. మా దగ్గర మొబైల్ రిపేర్లు కూడా చేస్తాం. కవర్లు, స్క్రీన్ గార్డులు అందుబాటులో ఉన్నాయి.',
      primaryCta: 'ఫోన్లు చూడండి',
      secondaryCta: 'రిపేర్ కోసం అడగండి',
      dragHint: 'తిప్పడానికి డ్రాగ్ చేయండి',
      frontBtn: 'ముందు వైపు',
      backBtn: 'వెనుక వైపు',
      viewerLabel: 'ఇంటరాక్టివ్ స్మార్ట్‌ఫోన్ ప్రివ్యూ',
      staticNote: 'బ్రాండ్ లేని నమూనా ఫోన్',
      quickWhatsapp: 'WhatsApp లో అడగండి',
    },
    shop: {
      eyebrow: 'సెకండ్ హ్యాండ్ ఫోన్లు',
      heading: 'అన్ని బ్రాండ్ల ఫోన్లపై విచారించండి',
      subheading:
        'మీకు కావాల్సిన బ్రాండ్ ఎంచుకోండి, మోడల్ శోధించండి లేదా మీ బడ్జెట్ చెప్పండి. అసలు స్టాక్, కండిషన్, ఫోటోలు మరియు ధరను షాపు వారు WhatsApp ద్వారా తెలియజేస్తారు.',
      confirmedStockTitle: 'షాపులో ప్రస్తుతం ఉన్న ఫోన్లు',
      confirmedStockNote: 'SR MOBILES ధృవీకరించిన ఫోన్లు. చూసేందుకు షాపుకు రండి లేదా మెసేజ్ చేయండి.',
      confirmedStockAsk: 'ఈ ఫోన్ గురించి అడగండి',
      exampleSectionNote: 'ఇవి నమూనా చిత్రాలు మాత్రమే — నేటి అసలు స్టాక్ మరియు ఫోటోల కోసం WhatsApp లో అడగండి.',
      exampleBadge: 'నమూనా',
      searchLabel: 'బ్రాండ్ లేదా మోడల్ ద్వారా శోధించండి',
      searchPlaceholder: 'బ్రాండ్ లేదా మోడల్ టైప్ చేయండి (ఉదా. iPhone 13, Galaxy A54, vivo V30)',
      clearSearch: 'తొలగించు',
      budgetShortcut: 'బడ్జెట్ మాత్రమే తెలుసా?',
      showAllBrands: 'అన్ని బ్రాండ్లు చూడండి',
      showFeaturedBrands: 'ప్రధాన 7 బ్రాండ్లు చూడండి',
      noMatchTitle: 'ఈ పేరుతో జాబితాలో బ్రాండ్ లేదు',
      noMatchBody: 'మీరు ఏ బ్రాండ్ లేదా మోడల్ గురించైనా అడగవచ్చు.',
      askAboutTyped: 'ఈ ఫోన్ గురించి అడగండి',
      panelTitle: 'WhatsApp లో లభ్యతను అడగండి',
      panelBudgetTitle: 'బడ్జెట్ ప్రకారం ఫోన్ అడగండి',
      panelClose: 'మూసివేయండి',
      brandLabel: 'బ్రాండ్',
      customBrandLabel: 'బ్రాండ్ పేరు',
      customBrandPlaceholder: 'బ్రాండ్ పేరు రాయండి (ఐచ్ఛికం)',
      modelLabel: 'మోడల్ (ఐచ్ఛికం)',
      modelPlaceholder: 'ఉదా. iPhone 13, Galaxy A54',
      storageLabel: 'స్టోరేజ్ (ఐచ్ఛికం)',
      storageAny: 'ఏదైనా పర్వాలేదు',
      budgetLabel: 'బడ్జెట్ ₹ లో (ఐచ్ఛికం)',
      budgetPlaceholder: 'ఉదా. 25000',
      notesLabel: 'ఇతర వివరాలు (ఐచ్ఛికం)',
      notesPlaceholder: 'ఉదా. 5G, మంచి కెమెరా, క్లీన్ కండిషన్',
      draftPreviewLabel: 'WhatsApp మెసేజ్ నమూనా',
      checkWhatsappBtn: 'WhatsApp లో లభ్యత చూడండి',
      shopConfirmNote: 'లభ్యత, కండిషన్, అసలు ఫోటోలు మరియు ధరను SR MOBILES నిర్ధారిస్తుంది.',
      validationNeedInput: 'దయచేసి బ్రాండ్ ఎంచుకోండి, మోడల్ రాయండి లేదా మీ బడ్జెట్ నమోదు చేయండి.',
    },
    repairs: {
      eyebrow: 'మొబైల్ రిపేర్లు',
      heading: 'మీ ఫోన్‌లో ఏం సమస్య ఉంది?',
      subheading:
        'సమస్యను ఎంచుకుని మీ ఫోన్ బ్రాండ్ లేదా మోడల్ రాయండి. రిపేర్ ఖర్చు మరియు సమయాన్ని షాపు వారు తెలియజేస్తారు.',
      disclaimer:
        'ఇది విచారణ మాత్రమే — SR MOBILES స్వతంత్ర రిపేర్ సెంటర్. పార్ట్స్, ఖర్చు మరియు సమయాన్ని షాపు వారు నిర్ధారిస్తారు. పాస్‌కోడ్ లేదా IMEI పంపకండి.',
      issueGroupLabel: 'సమస్య రకాన్ని ఎంచుకోండి',
      modelLabel: 'ఫోన్ బ్రాండ్ లేదా మోడల్',
      modelPlaceholder: 'ఉదా. Samsung Galaxy A54, iPhone 12',
      detailsLabel: 'అదనపు వివరాలు (ఐచ్ఛికం)',
      detailsPlaceholder: 'ఉదా. ఛార్జింగ్ పిన్ లూజ్‌గా ఉంది, స్క్రీన్ కార్నర్ పగిలింది',
      submitBtn: 'రిపేర్ ఖర్చు అడగండి',
      errNoModel: 'దయచేసి మీ ఫోన్ బ్రాండ్ లేదా మోడల్ నమోదు చేయండి.',
      errNoIssue: 'దయచేసి మీ ఫోన్‌లో ఉన్న సమస్యను ఎంచుకోండి.',
      draftPreviewLabel: 'WhatsApp రిపేర్ మెసేజ్',
    },
    accessories: {
      eyebrow: 'కవర్లు & రక్షణ',
      heading: 'పౌచ్‌లు, బ్యాక్ కవర్లు & స్క్రీన్ గార్డులు',
      subheading:
        'మీకు కావాల్సినదాన్ని ఎంచుకుని మీ ఫోన్ మోడల్ రాయండి. సరిపోయే రకం మరియు ధరను WhatsApp లో అడగండి.',
      exampleTag: 'నమూనా',
      selectedTag: 'ఎంచుకున్నారు',
      selectItemBtn: 'ఎంచుకోండి',
      modelLabel: 'మీ ఫోన్ మోడల్ (ఐచ్ఛికం)',
      modelPlaceholder: 'ఉదా. vivo V30, Redmi Note 13',
      checkFitBtn: 'WhatsApp లో ఫిట్ & ధర అడగండి',
    },
    founder: {
      eyebrow: 'వ్యవస్థాపకుల పరిచయం',
      heading: 'దర్శిలో నమ్మకమైన మొబైల్ సేవలు',
      name: 'BADAMSIVA KOTIREDDY',
      role: 'వ్యవస్థాపకులు, SR MOBILES',
      bio: 'మీ బడ్జెట్‌లో ఫోన్ కోసం చూస్తున్నారా? దర్శిలోని క్లాక్ టవర్ సెంటర్‌లో ఉన్న SR MOBILES‌కి రండి. రిపేర్ సహాయం కావాలన్నా లేదా కవర్ సరిపోతుందో లేదో చూడాలన్నా మీ ప్రస్తుత ఫోన్‌ను తీసుకురండి.',
      altText: 'BADAMSIVA KOTIREDDY, SR MOBILES వ్యవస్థాపకులు',
    },
    visit: {
      eyebrow: 'షాపు చిరునామా',
      heading: 'SR MOBILES‌ని సందర్శించండి',
      addressLabel: 'చిరునామా',
      whatsappLabel: 'WhatsApp',
      chatBtn: 'WhatsApp లో చాట్ చేయండి',
      mapBtn: 'క్లాక్ టవర్ సెంటర్‌ను కనుగొనండి',
      copyNumber: 'నంబర్ కాపీ చేయండి',
      copiedNumber: 'కాపీ అయింది',
      disclaimer:
        'స్వతంత్ర మల్టీ-బ్రాండ్ సెకండ్ హ్యాండ్ మొబైల్ షాపు మరియు రిపేర్ సెంటర్. లభ్యత, కండిషన్, ధర మరియు రిపేర్ అంచనాలు షాపులో లేదా WhatsApp లో నిర్ధారించబడతాయి.',
    },
    stickyBar: {
      whatsappLabel: 'WhatsApp లో చాట్ చేయండి',
      copyLabel: '98480 41423 కాపీ',
      copiedLabel: 'నంబర్ కాపీ అయింది',
    },
    footer: {
      tagline: 'సెకండ్ హ్యాండ్ ఫోన్లు, మొబైల్ రిపేర్లు & యాక్సెసరీలు — క్లాక్ టవర్ సెంటర్, దర్శి.',
      rights: 'SR MOBILES · దర్శి, ఆంధ్రప్రదేశ్',
    },
  },
};
