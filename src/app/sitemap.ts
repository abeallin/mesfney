import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/constants';
import { getEvents } from '@/lib/events';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE.url;
  const locales = ['en', 'ti'];
  const routes = [
    '',
    '/our-story',
    '/achievements',
    '/donate',
    '/volunteer',
    '/team',
    '/events',
    '/contact',
    '/donation-terms',
    '/privacy',
  ];

  const events = await getEvents();

  const pages = locales.flatMap((locale) =>
    routes.map((route) => ({
      url: `${baseUrl}/${locale}${route}`,
      lastModified: new Date(),
      changeFrequency: route === '/events' ? ('weekly' as const) : ('monthly' as const),
      priority: route === '' ? 1 : route === '/donate' ? 0.9 : 0.7,
    }))
  );
  const eventPages = locales.flatMap((locale) =>
    events.map((event) => ({
      url: `${baseUrl}/${locale}/events/${event.slug}`,
      changeFrequency: 'weekly' as const,
      priority: event.status === 'upcoming' ? 0.8 : 0.5,
    }))
  );
  return [...pages, ...eventPages];
}
