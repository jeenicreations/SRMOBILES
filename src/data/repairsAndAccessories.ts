import type { AccessoryId, RepairIssueId } from '../utils/whatsapp';

export interface RepairCategory {
  id: RepairIssueId;
  label: {
    en: string;
    te: string;
  };
  hint: {
    en: string;
    te: string;
  };
}

export const REPAIR_CATEGORIES: RepairCategory[] = [
  {
    id: 'display',
    label: { en: 'Display or touch', te: 'డిస్‌ప్లే లేదా టచ్' },
    hint: { en: 'Cracked glass, lines or dead touch', te: 'పగిలిన గ్లాస్, గీతలు లేదా టచ్ పనిచేయకపోవడం' },
  },
  {
    id: 'battery',
    label: { en: 'Battery', te: 'బ్యాటరీ' },
    hint: { en: 'Fast drain or swelling', te: 'వేగంగా ఛార్జ్ తగ్గడం లేదా ఉబ్బడం' },
  },
  {
    id: 'charging',
    label: { en: 'Charging', te: 'ఛార్జింగ్' },
    hint: { en: 'Loose port or not charging', te: 'లూజ్ పిన్ లేదా ఛార్జ్ అవ్వకపోవడం' },
  },
  {
    id: 'audio',
    label: { en: 'Speaker or mic', te: 'స్పీకర్ లేదా మైక్' },
    hint: { en: 'Low volume or call audio issue', te: 'తక్కువ సౌండ్ లేదా కాల్‌లో మాట వినిపించకపోవడం' },
  },
  {
    id: 'camera',
    label: { en: 'Camera', te: 'కెమెరా' },
    hint: { en: 'Blurry lens or camera glass', te: 'బ్లర్ ఫోటోలు లేదా కెమెరా గ్లాస్' },
  },
  {
    id: 'software',
    label: { en: 'Software', te: 'సాఫ్ట్‌వేర్' },
    hint: { en: 'Boot loop, lag or update issue', te: 'హ్యాంగ్ అవ్వడం, రీస్టార్ట్ లేదా అప్‌డేట్ సమస్య' },
  },
  {
    id: 'other',
    label: { en: 'Other issues', te: 'ఇతర సమస్యలు' },
    hint: { en: 'Water damage, buttons or back glass', te: 'నీరు పడటం, బటన్లు లేదా బ్యాక్ గ్లాస్' },
  },
];

export interface AccessoryItem {
  id: AccessoryId;
  title: {
    en: string;
    te: string;
  };
  subtitle: {
    en: string;
    te: string;
  };
  image: string;
  imageAlt: {
    en: string;
    te: string;
  };
}

export const ACCESSORIES: AccessoryItem[] = [
  {
    id: 'pouch',
    title: { en: 'Mobile pouches', te: 'మొబైల్ పౌచ్‌లు' },
    subtitle: {
      en: 'Everyday slip-in and protective pouches',
      te: 'రోజువారీ రక్షణ కోసం నాణ్యమైన పౌచ్‌లు',
    },
    image: '/images/accessories/pouches.svg',
    imageAlt: {
      en: 'Example close-up illustration of a protective stitched mobile pouch',
      te: 'రక్షణ కల్పించే నమూనా మొబైల్ పౌచ్ దగ్గరి చిత్రం',
    },
  },
  {
    id: 'cover',
    title: { en: 'Back covers', te: 'బ్యాక్ కవర్లు' },
    subtitle: {
      en: 'Matte, clear and camera-bump protective cases',
      te: 'మ్యాట్, క్లియర్ మరియు కెమెరా రక్షణ కవర్లు',
    },
    image: '/images/accessories/covers.svg',
    imageAlt: {
      en: 'Example close-up illustration of matte and clear protective back covers',
      te: 'మ్యాట్ మరియు క్లియర్ నమూనా బ్యాక్ కవర్ల దగ్గరి చిత్రం',
    },
  },
  {
    id: 'guard',
    title: { en: 'Screen guards', te: 'స్క్రీన్ గార్డులు' },
    subtitle: {
      en: 'Edge-to-edge and standard tempered glass',
      te: 'టెంపర్డ్ గ్లాస్ మరియు స్క్రీన్ ప్రొటెక్టర్లు',
    },
    image: '/images/accessories/guards.svg',
    imageAlt: {
      en: 'Example close-up illustration of a clear tempered glass screen guard',
      te: 'స్పష్టమైన టెంపర్డ్ గ్లాస్ స్క్రీన్ గార్డ్ దగ్గరి చిత్రం',
    },
  },
];
