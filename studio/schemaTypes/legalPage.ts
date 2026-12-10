import { DocumentTextIcon } from '@sanity/icons/DocumentText';
import { defineArrayMember, defineField, defineType } from 'sanity';

// The donation terms and the privacy notice: two fixed documents (ids "donation-terms"
// and "privacy") that can be edited but not created or deleted. "Last updated" on the
// website is the date a change was last published.
const sectionList = (name: string, title: string, description: string) =>
  defineField({
    name,
    title,
    description,
    type: 'array',
    of: [
      defineArrayMember({
        type: 'object',
        name: 'section',
        fields: [
          defineField({
            name: 'title',
            title: 'Heading',
            type: 'string',
            validation: (rule) => rule.required(),
          }),
          defineField({
            name: 'body',
            title: 'Text',
            description: 'Leave an empty line between paragraphs.',
            type: 'text',
            rows: 8,
            validation: (rule) => rule.required(),
          }),
        ],
        preview: { select: { title: 'title', subtitle: 'body' } },
      }),
    ],
  });

export const legalPageType = defineType({
  name: 'legalPage',
  title: 'Legal page',
  type: 'document',
  icon: DocumentTextIcon,
  groups: [
    { name: 'english', title: 'English', default: true },
    { name: 'tigrinya', title: 'Tigrinya / ትግርኛ' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Page title',
      type: 'string',
      group: 'english',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: 'Line under the title',
      type: 'string',
      group: 'english',
      validation: (rule) => rule.required(),
    }),
    {
      ...sectionList(
        'sections',
        'Sections',
        'Numbered automatically on the website. Drag to reorder. Changes should be agreed by the trustees first.',
      ),
      group: 'english',
      validation: (rule) => rule.required().min(1),
    },
    defineField({
      name: 'titleTi',
      title: 'Page title in Tigrinya',
      type: 'string',
      group: 'tigrinya',
    }),
    defineField({
      name: 'subtitleTi',
      title: 'Line under the title, in Tigrinya',
      type: 'string',
      group: 'tigrinya',
    }),
    defineField({
      name: 'noteTi',
      title: 'Note shown while there is no Tigrinya text',
      description: 'Tells Tigrinya readers the page is in English only.',
      type: 'text',
      rows: 2,
      group: 'tigrinya',
    }),
    {
      ...sectionList(
        'sectionsTi',
        'Full Tigrinya version (optional)',
        'If filled in, the Tigrinya page shows this instead of the English text. The English version stays the official one.',
      ),
      group: 'tigrinya',
    },
  ],
  preview: { select: { title: 'title', subtitle: 'subtitle' } },
});
