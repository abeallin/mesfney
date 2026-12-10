import { defineConfig } from 'sanity';
import { structureTool, type StructureBuilder } from 'sanity/structure';
import { schemaTypes, SINGLETON_TYPES } from './schemaTypes';

// One menu entry per kind of content, each list in the order the website shows it.
const list = (
  S: StructureBuilder,
  type: string,
  title: string,
  field: string,
  direction: 'asc' | 'desc',
) =>
  S.listItem()
    .title(title)
    .schemaType(type)
    .child(S.documentTypeList(type).title(title).defaultOrdering([{ field, direction }]));

// A fixed document, opened directly from the menu.
const single = (S: StructureBuilder, type: string, id: string, title: string) =>
  S.listItem()
    .title(title)
    .id(id)
    .schemaType(type)
    .child(S.document().schemaType(type).documentId(id).title(title));

export default defineConfig({
  name: 'default',
  title: "Mesfiney's Love Foundation",
  projectId: 'kq4yqvv7',
  dataset: 'production',
  schema: {
    types: schemaTypes,
    // Fixed documents are never offered under "Create new".
    templates: (templates) => templates.filter((t) => !SINGLETON_TYPES.has(t.schemaType)),
  },
  document: {
    // Fixed documents can be edited and published, but not deleted, duplicated or unpublished.
    actions: (actions, context) =>
      SINGLETON_TYPES.has(context.schemaType)
        ? actions.filter(
            (a) => !['delete', 'duplicate', 'unpublish'].includes(a.action ?? ''),
          )
        : actions,
  },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Website')
          .items([
            list(S, 'event', 'Events', 'date', 'desc'),
            list(S, 'project', 'Projects', 'yearStart', 'asc'),
            list(S, 'spending', 'Money spent', 'year', 'asc'),
            list(S, 'teamMember', 'Team', 'order', 'asc'),
            S.divider(),
            single(S, 'legalPage', 'donation-terms', 'Donation terms'),
            single(S, 'legalPage', 'privacy', 'Privacy notice'),
            S.divider(),
            single(S, 'websiteText', 'website-text-ti', 'Tigrinya website text'),
          ]),
    }),
  ],
});
