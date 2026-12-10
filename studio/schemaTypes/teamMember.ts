import { UserIcon } from '@sanity/icons/User';
import { defineField, defineType } from 'sanity';

// The website translates these roles itself, so editors only pick one.
export const ROLES = [
  { title: 'Chair', value: 'chair' },
  { title: 'Secretary', value: 'secretary' },
  { title: 'Finances', value: 'finances' },
  { title: 'Fundraiser', value: 'fundraiser' },
  { title: 'Volunteer', value: 'volunteer' },
];

export const teamMemberType = defineType({
  name: 'teamMember',
  title: 'Team member',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'nameTi',
      title: 'ስም (Name in Tigrinya)',
      type: 'string',
    }),
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string',
      options: { list: ROLES, layout: 'radio' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Special title (optional)',
      description: 'Shown instead of the role. "Chair & Founder" and "Co-Chair" are translated automatically.',
      type: 'string',
    }),
    defineField({
      name: 'titleTi',
      title: 'Special title in Tigrinya (only for other titles)',
      type: 'string',
    }),
    defineField({
      name: 'isFounder',
      title: 'Founder',
      description: 'Founders and chairs are shown at the top, under Leadership.',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'isCurrent',
      title: 'Show on the website',
      description: 'Switch off when someone steps down, instead of deleting them.',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'photo',
      title: 'Photo (optional)',
      description: 'Without a photo, their initials are shown.',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'order',
      title: 'Position on the page',
      description: '1 is first. Leave gaps (10, 20, 30) to make room for new people.',
      type: 'number',
      validation: (rule) => rule.required().integer().min(0),
    }),
  ],
  orderings: [{ title: 'Position on the page', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] }],
  preview: {
    select: { title: 'name', role: 'role', special: 'title', current: 'isCurrent', media: 'photo' },
    prepare({ title, role, special, current, media }) {
      const roleTitle = special || ROLES.find((r) => r.value === role)?.title || '';
      return { title, subtitle: current === false ? `${roleTitle} · hidden` : roleTitle, media };
    },
  },
});
