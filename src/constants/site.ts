/** PLACEHOLDER: replace with the real support address before launch. */
export const SUPPORT_EMAIL = 'support@example.com';

interface Partner {
  name: string;
  season: string;
  /** From IMAGES, about 80x80 and transparent. Initials are shown until there is one. */
  logo?: string;
}

/** Footer lists. Names are not translated. */
export const AMBASSADORS: Partner[] = [
  { name: 'Samira Mahi Khan', season: '2024/2025' },
  { name: 'Apu Biswas', season: '2023/2024' },
];
export const SPONSORSHIPS: Partner[] = [
  { name: 'Vegas Vikings', season: '2025/2026' },
  { name: 'Sudurpaschim Royals', season: '2024/2025' },
  { name: 'Telugu Warriors', season: '2024/2025' },
  { name: 'Colombo Strikers', season: '2024/2025' },
  { name: 'Grand Cayman Jaguars', season: '2024/2025' },
  { name: 'Montreal Tigers', season: '2023/2024' },
  { name: 'Dambulla Aura', season: '2023/2024' },
  { name: 'Northern Warriors', season: '2023/2024' },
];
export const PAYMENT_METHODS = ['Paytm', 'PhonePe', 'UPI', 'Bank Deposit'];

/** An icon without an address is shown but can't be clicked. */
export const SOCIAL_LINKS = {
  facebook: '',
  youtube: '',
  telegram: 'https://t.me/BABU88OfficialIndia',
};
