import { defineConfig } from 'sanity';
import { structureTool, type StructureBuilder } from 'sanity/structure';
import { schemaTypes } from './schemaTypes';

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

export default defineConfig({
  name: 'default',
  title: "Mesfiney's Love Foundation",
  projectId: 'kq4yqvv7',
  dataset: 'production',
  schema: { types: schemaTypes },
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
          ]),
    }),
  ],
});
