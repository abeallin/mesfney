// Writes the website's current projects, money spent and team (src/data/*.ts) as a
// Sanity import file, so the Studio starts with what the live site shows.
//
//   cd studio
//   node scripts/export-current-content.mjs          -> writes ./current-content.ndjson
//   npx sanity login                                   (once, in your browser)
//   npx sanity dataset import current-content.ndjson production --missing
//
// --missing only adds documents that are not in Sanity yet, so running it again never
// overwrites edits made in the Studio. Ids match the files, so spending stays linked.
import { writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const site = resolve(here, '..', '..');
const load = (file) => import(pathToFileURL(join(site, 'src', 'data', file)).href);

const { projects } = await load('projects.ts');
const { financialRecords } = await load('financials.ts');
const { teamMembers } = await load('team.ts');

// Drop empty fields so the Studio shows them as blank, not as "undefined".
const clean = (doc) => Object.fromEntries(Object.entries(doc).filter(([, v]) => v !== undefined));
const asset = (kind, publicPath) => ({
  _type: kind,
  asset: undefined,
  _sanityAsset: `${kind}@${pathToFileURL(join(site, 'public', publicPath)).href}`,
});

const docs = [
  ...projects.map((p) =>
    clean({
      _id: p.id,
      _type: 'project',
      title: p.title,
      titleTi: p.titleTi,
      yearStart: p.yearStart,
      yearEnd: p.yearEnd,
      partner: p.partner,
      partnerTi: p.partnerTi,
      achievement: p.achievement,
      achievementTi: p.achievementTi,
      description: p.description,
      descriptionTi: p.descriptionTi,
      featured: p.featured ?? false,
      thankYouLetters: p.thankYouLetters?.map((l, i) =>
        clean({
          _key: `letter${i + 1}`,
          _type: 'letter',
          title: l.title,
          titleTi: l.titleTi,
          image: clean(asset('image', l.url)),
          pdf: l.pdfUrl ? clean(asset('file', l.pdfUrl)) : undefined,
        }),
      ),
    }),
  ),
  ...financialRecords.map((r) =>
    clean({
      _id: r.id,
      _type: 'spending',
      period: r.period,
      periodTi: r.periodTi,
      year: r.yearStart,
      amountSpent: r.amountSpent,
      amountRaised: r.amountRaised,
      notes: r.notes,
      notesTi: r.notesTi,
      project: r.projectId ? { _type: 'reference', _ref: r.projectId } : undefined,
    }),
  ),
  ...teamMembers.map((m) =>
    clean({
      _id: `team-${m.id}`,
      _type: 'teamMember',
      name: m.name,
      nameTi: m.nameTi,
      role: m.role,
      title: m.title,
      isFounder: m.isFounder,
      isCurrent: m.isCurrent,
      order: m.order * 10,
    }),
  ),
];

const out = join(here, '..', 'current-content.ndjson');
writeFileSync(out, docs.map((d) => JSON.stringify(d)).join('\n') + '\n');
console.log(`Wrote ${docs.length} documents to ${out}`);
