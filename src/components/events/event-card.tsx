import Link from 'next/link';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { getTranslations } from '@/lib/get-translations';
import { formatEventDate } from '@/lib/format-event-date';
import type { MLFEvent } from '@/types';

interface EventCardProps {
  event: MLFEvent;
  locale: string;
}

export function EventCard({ event, locale }: EventCardProps) {
  const t = getTranslations(locale);
  const isTi = locale === 'ti';
  const title = (isTi && event.titleTi) || event.title;
  const description = (isTi && event.descriptionTi) || event.description;
  const location = (isTi && event.locationTi) || event.location;
  const href = `/${locale}/events/${event.slug}`;

  return (
    <article className="overflow-hidden rounded-3xl border border-border bg-white shadow-2xs transition-all hover:shadow-md sm:flex">
      {event.imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element -- Sanity's CDN already sizes and formats it
        <img
          src={event.imageUrl}
          alt={event.imageAlt ?? ''}
          width={1200}
          height={630}
          loading="lazy"
          className="aspect-[1200/630] w-full object-cover sm:aspect-auto sm:w-80 sm:shrink-0"
        />
      )}
      <div className="flex-1 p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <h3 className="font-serif text-2xl font-semibold text-foreground">
            <Link href={href} className="hover:text-brand-700 hover:underline">
              {title}
            </Link>
          </h3>
          <Badge
            variant={event.status === 'upcoming' ? 'default' : 'secondary'}
            className={
              event.status === 'upcoming'
                ? 'bg-brand-700 text-white'
                : 'bg-muted text-muted-foreground'
            }
          >
            {event.status === 'upcoming' ? t.events.upcomingBadge : t.events.pastBadge}
          </Badge>
        </div>

        <div className="mt-4 flex flex-wrap gap-5 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="size-4 text-brand-600" aria-hidden />
            <span>{formatEventDate(event, locale)}</span>
          </div>
          {location && (
            <div className="flex items-center gap-2">
              <MapPin className="size-4 text-trust-600" aria-hidden />
              <span>{location}</span>
            </div>
          )}
        </div>
        <p className="mt-4 line-clamp-3 leading-relaxed text-muted-foreground">
          {description}
        </p>
        <Link
          href={href}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline"
        >
          {t.events.moreDetails}
          <ArrowRight className="size-4" aria-hidden />
          <span className="sr-only">: {title}</span>
        </Link>
      </div>
    </article>
  );
}
