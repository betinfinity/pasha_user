/**
 * Every image in the app. Files are in public/images.
 * To serve them from ImageKit, upload that folder's contents there with the same names, then set
 * VITE_IMAGEKIT_URL=https://ik.imagekit.io/<your-id> and restart or rebuild.
 */
const BASE_URL = (import.meta.env.VITE_IMAGEKIT_URL || '/images').replace(/\/+$/, '');
const image = (path: string) => `${BASE_URL}/${path}`;

export const IMAGES = {
  logo: image('logo/logo.svg'),
  logoOnDark: image('logo/logo-on-dark.svg'),
  games: {
    superOver: image('games/super-over.svg'),
    topOfOff: image('games/top-of-off.svg'),
    wagonWheel: image('games/wagon-wheel.svg'),
    scorebook: image('games/scorebook.svg'),
    highCatch: image('games/high-catch.svg'),
    theToss: image('games/the-toss.svg'),
    middleIt: image('games/middle-it.svg'),
    fieldSetter: image('games/field-setter.svg'),
  },
  /** Home page. These pictures have English text drawn on them, except refer and wheel. */
  home: {
    galleGallants: image('home/galle-gallants.webp'),
    superAce: image('home/super-ace-1000.webp'),
    pass: image('home/betting-pass.webp'),
    antwerpAnchors: image('home/antwerp-anchors.webp'),
    commission: image('home/commission.webp'),
    ambassador: image('home/ambassador.webp'),
    register: image('home/register.webp'),
    passCard: image('home/betting-pass-card.webp'),
    refer: image('home/refer.webp'),
    wheel: image('home/wheel.gif'),
  },
  /** Offer banners, 1080x400, with English text drawn on them. The first four are 627x232 cuts from a screenshot. */
  offers: {
    bigBash: image('promotions/big-bash.webp'),
    countdownSpins: image('promotions/countdown-spins.webp'),
    countdownDraw: image('promotions/countdown-draw.webp'),
    countdownReferral: image('promotions/countdown-referral.webp'),
    slotsWelcome: image('promotions/slots-welcome.webp'),
    liveWelcome: image('promotions/live-welcome.webp'),
    sportsWelcome: image('promotions/sports-welcome.webp'),
    crashWelcome: image('promotions/crash-welcome.webp'),
    weekly: image('promotions/weekly-bonus.webp'),
    reload: image('promotions/reload-bonus.webp'),
    slotsCashback: image('promotions/slots-cashback.webp'),
    liveCashback: image('promotions/live-cashback.webp'),
    crashCashback: image('promotions/crash-cashback.webp'),
    birthday: image('promotions/birthday-bonus.webp'),
    refer: image('promotions/refer-a-friend.webp'),
    pass: image('promotions/betting-pass.webp'),
    commission: image('promotions/commission.webp'),
    usdt: image('promotions/usdt-bonus.webp'),
  },
  promotions: {
    daily: image('promotions/daily.svg'),
    wheel: image('promotions/wheel.svg'),
    ticket: image('promotions/ticket.svg'),
    welcome: image('promotions/welcome.svg'),
    friends: image('promotions/friends.svg'),
    pass: image('promotions/pass.svg'),
  },
  gameBanners: {
    all: image('games/banner.svg'),
    slots: image('banners/slots.webp'),
    live: image('banners/live.webp'),
    crash: image('banners/crash.webp'),
    cricket: image('banners/cricket.webp'),
    table: image('banners/table.webp'),
    fast: image('banners/fast.webp'),
    fishing: image('banners/fishing.webp'),
  },
  gameIcons: {
    slots: image('icons/slots.svg'),
    live: image('icons/live.svg'),
    crash: image('icons/crash.svg'),
    cricket: image('icons/cricket.svg'),
    table: image('icons/table.svg'),
    fast: image('icons/fast.svg'),
    fishing: image('icons/fishing.svg'),
  },
  /** Badge on menu links with tag 'hot'. */
  hot: image('icons/hot.png'),
  /** Round flags in the language dialog and the currency list. */
  flags: {
    india: image('flags/india.svg'),
    bangladesh: image('flags/bangladesh.svg'),
  },
  /** Payment logos, transparent. Always show them on a light tile. */
  payments: {
    nagad: image('payments/nagad.webp'),
    nagadSend: image('payments/nagad-send.webp'),
    nagadPayment: image('payments/nagad-payment.webp'),
    bkashSend: image('payments/bkash-send.webp'),
    bkash: image('payments/bkash.webp'),
    bkashPayment: image('payments/bkash-payment.webp'),
    upay: image('payments/upay.webp'),
    usdt: image('payments/usdt.webp'),
  },
  referral: {
    banner: image('referral/banner.webp'),
    coin: image('referral/coin.webp'),
  },
  /** Betting Pass page. Cut from a screenshot. */
  pass: {
    background: image('pass/background.webp'),
    card: image('pass/card.webp'),
    tiger: image('pass/tiger.webp'),
    chest: image('pass/chest.webp'),
  },
  vip: {
    member: image('vip/member.webp'),
    bronze: image('vip/bronze.svg'),
    silver: image('vip/silver.svg'),
    gold: image('vip/gold.svg'),
    emerald: image('vip/emerald.svg'),
    sapphire: image('vip/sapphire.svg'),
    platinum: image('vip/platinum.svg'),
    diamond: image('vip/diamond.svg'),
  },
  /** Logos in the footer. */
  footer: {
    official: image('footer/official.png'),
    adult: image('footer/18-plus.svg'),
    gamcare: image('footer/gamcare.svg'),
    facebook: image('footer/facebook.svg'),
    youtube: image('footer/youtube.svg'),
    telegram: image('footer/telegram.svg'),
    paytm: image('footer/paytm.svg'),
    phonepe: image('footer/phonepe.svg'),
    upi: image('footer/upi.svg'),
    bankDeposit: image('footer/bank-deposit.svg'),
    samiraMahiKhan: image('footer/samira-mahi-khan.png'),
    apuBiswas: image('footer/apu-biswas.png'),
    vegasVikings: image('footer/vegas-vikings.png'),
    sudurpaschimRoyals: image('footer/sudurpaschim-royals.png'),
    teluguWarriors: image('footer/telugu-warriors.png'),
    colomboStrikers: image('footer/colombo-strikers.png'),
    grandCaymanJaguars: image('footer/grand-cayman-jaguars.png'),
    montrealTigers: image('footer/montreal-tigers.png'),
    dambullaAura: image('footer/dambulla-aura.png'),
    northernWarriors: image('footer/northern-warriors.png'),
  },
  pages: {
    register: image('pages/register.webp'),
    gift: image('pages/gift.svg'),
    ticket: image('pages/ticket.svg'),
    crown: image('pages/crown.svg'),
  },
  rewards: {
    goldenBat: image('rewards/golden-bat.svg'),
    nightBall: image('rewards/night-ball.svg'),
    captainCap: image('rewards/captain-cap.svg'),
    trophyBadge: image('rewards/trophy-badge.svg'),
    stadiumFrame: image('rewards/stadium-frame.svg'),
    teamShirt: image('rewards/team-shirt.svg'),
  },
};

/** Picture of a provider game. `id` comes from its name: see providerGames.ts. */
export const providerGameImage = (category: string, id: string) =>
  image(`games/${category}/${id}.webp`);
