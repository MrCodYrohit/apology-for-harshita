import heroLetterImg from '../assets/images/hero_apology_letter_1797139032021.jpg';
import peacockKindnessImg from '../assets/images/peacock_feather_kindness_1797139028897.jpg';
import luffyZoroHorizonImg from '../assets/images/strawhat_ocean_horizon_1797139030171.jpg';
import newYearSkyImg from '../assets/images/new_year_night_sky_1797139030624.jpg';

export interface PromiseItem {
  id: string;
  title: string;
  detail: string;
}

export interface SazaOption {
  id: string;
  label: string;
  detail: string;
}

export const IMAGES = {
  heroLetter: heroLetterImg,
  peacockKindness: peacockKindnessImg,
  luffyZoroHorizon: luffyZoroHorizonImg,
  newYearSky: newYearSkyImg,
} as const;

export const PROMISES: PromiseItem[] = [
  {
    id: 'no-reels',
    title: 'No more forcing you to watch reels',
    detail: 'I know I overdid it that weekend. Never spamming reels or joking like that again — pakka promise.',
  },
  {
    id: 'take-scolding',
    title: 'Daat kha lunga, sun lunga, maar kha lunga',
    detail: 'Whatever scolding or anger you want to let out, I will listen quietly without making excuses.',
  },
  {
    id: 'be-thoughtful',
    title: 'Think before joking around',
    detail: 'Even if my intention is never to hurt you, your feelings matter more than any joke.',
  },
  {
    id: 'loyal-zoro',
    title: 'Stay a loyal friend like Zoro',
    detail: 'Respecting your space, keeping my word, and never giving you a reason to regret this second chance.',
  },
];

export const SAZA_OPTIONS: SazaOption[] = [
  {
    id: 'full-daat',
    label: 'Full daat session — zero excuses',
    detail: 'Scold me as much as you want on call or chat; I will listen quietly and accept every word.',
  },
  {
    id: 'treat',
    label: 'A treat of your choice',
    detail: 'Coffee, momos, dessert, or whatever you crave — completely on me, whenever you say.',
  },
  {
    id: 'reel-ban',
    label: 'Complete reel ban',
    detail: 'Not a single reel sent from my side unless you specifically ask for one.',
  },
  {
    id: 'handwritten-sorry',
    label: 'A proper handwritten apology note',
    detail: 'Written neatly on paper, no shortcuts, handed over or sent as proof.',
  },
];

export const EXTRA_APOLOGY_NOTES: { title: string; body: string }[] = [
  {
    title: 'I understand why you are still upset.',
    body: 'Tumne pehle hi kaha tha "mujhe mnana itna aasan nhi agar mai naraz hogyi toh" — and you were completely right. Take your time, I am not going anywhere. Just please know I am genuinely sorry, not just saying it for the sake of saying it.',
  },
  {
    title: 'Give me any saza you want, just talk once.',
    body: 'Sach me bura lag raha hai ki meri wajah se tum hurt hui. Ek baar daat lo, jo bolna hai bol lo, chahe do saza select kar lo upar — bas silence mat rakho, ek baar baat kar lo.',
  },
  {
    title: 'Still waiting like Zoro waits for his captain.',
    body: 'Even Bhagwan Krishna forgave 100 mistakes, and Luffy always forgives his friends. Meri bas yeh ek galti maaf kardo — 31st December ko tumhe phir se dost ki tarah Happy New Year wish karna chahta hoon.',
  },
];
