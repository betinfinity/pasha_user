import { IMAGES } from './images';

const { footer } = IMAGES;

export const ambassadors = [
  { name: 'Samira Mahi Khan', years: '2024/2025', image: footer.samiraMahiKhan },
  { name: 'Apu Biswas', years: '2023/2024', image: footer.apuBiswas },
];
export const sponsorships = [
  { name: 'Vegas Vikings', years: '2025/2026', image: footer.vegasVikings },
  { name: 'Sudurpaschim Royals', years: '2024/2025', image: footer.sudurpaschimRoyals },
  { name: 'Telugu Warriors', years: '2024/2025', image: footer.teluguWarriors },
  { name: 'Colombo Strikers', years: '2024/2025', image: footer.colomboStrikers },
  { name: 'Grand Cayman Jaguars', years: '2024/2025', image: footer.grandCaymanJaguars },
  { name: 'Montreal Tigers', years: '2023/2024', image: footer.montrealTigers },
  { name: 'Dambulla Aura', years: '2023/2024', image: footer.dambullaAura },
  { name: 'Northern Warriors', years: '2023/2024', image: footer.northernWarriors },
];
export const paymentMethods = [
  { name: 'Paytm', image: footer.paytm },
  { name: 'PhonePe', image: footer.phonepe },
  { name: 'UPI', image: footer.upi },
  { name: 'Bank deposit', image: footer.bankDeposit },
];
/** TODO(T-16): add each page's address. Without `url`, the icon is shown but isn't a link. */
export const socials: { name: string; image: string; url?: string }[] = [
  { name: 'Facebook', image: footer.facebook },
  { name: 'YouTube', image: footer.youtube },
  { name: 'Telegram', image: footer.telegram, url: 'https://t.me/BABU88OfficialIndia' },
];
