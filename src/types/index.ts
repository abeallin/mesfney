export interface ProjectVideo {
  id: string;
  url: string;
  title: string;
  titleTi?: string;
  transcriptTi?: string;
  transcriptEn?: string;
}

export interface ProjectAttachment {
  url: string;
  title: string;
  titleTi?: string;
  type: 'image' | 'pdf';
  /** Original document to open from an image preview. */
  pdfUrl?: string;
}

export interface Project {
  id: string;
  yearStart: number;
  yearEnd?: number;
  title: string;
  titleTi?: string;
  partner?: string;
  partnerTi?: string;
  achievement: string;
  achievementTi?: string;
  description?: string;
  descriptionTi?: string;
  images?: string[];
  /** Added up from the spending entries linked to it (src/lib/content.ts). */
  amountSpent?: number;
  /** One of the three projects on the home page. */
  featured?: boolean;
  thankYouLetters?: ProjectAttachment[];
  videos?: ProjectVideo[];
}

export interface TeamMember {
  id: string;
  name: string;
  nameTi?: string;
  role: TeamRole;
  title?: string;
  /** Tigrinya for a title the site has no translation for. */
  titleTi?: string;
  isCurrent: boolean;
  isFounder: boolean;
  photo?: string;
  order: number;
}

export type TeamRole = 'chair' | 'secretary' | 'finances' | 'fundraiser' | 'volunteer';

export interface FinancialRecord {
  id: string;
  period: string;
  periodTi?: string;
  yearStart: number;
  yearEnd?: number;
  amountSpent: number;
  amountRaised?: number;
  notes: string;
  notesTi?: string;
  projectId?: string;
}

export interface MLFEvent {
  id: string;
  /** End of the event's own page link: /events/<slug>. */
  slug: string;
  imageUrl?: string;
  imageAlt?: string;
  title: string;
  titleTi?: string;
  date: string;
  endDate?: string;
  location?: string;
  locationTi?: string;
  description: string;
  descriptionTi?: string;
  /** Worked out from the dates when events are loaded (src/lib/events.ts). */
  status: 'upcoming' | 'past';
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface VolunteerFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  interests: VolunteerInterest[];
  experience?: string;
  availability?: string;
  message?: string;
}

export type VolunteerInterest = 'fundraising' | 'publicity' | 'events' | 'admin' | 'other';

export type Locale = 'en' | 'ti';

export interface LegalSection {
  title: string;
  body: string[];
}

/** Donation terms or privacy notice (src/data/legal.ts, or Sanity). */
export interface LegalDocument {
  id: 'privacy' | 'donation-terms';
  title: string;
  titleTi?: string;
  subtitle: string;
  subtitleTi?: string;
  /** Shown on the Tigrinya page when there is no Tigrinya version of the text. */
  noteTi?: string;
  /** ISO date of the last published change. */
  lastUpdated: string;
  sections: LegalSection[];
  /** Optional full Tigrinya version; the English text stays authoritative. */
  sectionsTi?: LegalSection[];
}
