import { CreditCardIcon } from '@sanity/icons/CreditCard';
import { defineField, defineType } from 'sanity';

// One line of the finance summary on the Achievements page. The website adds these
// up for the total raised and spent, on the home page and elsewhere.
export const spendingType = defineType({
  name: 'spending',
  title: 'Money spent',
  type: 'document',
  icon: CreditCardIcon,
  fields: [
    defineField({
      name: 'period',
      title: 'Year or years',
      description: 'As it should read on the page, for example "2026" or "2013 – 2024".',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'year',
      title: 'Year it started (for sorting)',
      type: 'number',
      validation: (rule) => rule.required().integer().min(2008).max(2100),
    }),
    defineField({
      name: 'amountSpent',
      title: 'Amount spent (£)',
      description: 'Pounds and pence, for example 2000 or 2338.25.',
      type: 'number',
      validation: (rule) => rule.required().positive().precision(2),
    }),
    defineField({
      name: 'amountRaised',
      title: 'Amount raised in that period (£, optional)',
      type: 'number',
      validation: (rule) => rule.positive().precision(2),
    }),
    defineField({
      name: 'notes',
      title: 'What it was spent on',
      type: 'string',
      validation: (rule) => rule.required().max(140),
    }),
    defineField({
      name: 'notesTi',
      title: 'What it was spent on, in Tigrinya',
      type: 'string',
    }),
    defineField({
      name: 'periodTi',
      title: 'Year or years, in Tigrinya (only if it differs)',
      type: 'string',
    }),
    defineField({
      name: 'project',
      title: 'Project it paid for (optional)',
      description: "Adds this amount to the project's figure on the timeline.",
      type: 'reference',
      to: [{ type: 'project' }],
    }),
  ],
  orderings: [{ title: 'Year, oldest first', name: 'yearAsc', by: [{ field: 'year', direction: 'asc' }] }],
  preview: {
    select: { period: 'period', amount: 'amountSpent', notes: 'notes' },
    prepare({ period, amount, notes }) {
      const pounds =
        typeof amount === 'number'
          ? `£${amount.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
          : '£?';
      return { title: `${period ?? ''}: ${pounds}`, subtitle: notes };
    },
  },
});
