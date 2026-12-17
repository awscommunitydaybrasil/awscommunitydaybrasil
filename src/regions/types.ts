export interface RegionConfig {
  regionName: string;
  subtitle: string;
  /** ISO 8601. Vazio ("") enquanto a data não for definida: a página mostra "Em breve". */
  targetDate: string;
  eventTime?: string;
  /** Vazio ("") quando não há imagem: o hero usa o fundo da marca. */
  heroImage: string;
  /** venue/city podem ser "" enquanto o local não for definido. */
  location: {
    venue: string;
    city: string;
  };
  /** url vazia = sem link de inscrição ("Em breve"). */
  registration: {
    status: string;
    url: string;
  };
  socialLinks: {
    instagram?: string;
    linkedin?: string;
    twitter?: string;
    youtube?: string;
  };
  userGroups: Array<{ name: string; url: string }>;
  studentBuilderGroups?: Array<{ name: string; url: string }>;
  callForSpeakersUrl?: string;
  callForSpeakersIcon?: "mic" | "mail";
  regionDateLimit?: string;
  callForSponsorsUrl?: string;
  /** email/website podem ser "" e então não aparecem no rodapé. */
  contact: {
    email: string;
    website: string;
  };
  communities?: Array<{ name: string; url: string; icon?: string }>;
  pastEvent?: {
    photosUrl?: string;
    communities?: Array<{ name: string; url: string; icon?: string }>;
  };
}

export interface Organizer {
  name: string;
  photo: string;
  role?: string;
  subtitle?: string;
  photoScale?: string;
  photoPosition?: string;
  photoTranslate?: string;
  social?: {
    linkedin?: string;
    instagram?: string;
    twitter?: string;
  };
}

export interface Speaker {
  name: string;
  photo: string;
  title: string;
  company: string;
  talk: string;
  bio: string;
  keynote?: boolean;
  social?: {
    instagram?: string;
    linkedin?: string;
    twitter?: string;
    github?: string;
    website?: string;
  };
}

export interface ScheduleItem {
  time: string;
  title: string;
  speaker: string;
  track: string;
  level?: string;
}

export interface Sponsor {
  name: string;
  logo: string;
  url?: string;
  tier: "diamond" | "platinum" | "gold" | "silver" | "bronze" | "community" | "support" | "partner";
  logoSize?: string;
}
