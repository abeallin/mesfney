import { TranslateIcon } from '@sanity/icons/Translate';
import { defineField, defineType } from 'sanity';
import en from '../../messages/en.json';

// "Tigrinya website text": one document (id "website-text-ti") holding the Tigrinya for
// every fixed piece of wording on the site: menus, buttons, headings. Fields are made from
// messages/en.json, so new wording appears here after the Studio is redeployed.
// Each field's label is the English text; an empty field keeps the Tigrinya in messages/ti.json.
// The website copies these in when it is built (scripts/pull-tigrinya.mjs).

const SECTION_TITLES: Record<string, string> = {
  LanguageToggle: 'Language switch',
  Header: 'Header',
  nav: 'Menu',
  home: 'Home page',
  about: 'Our Story page',
  achievements: 'Achievements page',
  contact: 'Contact page',
  contactForm: 'Contact form',
  donate: 'Donate page',
  events: 'Events',
  team: 'Team page',
  volunteer: 'Volunteer page',
  volunteerForm: 'Volunteer form',
  footer: 'Footer',
  common: 'Shared wording',
  legal: 'Donation terms and privacy',
};

const sections = en as Record<string, Record<string, string>>;

export const websiteTextType = defineType({
  name: 'websiteText',
  title: 'Tigrinya website text',
  type: 'document',
  icon: TranslateIcon,
  fields: Object.entries(sections).map(([section, phrases]) =>
    defineField({
      name: section,
      title: SECTION_TITLES[section] ?? section,
      type: 'object',
      options: { collapsible: true, collapsed: true },
      // Phrases with no English (unused placeholders) are left out.
      fields: Object.entries(phrases)
        .filter(([, english]) => english.trim() !== '')
        .map(([key, english]) =>
          defineField({
            name: key,
            title: english,
            type: english.length > 70 ? 'text' : 'string',
            ...(english.length > 70 && { rows: 3 }),
          }),
        ),
    }),
  ),
  preview: { prepare: () => ({ title: 'Tigrinya website text' }) },
});
