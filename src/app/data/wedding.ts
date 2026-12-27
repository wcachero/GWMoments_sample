/**
 * All wedding content lives here so the components stay presentational.
 */
export interface WeddingEvent {
  readonly title: string;
  readonly kicker: string;
  readonly time: string;
  readonly venue: string;
  readonly address: string;
  /** Location query used to build the Google Maps embed + link. */
  readonly mapQuery: string;
  /** Optional venue photo (path under /public). Shown only if the file loads. */
  readonly photo?: string;
  readonly landmark: string;
  readonly parking: string;
}

export interface DayBeat {
  readonly time: string;
  readonly title: string;
  readonly detail: string;
}

export interface WeddingRite {
  readonly name: string;
  readonly meaning: string;
}

export interface DressSwatch {
  readonly name: string;
  readonly color: string;
}

export interface DressSide {
  readonly label: string;
  readonly image: string;
}

export interface DressRow {
  readonly kicker: string;
  readonly title: string;
  readonly sides: readonly DressSide[];
}

export interface DressLook {
  readonly kicker: string;
  readonly title: string;
  readonly image: string;
  /** Full-width plate. Pair looks sit two across. */
  readonly wide?: boolean;
  /** Optional external reference (e.g. similar dress shopping link). */
  readonly referenceUrl?: string;
  readonly referenceLabel?: string;
}

export interface Wedding {
  readonly groom: string;
  readonly bride: string;
  readonly monogram: string;
  /** ISO date used for the live countdown. */
  readonly dateIso: string;
  readonly dateShort: string;
  readonly dateLong: { readonly month: string; readonly monthShort: string; readonly day: string; readonly year: string; readonly weekday: string };
  readonly ceremonyTime: string;
  readonly heroPhoto: string;
  /** Optional WebP twin of heroPhoto for faster social/mobile loads. */
  readonly heroPhotoWebp?: string;
  readonly envelopePhoto: string;
  /** Optional WebP twin of envelopePhoto for faster first paint. */
  readonly envelopePhotoWebp?: string;
  readonly saveTheDatePhoto: string;
  readonly gallery: readonly string[];
  readonly ceremony: WeddingEvent;
  readonly reception: WeddingEvent;
  readonly weather: string;
  readonly gifts: string;
  /** Optional monetary gift details shown in the Gifts section. */
  readonly monetaryGift: {
    readonly note: string;
    readonly gcashName: string;
    /** Public path to the GCash QR image. */
    readonly qrImage: string;
  };
  readonly hashtags: readonly string[];
  readonly schedule: readonly DayBeat[];
  readonly rites: readonly WeddingRite[];
  readonly dressCode: {
    readonly title: string;
    readonly rows: readonly DressRow[];
    readonly sponsors: readonly DressLook[];
    readonly party: readonly DressLook[];
    readonly swatches: readonly DressSwatch[];
    readonly note: string;
  };
  readonly rsvp: {
    readonly note: string;
    /** Soft deadline shown on the invitation (e.g. November 30, 2026). */
    readonly deadline: string;
    /** Explicit ISO cutoff (end of deadline day in PHT) used to suppress past-due RSVP notifications. */
    readonly deadlineIso: string;
    readonly contacts: readonly {
      readonly name: string;
      readonly label: string;
      readonly url: string;
    }[];
    readonly reservedNote: string;
    /** Adult-only celebration note shown near RSVP. */
    readonly adultsOnlyNote: string;
    /** Named-guests-only note shown near RSVP. */
    readonly namedGuestsNote: string;
    /** Warning modal copy after the guest taps Send RSVP. */
    readonly submitWarning: string;
  };
  readonly entourage: {
    readonly parentsOfGroom: readonly string[];
    readonly parentsOfBride: readonly string[];
    readonly principalSponsors: readonly { readonly gentlemen: string; readonly ladies: string }[];
    readonly bestMan: string;
    readonly maidOfHonor: string;
    readonly secondarySponsors: readonly {
      readonly role: string;
      /** Primary pair (top row, two columns). */
      readonly primary: { readonly left: string; readonly right: string };
      /** Optional second pair (bottom row, two columns). */
      readonly secondary?: { readonly left: string; readonly right: string };
    }[];
    readonly bridalParty: readonly { readonly groomsman: string; readonly bridesmaid: string }[];
    readonly bearers: readonly { readonly role: string; readonly name: string }[];
    readonly flowerGirls: readonly string[];
    readonly littleGroom: string;
    readonly littleBride: string;
  };
  readonly socials: readonly { readonly label: string; readonly url: string; readonly icon: 'facebook' | 'instagram' | 'tiktok' | 'email' }[];
}

