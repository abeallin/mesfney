import { client, imageUrl } from '@/sanity/client';
import { events as localEvents } from '@/data/events';
import type { MLFEvent } from '@/types';

// Pages that show events set `export const revalidate = 300` (Next needs a literal
// there), so a trustee's edit in Sanity shows on the site within 5 minutes with no rebuild.

interface SanityEvent {
  _id: string;
  title: string;
  titleTi?: string;
  slug: string;
  date: string;
  endDate?: string;
  location?: string;
  locationTi?: string;
  description: string;
  descriptionTi?: string;
  image?: { asset?: { _ref: string }; alt?: string; hotspot?: unknown; crop?: unknown };
}

const EVENTS_QUERY = `*[_type == "event" && defined(slug.current) && defined(date)]{
  _id, title, titleTi, "slug": slug.current, date, endDate,
  location, locationTi, description, descriptionTi, image
}`;

// An event counts as upcoming until the end of its last day.
function statusOf(date: string, endDate?: string): MLFEvent['status'] {
  const lastDay = new Date(endDate ?? date);
  lastDay.setUTCHours(23, 59, 59, 999);
  return Date.now() <= lastDay.getTime() ? 'upcoming' : 'past';
}

// Errors are not caught on purpose: a failed Netlify build keeps the last good
// deploy live, and a failed background refresh keeps the last good page.
export async function getEvents(): Promise<MLFEvent[]> {
  const fromSanity: Omit<MLFEvent, 'status'>[] = client
    ? (await client.fetch<SanityEvent[]>(EVENTS_QUERY)).map((e) => ({
        id: e._id,
        slug: e.slug,
        title: e.title,
        titleTi: e.titleTi,
        date: e.date,
        endDate: e.endDate,
        location: e.location,
        locationTi: e.locationTi,
        description: e.description,
        descriptionTi: e.descriptionTi,
        imageUrl: e.image?.asset ? imageUrl(e.image, 1200, 630) : undefined,
        imageAlt: e.image?.alt,
      }))
    : [];

  const all = [...fromSanity, ...localEvents].map((e) => ({
    ...e,
    status: statusOf(e.date, e.endDate),
  }));
  const byDate = (a: MLFEvent, b: MLFEvent) => a.date.localeCompare(b.date);
  return [
    ...all.filter((e) => e.status === 'upcoming').sort(byDate),
    ...all.filter((e) => e.status === 'past').sort((a, b) => byDate(b, a)),
  ];
}

export async function getEvent(slug: string): Promise<MLFEvent | undefined> {
  return (await getEvents()).find((e) => e.slug === slug);
}
