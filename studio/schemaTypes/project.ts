import { ProjectsIcon } from '@sanity/icons/Projects';
import { defineArrayMember, defineField, defineType } from 'sanity';

// One project on the Achievements timeline. The amount shown on it is added up
// from the "Money spent" entries linked to it, so it is not typed here.
export const projectType = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  icon: ProjectsIcon,
  groups: [
    { name: 'english', title: 'English', default: true },
    { name: 'tigrinya', title: 'Tigrinya / ትግርኛ' },
    { name: 'letters', title: 'Thank-you letters' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Project name',
      type: 'string',
      group: 'english',
      validation: (rule) => rule.required().max(90),
    }),
    defineField({
      name: 'yearStart',
      title: 'Year it started',
      type: 'number',
      group: 'english',
      validation: (rule) => rule.required().integer().min(2008).max(2100),
    }),
    defineField({
      name: 'yearEnd',
      title: 'Year it ended (only if it ran over several years)',
      type: 'number',
      group: 'english',
      validation: (rule) =>
        rule
          .integer()
          .min(2008)
          .max(2100)
          .custom((end, context) => {
            const start = (context.document as { yearStart?: number } | undefined)?.yearStart;
            return end && start && end < start ? 'The end year must be after the start year.' : true;
          }),
    }),
    defineField({
      name: 'partner',
      title: 'Partner organisation (if any)',
      type: 'string',
      group: 'english',
    }),
    defineField({
      name: 'achievement',
      title: 'What was achieved, in one line',
      type: 'string',
      group: 'english',
      validation: (rule) => rule.required().max(160),
    }),
    defineField({
      name: 'description',
      title: 'Full description',
      type: 'text',
      rows: 5,
      group: 'english',
    }),
    defineField({
      name: 'featured',
      title: 'Show on the home page',
      description: 'The home page shows three projects. Pick three.',
      type: 'boolean',
      group: 'english',
      initialValue: false,
    }),
    defineField({
      name: 'titleTi',
      title: 'ስም ፕሮጀክት (Project name in Tigrinya)',
      type: 'string',
      group: 'tigrinya',
    }),
    defineField({
      name: 'partnerTi',
      title: 'መሻርኽቲ (Partner in Tigrinya)',
      type: 'string',
      group: 'tigrinya',
    }),
    defineField({
      name: 'achievementTi',
      title: 'ዝተዓወተ (One line in Tigrinya)',
      type: 'string',
      group: 'tigrinya',
    }),
    defineField({
      name: 'descriptionTi',
      title: 'መግለጺ (Full description in Tigrinya)',
      description: 'Leave empty to show the English text on the Tigrinya page.',
      type: 'text',
      rows: 5,
      group: 'tigrinya',
    }),
    defineField({
      name: 'thankYouLetters',
      title: 'Thank-you letters',
      type: 'array',
      group: 'letters',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'letter',
          fields: [
            defineField({
              name: 'title',
              title: 'Who it is from',
              description: 'For example "Thank-you letter from Abraha Bahta School for the Blind, Asmara".',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'titleTi',
              title: 'Who it is from, in Tigrinya',
              type: 'string',
            }),
            defineField({
              name: 'image',
              title: 'Picture of the letter',
              description: 'A photo or scan, shown on the page.',
              type: 'image',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'pdf',
              title: 'The letter as a PDF (optional)',
              description: 'Opens when someone clicks the picture.',
              type: 'file',
              options: { accept: 'application/pdf' },
            }),
          ],
          preview: { select: { title: 'title', media: 'image' } },
        }),
      ],
    }),
  ],
  orderings: [
    { title: 'Year, oldest first', name: 'yearAsc', by: [{ field: 'yearStart', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'title', yearStart: 'yearStart', yearEnd: 'yearEnd', featured: 'featured' },
    prepare({ title, yearStart, yearEnd, featured }) {
      const years = yearEnd ? `${yearStart}–${yearEnd}` : `${yearStart ?? ''}`;
      return { title, subtitle: featured ? `${years} · on home page` : years };
    },
  },
});
