export interface WeddingEvent {
  id: string;
  title: string;
  gujaratiTitle: string;
  day: string;
  date: string;
  isoDateStart: string;
  isoDateEnd: string;
  time: string;
  venue: string;
  address: string;
  mapQuery: string;
  description: string;
  dressCode?: string;
  accent: 'blush' | 'sage' | 'gold';
}

export interface FamilyGroup {
  title: string;
  gujaratiTitle: string;
  members: { name: string; gujaratiName?: string }[];
}

export interface GalleryItem {
  id: string;
  label: string;
  caption: string;
  aspect: 'portrait' | 'landscape' | 'square';
  imageUrl?: string; // Leave undefined until actual bride/groom photos are added
  placeholderNote: string;
}

export interface WishItem {
  id: string;
  name: string;
  message: string;
  tag: string;
  date: string;
}

export const WEDDING_CONFIG = {
  // Editable meta
  hashtag: '#NidhiWedsKeval',
  monogram: 'N · K',
  conceptName: "The Bride's Garden",

  // Sacred invocation from PDF
  invocationGujarati: '॥ શ્રી ગણેશાય નમઃ ॥',
  kuldeviLine: 'શ્રી ચામુંડા માં · સુરધન દાદા',
  kuldeviSubtext:
    'With the boundless grace of our Kuldevi Shri Chamunda Mataji, we warmly invite you and your family to bless the newlyweds and grace the celebration with your presence.',

  // Primary Couple Details
  bride: {
    title: 'Chi.',
    firstName: 'Nidhi',
    fullName: 'Nidhi Maheshbhai Nanera',
    gujaratiName: 'ચિ. નિધી',
    relation: 'Beloved Daughter of',
    parents: {
      mother: 'A.Sau. Ashaben Maheshbhai Nanera',
      gujaratiMother: 'અ.સૌ. આશાબેન મહેશભાઈ નનેરા',
      father: 'Shri Maheshbhai Dhirubhai Nanera',
      gujaratiFather: 'શ્રી મહેશભાઈ ધીરૂભાઈ નનેરા',
      gujarati: 'અ.સૌ. આશાબેન તથા શ્રી મહેશભાઈ ધીરૂભાઈ નનેરા',
    },
    intro: 'Nidhi and her family invite you to join the wedding celebrations and offer your blessings to the couple.',
    note: 'With love, the Nanera family',
  },

  groom: {
    title: 'Chi.',
    firstName: 'Keval',
    fullName: 'Keval Ashokbhai Karena',
    gujaratiName: 'ચિ. કેવલ',
    relation: 'Son of',
    parents: {
      mother: 'A.Sau. Ranjanben Ashokbhai Karena',
      gujaratiMother: 'અ.સૌ. રંજનબેન અશોકભાઈ કારેણા',
      father: 'Shri Ashokbhai Valjibhai Karena',
      gujaratiFather: 'શ્રી અશોકભાઈ વાલજીભાઈ કારેણા',
      gujarati: 'અ.સૌ. રંજનબેન તથા શ્રી અશોકભાઈ વાલજીભાઈ કારેણા',
    },
    intro: 'Keval joins Nidhi and her family in welcoming you to the wedding celebrations.',
  },

  // Wedding Date (Asia/Kolkata IST)
  weddingDate: {
    display: 'Tuesday, 26 January 2027',
    shortDisplay: '26 · 01 · 2027',
    gujaratiDisplay: 'મંગળવાર, 26 જાન્યુઆરી, 2027',
    isoTarget: '2027-01-26T19:00:00+05:30', // Pheras 7:00 PM IST from PDF
    city: 'Surat, Gujarat, India',
  },

  // Verified host contact from PDF (Page 12)
  hostContact: {
    familyName: 'Nanera Family',
    gujaratiFamilyName: 'નનેરા પરિવાર',
    firm: 'O-Men Tailors',
    firmGujarati: 'ઓ-મેન ટેલર્સ',
    contactPerson: 'Maheshbhai Dhirubhai Nanera',
    phoneDisplay: '',
    whatsappNumber: '',
  },

  // Family Details from PDF (Page 11)
  families: [
    {
      title: 'Host Family (Snehadhin)',
      gujaratiTitle: 'સ્નેહાધીન — નનેરા પરિવાર',
      members: [
        { name: 'Late Dhirubhai Manjibhai Nanera', gujaratiName: 'સ્વ. ધીરૂભાઈ મનજીભાઈ નનેરા' },
        { name: 'Shri Mansukhbhai Dhirubhai Nanera', gujaratiName: 'શ્રી મનસુખભાઈ ધીરૂભાઈ નનેરા' },
        { name: 'Shri Bharatbhai Dhirubhai Nanera', gujaratiName: 'શ્રી ભરતભાઈ ધીરૂભાઈ નનેરા' },
        { name: 'Shri Maheshbhai Dhirubhai Nanera', gujaratiName: 'શ્રી મહેશભાઈ ધીરૂભાઈ નનેરા' },
      ],
    },
    {
      title: 'Maternal Side (Mosal Paksh)',
      gujaratiTitle: 'મોસાળ પક્ષ — રાઠોડ પરિવાર',
      members: [
        { name: 'Shri Hareshbhai Batukbhai Rathod', gujaratiName: 'શ્રી હરેશભાઈ બટુકભાઈ રાઠોડ' },
        { name: 'Shri Mukeshbhai Dayalbhai Rathod', gujaratiName: 'શ્રી મુકેશભાઈ દયાળભાઈ રાઠોડ' },
        { name: 'Shri Kamleshbhai Narayanbhai Rathod', gujaratiName: 'શ્રી કમલેશભાઈ નારાયણભાઈ રાઠોડ' },
        { name: 'Shri Rajeshbhai Dhirubhai Rathod', gujaratiName: 'શ્રી રાજેશભાઈ ધીરૂભાઈ રાઠોડ' },
        { name: 'Shri Dharmeshbhai Amubhai Rathod', gujaratiName: 'શ્રી ધર્મેશભાઈ અમુભાઈ રાઠોડ' },
        { name: 'Shri Bhikhabhai Laljibhai Rathod', gujaratiName: 'શ્રી ભીખાભાઈ લાલજીભાઈ રાઠોડ' },
        { name: 'Shri Sanjaybhai Popatbhai Rathod', gujaratiName: 'શ્રી સંજયભાઈ પોપટભાઈ રાઠોડ' },
      ],
    },
  ] as FamilyGroup[],

  // Events extracted directly from nidhi-keval-invite.pdf
  events: [
    {
      id: 'ruda-geet',
      title: 'Ruda Geet',
      gujaratiTitle: 'રૂડા ગીત',
      day: 'Sunday',
      date: '24 January 2027',
      isoDateStart: '20270124T153000Z', // 9:00 PM IST
      isoDateEnd: '20270124T183000Z',
      time: '9:00 PM onwards',
      venue: 'Ratanjipark Society ni Vadi',
      address: 'A.K. Road, Surat, Gujarat',
      mapQuery: 'Ratanjipark Society A.K. Road Surat Gujarat',
      description: 'An intimate evening of traditional Gujarati wedding songs, blessings, and family warmth.',
      accent: 'blush',
    },
    {
      id: 'mandap-muhurat',
      title: 'Mandap Mahurat',
      gujaratiTitle: 'મંડપ મહૂરત',
      day: 'Monday',
      date: '25 January 2027',
      isoDateStart: '20270125T013000Z', // 7:00 AM IST
      isoDateEnd: '20270125T043000Z',
      time: '7:00 AM onwards',
      venue: 'Bapa Sitaram Farm',
      address: 'Kiran Chowk, Near Yogi Chowk, Surat, Gujarat',
      mapQuery: 'Bapa Sitaram Farm Kiran Chowk Yogi Chowk Surat Gujarat',
      description: 'The auspicious morning ceremony marking the beginning of the wedding rituals.',
      accent: 'gold',
    },
    {
      id: 'raasni-ramjhat',
      title: 'Raas ni Ramzat',
      gujaratiTitle: 'રાસની રમઝટ',
      day: 'Monday',
      date: '25 January 2027',
      isoDateStart: '20270125T133000Z', // 7:00 PM IST
      isoDateEnd: '20270125T173000Z',
      time: '7:00 PM onwards',
      venue: 'Bapa Sitaram Farm',
      address: 'Kiran Chowk, Near Yogi Chowk, Surat, Gujarat',
      mapQuery: 'Bapa Sitaram Farm Kiran Chowk Yogi Chowk Surat Gujarat',
      description: 'A joyful night of garba, music, and dancing under the stars with loved ones.',
      accent: 'sage',
    },
    {
      id: 'jaan-aagman',
      title: 'Jaan Aagman',
      gujaratiTitle: 'જાન આગમન',
      day: 'Tuesday',
      date: '26 January 2027',
      isoDateStart: '20270126T123000Z', // 6:00 PM IST
      isoDateEnd: '20270126T133000Z',
      time: '6:00 PM',
      venue: 'Bapa Sitaram Farm',
      address: 'Kiran Chowk, Near Yogi Chowk, Surat, Gujarat',
      mapQuery: 'Bapa Sitaram Farm Kiran Chowk Yogi Chowk Surat Gujarat',
      description: 'The grand welcoming of the groom’s procession by the bride’s family.',
      accent: 'blush',
    },
    {
      id: 'swaruchi-bhojan',
      title: 'Swaduchi Bhojan',
      gujaratiTitle: 'સ્વરૂચિ ભોજન',
      day: 'Tuesday',
      date: '26 January 2027',
      isoDateStart: '20270126T123000Z', // 6:00 PM IST
      isoDateEnd: '20270126T163000Z',
      time: '6:00 PM onwards',
      venue: 'Bapa Sitaram Farm',
      address: 'Kiran Chowk, Near Yogi Chowk, Surat, Gujarat',
      mapQuery: 'Bapa Sitaram Farm Kiran Chowk Yogi Chowk Surat Gujarat',
      description: 'We warmly invite you to join us with your family for the wedding feast.',
      accent: 'sage',
    },
    {
      id: 'hast-melap',
      title: 'Hast Melap',
      gujaratiTitle: 'હસ્ત મેળાપ',
      day: 'Tuesday',
      date: '26 January 2027',
      isoDateStart: '20270126T133000Z', // 7:00 PM IST
      isoDateEnd: '20270126T160000Z',
      time: '7:00 PM onwards',
      venue: 'Bapa Sitaram Farm',
      address: 'Kiran Chowk, Near Yogi Chowk, Surat, Gujarat',
      mapQuery: 'Bapa Sitaram Farm Kiran Chowk Yogi Chowk Surat Gujarat',
      description: 'The sacred moment where Nidhi and Keval unite hands and hearts in eternal companionship.',
      accent: 'gold',
    },
  ] as WeddingEvent[],

  // Primary & Secondary Venues
  venues: [
    {
      id: 'bapa-sitaram',
      name: 'Bapa Sitaram Farm',
      gujaratiName: 'બાપા સીતારામ ફાર્મ',
      address: 'Kiran Chowk, Near Yogi Chowk, Surat, Gujarat',
      eventsLabel: 'Mandap Mahurat · Raas ni Ramzat · Jaan Aagman · Swaduchi Bhojan · Hast Melap',
      description: 'Main venue for the wedding celebrations on 25 and 26 January.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Bapa+Sitaram+Farm+Kiran+Chowk+Yogi+Chowk+Surat+Gujarat',
    },
    {
      id: 'ratanjipark-vadi',
      name: 'Ratanjipark Society ni Vadi',
      gujaratiName: 'રતનજીપાર્ક સોસાયટીની વાડી',
      address: 'A.K. Road, Surat, Gujarat',
      eventsLabel: 'Ruda Geet — Sunday, 24 January 2027 · 9:00 PM',
      description: 'Venue for the traditional Ruda Geet evening hosted by the bride’s family.',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Ratanjipark+Society+A.K.+Road+Surat+Gujarat',
    },
  ],

  // Real photos extracted from nidhi-keval-invite.pdf (page 3 collage)
  gallery: [
    {
      id: 'g1',
      label: 'Nidhi & Keval',
      caption: 'Smiles that feel like home',
      aspect: 'portrait',
      imageUrl: '/photos/couple-blush.jpg',
      placeholderNote: '',
    },
    {
      id: 'g2',
      label: 'The Promise',
      caption: 'Holding hands toward forever',
      aspect: 'square',
      imageUrl: '/photos/couple-black.jpg',
      placeholderNote: '',
    },
    {
      id: 'g3',
      label: 'By the Water',
      caption: 'Sunflowers & quiet joy',
      aspect: 'landscape',
      imageUrl: '/photos/couple-sunflowers.jpg',
      placeholderNote: '',
    },
    {
      id: 'g4',
      label: 'Warm Moments',
      caption: 'Laughter in every glance',
      aspect: 'portrait',
      imageUrl: '/photos/couple-closeup.jpg',
      placeholderNote: '',
    },
    {
      id: 'g5',
      label: 'Afternoon Escape',
      caption: 'A quiet moment together',
      aspect: 'square',
      imageUrl: '/photos/couple-picnic.jpg',
      placeholderNote: '',
    },
  ] as GalleryItem[],

  // Background lofi track — put the instrumental MP3 at /public/music/jashn-e-bahara-lofi.mp3
  music: {
    enabled: true,
    src: '/music/jashn-e-bahara-lofi.mp3',
    label: 'Jashn-e-Bahara (Instrumental)',
  },
};

export function buildGoogleCalendarUrl(event: WeddingEvent): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${event.title} — Nidhi & Keval's Wedding`,
    dates: `${event.isoDateStart}/${event.isoDateEnd}`,
    details: `${event.description} Hosted by the Nanera Family.`,
    location: `${event.venue}, ${event.address}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
