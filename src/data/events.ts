import type { MLFEvent } from '@/types';

// Events are edited in Sanity (https://mesfiney.sanity.studio) and loaded by
// src/lib/events.ts. Anything listed here is shown as well, as a fallback.
// With no upcoming events the page says "Details of our next fundraiser will be
// announced soon." (events.noUpcoming).
export const events: Omit<MLFEvent, 'status'>[] = [];
