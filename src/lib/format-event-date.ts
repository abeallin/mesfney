import type { MLFEvent } from '@/types';

const TIME_ZONE = 'Europe/London';

// Day month year in both languages ("21 ነሓሰ 2026"); the ti-ER locale alone gives
// "ነሓሰ 21, 2026". A start time is added when one was set (not midnight).
function formatDay(iso: string, locale: string) {
  const parts = new Intl.DateTimeFormat(locale === 'ti' ? 'ti-ER' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: TIME_ZONE,
  }).formatToParts(new Date(iso));
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? '';
  return `${part('day')} ${part('month')} ${part('year')}`;
}

function formatTime(iso: string) {
  const time = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: TIME_ZONE,
  }).format(new Date(iso));
  return time === '00:00' ? '' : time;
}

export function formatEventDate(event: Pick<MLFEvent, 'date' | 'endDate'>, locale: string) {
  const start = formatDay(event.date, locale);
  const time = formatTime(event.date);
  const startText = time ? `${start}, ${time}` : start;
  if (!event.endDate) return startText;
  const end = formatDay(event.endDate, locale);
  return end === start ? startText : `${start} – ${end}`;
}
