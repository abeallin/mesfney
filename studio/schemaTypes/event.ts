import { CalendarIcon } from '@sanity/icons/Calendar';
import { defineField, defineType } from 'sanity';

// One event on the website's Events page. Upcoming or past is worked out from the
// dates, so editors never have to move an event by hand.
export const eventType = defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  icon: CalendarIcon,
  groups: [
    { name: 'english', title: 'English', default: true },
    { name: 'tigrinya', title: 'Tigrinya / ትግርኛ' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Event name',
      type: 'string',
      group: 'english',
      validation: (rule) => rule.required().max(90),
    }),
    defineField({
      name: 'slug',
      title: 'Web address',
      description:
        'Press "Generate" after typing the event name. This becomes the end of the link you share.',
      type: 'slug',
      group: 'english',
      options: { source: 'title', maxLength: 60 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'date',
      title: 'Date and start time',
      type: 'datetime',
      group: 'english',
      options: { dateFormat: 'D MMMM YYYY', timeFormat: 'HH:mm' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'endDate',
      title: 'End date (only for events over several days)',
      type: 'datetime',
      group: 'english',
      options: { dateFormat: 'D MMMM YYYY', timeFormat: 'HH:mm' },
      validation: (rule) =>
        rule.custom((end, context) => {
          const start = (context.document as { date?: string } | undefined)?.date;
          if (end && start && end < start) return 'The end date must be after the start date.';
          return true;
        }),
    }),
    defineField({
      name: 'location',
      title: 'Venue and town',
      type: 'string',
      group: 'english',
    }),
    defineField({
      name: 'image',
      title: 'Photo or poster',
      description:
        'Shown on the website and when the link is shared on WhatsApp, Facebook and others.',
      type: 'image',
      group: 'english',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'What the picture shows (read aloud to blind and partially sighted visitors)',
          type: 'string',
          validation: (rule) =>
            rule.custom((alt, context) =>
              (context.parent as { asset?: unknown } | undefined)?.asset && !alt
                ? 'Please describe the picture in a few words.'
                : true,
            ),
        }),
      ],
    }),
    defineField({
      name: 'description',
      title: 'About the event',
      type: 'text',
      rows: 6,
      group: 'english',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'titleTi',
      title: 'ስም ፍጻመ (Event name in Tigrinya)',
      description: 'Leave empty to show the English name on the Tigrinya page.',
      type: 'string',
      group: 'tigrinya',
    }),
    defineField({
      name: 'locationTi',
      title: 'ቦታ (Venue in Tigrinya)',
      type: 'string',
      group: 'tigrinya',
    }),
    defineField({
      name: 'descriptionTi',
      title: 'መግለጺ (About the event in Tigrinya)',
      description: 'Leave empty to show the English text on the Tigrinya page.',
      type: 'text',
      rows: 6,
      group: 'tigrinya',
    }),
  ],
  orderings: [
    { title: 'Date, newest first', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] },
  ],
  preview: {
    select: { title: 'title', date: 'date', media: 'image' },
    prepare({ title, date, media }) {
      const when = date
        ? new Intl.DateTimeFormat('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          }).format(new Date(date))
        : 'No date yet';
      return { title, subtitle: when, media };
    },
  },
});
