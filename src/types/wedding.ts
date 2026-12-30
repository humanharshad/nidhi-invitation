export interface WeddingEvent {
  id: string;
  title: string;
  gujaratiTitle: string;
  day: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  description: string;
  accent: 'blush' | 'sage' | 'gold';
}

export interface FamilyGroup {
  title: string;
  gujaratiTitle: string;
  members: Array<{ name: string; gujaratiName?: string }>;
}

export interface GalleryItem {
  id: string;
  label: string;
  caption: string;
  aspect: 'portrait' | 'landscape' | 'square';
  imageUrl?: string;
  placeholderNote: string;
}

export interface WeddingConfig {
  hashtag: string;
  monogram: string;
  conceptName: string;
  invocationGujarati: string;
  kuldeviLine: string;
  kuldeviSubtext: string;
  bride: {
    title: string;
    firstName: string;
    fullName: string;
    gujaratiName: string;
    relation: string;
    parents: {
      mother: string;
      father: string;
      gujarati: string;
    };
    intro: string;
    note: string;
  };
  groom: {
    title: string;
    firstName: string;
    fullName: string;
    gujaratiName: string;
    parents: {
      mother: string;
      father: string;
      gujarati: string;
    };
    intro: string;
  };
  weddingDate: {
    display: string;
    shortDisplay: string;
    gujaratiDisplay: string;
    isoTarget: string;
    city: string;
  };
  hostContact: {
    familyName: string;
    gujaratiFamilyName: string;
    firm: string;
    firmGujarati: string;
    contactPerson: string;
    phoneDisplay: string;
    whatsappNumber: string;
  };
  families: FamilyGroup[];
  events: WeddingEvent[];
  venues: Array<{ id: string; name: string; gujaratiName: string; address: string; eventsLabel: string; description: string; mapUrl: string }>;
  gallery: GalleryItem[];
  music: {
    enabled: boolean;
    src: string;
    label: string;
  };
}