export const WEDDING: Wedding = {
  groom: 'Gabriel',
  bride: 'Camille',
  monogram: 'G & C',
  dateIso: '2027-10-18T14:00:00+08:00',
  dateShort: '10.18.27',
  dateLong: { month: 'October', monthShort: 'Oct', day: '18', year: '2027', weekday: 'Monday' },
  ceremonyTime: 'Ceremony',
  heroPhoto: 'images/hero.jpg',
  heroPhotoWebp: 'images/hero.webp',
  envelopePhoto: 'images/envelope.jpg',
  envelopePhotoWebp: 'images/envelope.webp',
  saveTheDatePhoto: 'images/moments/08.jpg',
  gallery: [
    'images/moments/01.jpg',
    'images/moments/02.jpg',
    'images/moments/03.jpg',
    'images/moments/04.jpg',
    'images/moments/05.jpg',
    'images/moments/06.jpg',
    'images/moments/07.jpg',
    'images/moments/09.jpg',
    'images/moments/10.jpg',
    'images/moments/12.jpg',
  ],
  ceremony: {
    title: 'Our Lady of Lourdes Parish Church',
    kicker: 'The Ceremony',
    time: '2:00pm',
    venue: 'Our Lady of Lourdes Parish Church',
    address: 'Aguinaldo Hwy, Brgy. Silang Junction North, Tagaytay City, Cavite',
    mapQuery: 'Our Lady of Lourdes Parish Church, Tagaytay City, Cavite',
    photo: 'images/church.jpg',
    landmark: 'Along Emilio Aguinaldo Highway, just north of Tagaytay Rotonda',
    parking: 'Parking is available within the parish grounds and adjacent compound.',
  },
  reception: {
    title: 'Villa Ibarra Tagaytay',
    kicker: 'The Reception',
    time: 'Dinner to follow',
    venue: 'Villa Ibarra Tagaytay',
    address: 'Aguinaldo Hwy, Brgy. Maharlika East, Tagaytay City, Cavite',
    mapQuery: 'Villa Ibarra Tagaytay, Maharlika East, Tagaytay City, Cavite',
    photo: 'images/reception.jpg',
    landmark: 'Along Emilio Aguinaldo Highway overlooking Taal Lake, near Tagaytay Rotonda',
    parking: 'Complimentary guest parking is available on the Villa Ibarra grounds.',
  },
  weather:
    'October afternoons in Tagaytay are cool and breezy, with crisp evening air along the ridge. A light wrap or jacket is recommended.',
  gifts:
    'Your presence is the gift we hope for. Should you wish to bless us further, a monetary gift would be warmly received at the reception.',
  monetaryGift: {
    note: 'Your presence is the gift we treasure most. If you wish to bless us further, you may send a monetary gift through GCash.',
    gcashName: 'Camille Reyes',
    qrImage: 'images/gcash-qr.jpg',
  },
  hashtags: ['#GABfoundHisCAMILLE'],
  schedule: [
    {
      time: '1:30 PM',
      title: 'Guests seated',
      detail: 'Our Lady of Lourdes Parish Church, Tagaytay City',
    },
    {
      time: '2:00 PM',
      title: 'Holy Mass',
      detail: 'The ceremony begins',
    },
    {
      time: '3:30 PM',
      title: 'Photographs & Cocktails',
      detail: 'Portraits with family and the entourage, followed by sunset refreshments',
    },
    {
      time: '5:00 PM',
      title: 'Dinner Reception',
      detail: 'Villa Ibarra Tagaytay, Brgy. Maharlika East',
    },
  ],
  rites: [],
  dressCode: {
    title: 'Semi-Formal Attire',
    rows: [
      {
        kicker: 'For Everyone',
        title: 'Guests',
        sides: [
          { label: 'Gentlemen', image: 'images/attire/guests-gentlemen.png' },
          { label: 'Ladies', image: 'images/attire/guests-ladies.png' },
        ],
      },
      {
        kicker: 'The Families',
        title: 'Parents',
        sides: [
          { label: 'Gentlemen', image: 'images/attire/parents-gentlemen.png' },
          { label: 'Ladies', image: 'images/attire/parents-ladies.png' },
        ],
      },
    ],
    sponsors: [
      { kicker: '', title: 'Ladies', image: 'images/attire/sponsors-ladies.png' },
      { kicker: '', title: 'Gentlemen', image: 'images/attire/sponsors-gentlemen.png' },
    ],
    party: [
      { kicker: '', title: 'Best Man', image: 'images/attire/best-man.png' },
      { kicker: '', title: 'Maid of Honor', image: 'images/attire/maid-of-honor.png' },
      { kicker: '', title: 'Groomsmen', image: 'images/attire/groomsmen.png', wide: true },
      { kicker: '', title: 'Bridesmaids', image: 'images/attire/bridesmaids.png', wide: true },
      { kicker: '', title: 'Little Groom', image: 'images/attire/little-groom.png' },
      { kicker: '', title: 'Little Bride', image: 'images/attire/little-bride.png' },
      { kicker: '', title: 'Junior Groomsmen', image: 'images/attire/groomsmen-kids.png', wide: true },
      {
        kicker: '',
        title: 'Flower Girls',
        image: 'images/attire/flower-girls.png',
        wide: true,
        referenceUrl:
          'https://www.lazada.com.ph/products/3-10-years-kids-christmas-party-dresses-for-girls-appliques-flower-elegant-wedding-dress-with-bow-children-birthday-prom-gown-i4409241929-s24807809565.html',
        referenceLabel: 'View dress reference',
      },
    ],
    swatches: [
      { name: 'Emerald Green', color: 'var(--swatch-emerald)' },
      { name: 'Beige', color: 'var(--swatch-beige)' },
      { name: 'Gold', color: 'var(--swatch-gold)' },
      { name: 'Dark Brown', color: 'var(--swatch-brown)' },
    ],
    note: 'Emerald, beige, gold, and dark brown. Gentlemen in champagne, ladies in emerald — one shared look for each role.',
  },
  rsvp: {
    note: 'Every seat is reserved with love and intention. Kindly confirm your attendance below.',
    deadline: 'October 1, 2027',
    deadlineIso: '2027-10-01T23:59:59+08:00',
    contacts: [
      { name: 'Camille', label: 'Messenger', url: 'https://m.me/camille.reyes.sample' },
      { name: 'Gabriel', label: 'Messenger', url: 'https://m.me/gabriel.villanueva.sample' },
    ],
    reservedNote:
      'Only guests with confirmed RSVPs will be accommodated at the celebration. We respectfully ask that you refer to the number of reserved seats indicated in your invitation.',
    adultsOnlyNote:
      'While we love your little ones, we have chosen an adult-only guest list to allow all our guests to relax and celebrate. We hope you understand!',
    namedGuestsNote:
      'We are keeping our celebration small and intimate, so we can only accommodate the guests named directly on each invitation. Thank you for understanding!',
    /** Shown in the modal after the guest taps Send RSVP. */
    submitWarning:
      'Please note that we can only accommodate guests who have confirmed through this RSVP. Seating is reserved accordingly, and we kindly ask that only confirmed guests attend.',
  },
  entourage: {
    parentsOfGroom: [
      'Mr. Roberto L. Villanueva',
      'Mrs. Elena M. Villanueva',
    ],
    parentsOfBride: [
      'Mr. Antonio D. Reyes',
      'Mrs. Teresita A. Reyes',
    ],
    principalSponsors: [
      { gentlemen: 'Mr. Ricardo S. Bautista', ladies: 'Mrs. Corazon V. Bautista' },
      { gentlemen: 'Mr. Fernando P. Navarro', ladies: 'Mrs. Milagros C. Navarro' },
      { gentlemen: 'Mr. Danilo R. Mendoza', ladies: 'Mrs. Evelyn T. Mendoza' },
      { gentlemen: 'Mr. Arturo G. Castillo', ladies: 'Mrs. Lourdes F. Castillo' },
      { gentlemen: 'Mr. Ernesto B. Soriano', ladies: 'Mrs. Erlinda H. Soriano' },
      { gentlemen: 'Mr. Victorino J. Ramos', ladies: 'Mrs. Clarita N. Ramos' },
    ],
    bestMan: 'Mr. Miguel M. Villanueva',
    maidOfHonor: 'Ms. Patricia A. Reyes',
    // Invitation print order: Candle → Veil → Cord
    secondarySponsors: [
      {
        role: 'Candle',
        primary: {
          left: 'Rafael D. Aquino',
          right: 'Bianca S. Morales',
        },
      },
      {
        role: 'Veil',
        primary: {
          left: 'Christian L. Salazar',
          right: 'Nicole Anne R. Ocampo',
        },
        secondary: {
          left: 'Paolo M. Pascual',
          right: 'Katrina Joy A. Reyes',
        },
      },
      {
        role: 'Cord',
        primary: {
          left: 'Lorenzo V. Enriquez',
          right: 'Samantha C. Tolentino',
        },
        secondary: {
          left: 'Nathaniel E. Mercado',
          right: 'Isabelle G. Velasquez',
        },
      },
    ],
    bridalParty: [
      {
        groomsman: 'Adrian K. Lim',
        bridesmaid: 'Clarisse M. Tan',
      },
      {
        groomsman: 'Joshua P. Herrera',
        bridesmaid: 'Beatrice L. Santos',
      },
    ],
    // Invitation print order: Ring → Coin → Bible
    bearers: [
      { role: 'Ring Bearer', name: 'Lucas Mateo V. Bautista' },
      { role: 'Coin Bearer', name: 'Ethan Gabriel R. Ocampo' },
      { role: 'Bible Bearer', name: 'Liam Sebastian M. Navarro' },
    ],
    flowerGirls: [
      'Sofia Andrea R. Mendoza',
      'Chloe Isabella V. Castillo',
    ],
    littleGroom: 'Noah Andres P. Soriano',
    littleBride: 'Mikaela Grace T. Ramos',
  },
  socials: [
    { label: 'Facebook', url: 'https://facebook.com/gw.moments', icon: 'facebook' },
    { label: 'Instagram', url: '#', icon: 'instagram' },   // add real link when available
    { label: 'TikTok', url: 'https://www.tiktok.com/@gw.moments', icon: 'tiktok' },
    { label: 'Email', url: 'mailto:hello@example.com', icon: 'email' },
  ],
};

/** Keeps faces in the short gallery tiles when face detection is unavailable. */
export const GALLERY_FOCUS: Readonly<Record<string, string>> = {
  'images/moments/01.jpg': '50% 36%',
  'images/moments/02.jpg': '50% 42%',
  'images/moments/03.jpg': '50% 34%',
  'images/moments/04.jpg': '48% 58%',
  'images/moments/05.jpg': '50% 32%',
  'images/moments/06.jpg': '50% 16%',
  'images/moments/07.jpg': '46% 42%',
  'images/moments/09.jpg': '50% 32%',
  'images/moments/10.jpg': '50% 30%',
  'images/moments/12.jpg': '50% 34%',
};
