import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Heart, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SectionWrapper } from '@/components/layout/section-wrapper';
import { ShareButtons } from '@/components/events/share-buttons';
import { JsonLd } from '@/components/shared/json-ld';
import { getEvent, getEvents } from '@/lib/events';
import { formatEventDate } from '@/lib/format-event-date';
import { getTranslations } from '@/lib/get-translations';
import { SITE } from '@/lib/constants';

// Picks up trustees' edits in Sanity without a rebuild; events added after the
// last build are rendered on first visit.
export const revalidate = 300;

type Params = Promise<{ locale: string; slug: string }>;

export async function generateStaticParams({ params }: { params: { locale: string } }) {
  const events = await getEvents();
  return events.map((e) => ({ locale: params.locale, slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const event = await getEvent(slug);
  if (!event) return {};
  const isTi = locale === 'ti';
  const title = (isTi && event.titleTi) || event.title;
  const description = `${formatEventDate(event, locale)}${event.location ? ` · ${event.location}` : ''}. ${
    (isTi && event.descriptionTi) || event.description
  }`.slice(0, 200);
  return {
    title,
    description,
    alternates: { canonical: `/${locale}/events/${slug}` },
    openGraph: { type: 'article', title, description, url: `/${locale}/events/${slug}` },
  };
}

export default async function EventPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  const event = await getEvent(slug);
  if (!event) notFound();

  const t = getTranslations(locale);
  const isTi = locale === 'ti';
  const title = (isTi && event.titleTi) || event.title;
  const description = (isTi && event.descriptionTi) || event.description;
  const location = (isTi && event.locationTi) || event.location;
  const url = `${SITE.url}/${locale}/events/${event.slug}`;

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Event',
          name: event.title,
          url,
          startDate: event.date,
          ...(event.endDate && { endDate: event.endDate }),
          ...(event.location && { location: { '@type': 'Place', name: event.location } }),
          ...(event.imageUrl && { image: event.imageUrl }),
          description: event.description,
          organizer: { '@type': 'Organization', name: SITE.name, url: SITE.url },
        }}
      />
      <SectionWrapper className="max-w-3xl py-10 sm:py-14">
        <Link
          href={`/${locale}/events`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden />
          {t.events.backToEvents}
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Badge
            className={
              event.status === 'upcoming'
                ? 'bg-brand-700 text-white'
                : 'bg-muted text-muted-foreground'
            }
          >
            {event.status === 'upcoming' ? t.events.upcomingBadge : t.events.pastBadge}
          </Badge>
        </div>
        <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {title}
        </h1>

        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="size-5 text-brand-600" aria-hidden />
            <span>{formatEventDate(event, locale)}</span>
          </div>
          {location && (
            <div className="flex items-center gap-2">
              <MapPin className="size-5 text-trust-600" aria-hidden />
              <span>{location}</span>
            </div>
          )}
        </div>

        {event.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element -- Sanity's CDN already sizes and formats it
          <img
            src={event.imageUrl}
            alt={event.imageAlt ?? ''}
            width={1200}
            height={630}
            className="mt-8 w-full rounded-3xl object-cover"
          />
        )}

        <div className="mt-8 whitespace-pre-line text-lg leading-relaxed text-foreground/90">
          {description}
        </div>

        <ShareButtons
          url={url}
          title={title}
          labels={{
            shareTitle: t.events.shareTitle,
            share: t.events.share,
            copyLink: t.events.copyLink,
            linkCopied: t.events.linkCopied,
          }}
        />

        <div className="mt-10 flex flex-col items-start gap-4 rounded-2xl border border-border p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Heart className="size-6 shrink-0 text-brand-500" aria-hidden />
            <p className="text-muted-foreground">{t.events.thankYouDesc}</p>
          </div>
          <Button asChild className="shrink-0">
            <Link href={`/${locale}/donate`}>{t.home.ctaDonate}</Link>
          </Button>
        </div>
      </SectionWrapper>
    </>
  );
}
