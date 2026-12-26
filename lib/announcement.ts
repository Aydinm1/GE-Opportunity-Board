export interface AnnouncementLink {
  label: string;
  href: string;
  primary?: boolean;
}

export interface Announcement {
  title: string;
  paragraphs: readonly string[];
  /** Shown in bold above the links. */
  deadline: string;
  links: readonly AnnouncementLink[];
  /** ISO timestamp after which the banner is hidden. */
  expiresAt: string;
}

// Temporary banner. Once it has expired, set this to null or replace it with the next announcement.
export const ANNOUNCEMENT: Announcement | null = {
  title: 'Help Shape the Future of Global Encounters',
  paragraphs: [
    'Global Encounters invites self-nominations from members of our global Jamat to serve on its International Advisory Committee (IAC) for the forthcoming term of office, 21 March 2027 – 20 March 2030.',
    'As GE enters its next phase of growth, we are seeking individuals who bring diverse perspectives, leadership experience, professional and institutional expertise, and a deep commitment to service.',
    'This is an opportunity to help shape GE’s strategic direction and contribute to building an exemplary and sustainable global institution.',
  ],
  deadline: 'Deadline for self-nominations: 22 January 2027',
  links: [
    { label: 'View Terms of Reference', href: 'https://drive.google.com/file/d/1UesZGVpQrdIgiXmpRCiQnnPWepZOYNSM/view?usp=drivesdk' },
    { label: 'Submit Your Self-Nomination', href: 'https://airtable.com/appV2s2dQbWmw35ek/pagRyXEvm5ATDnajI/form', primary: true },
  ],
  // The end of 22 January in the last time zone on Earth (UTC-12).
  expiresAt: '2027-01-23T12:00:00Z',
};

export function isAnnouncementActive(announcement: Announcement | null, now: number = Date.now()): boolean {
  return announcement !== null && now < Date.parse(announcement.expiresAt);
}
