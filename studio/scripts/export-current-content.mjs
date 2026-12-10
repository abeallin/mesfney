// Writes the website's current projects, money spent, team, donation terms, privacy
// notice and Tigrinya wording (src/data/*.ts, messages/ti.json) as a Sanity import file,
// so the Studio starts with what the live site shows. Run through tsx, which follows the
// site's "@/" import paths.
//
//   cd studio
//   npm run export-content                             -> writes ./current-content.ndjson
//   npx sanity login                                   (once, in your browser)
//   npx sanity dataset import current-content.ndjson production --missing
//
// --missing only adds documents that are not in Sanity yet, so running it again never
// overwrites edits made in the Studio. Ids match the files, so spending stays linked.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const site = resolve(here, '..', '..');
const load = (file) => import(pathToFileURL(join(site, 'src', 'data', file)).href);

const { projects } = await load('projects.ts');
const { financialRecords } = await load('financials.ts');
const { teamMembers } = await load('team.ts');
const { donationTerms, privacyNotice } = await load('legal.ts');
const en = JSON.parse(readFileSync(join(site, 'messages', 'en.json'), 'utf8'));
const ti = JSON.parse(readFileSync(join(site, 'messages', 'ti.json'), 'utf8'));

// In the Studio a section is one text box with a blank line between paragraphs.
const legalSections = (sections) =>
  sections.map((s, i) => ({
    _key: `section${i + 1}`,
    _type: 'section',
    title: s.title,
    body: s.body.join('\n\n'),
  }));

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
  ...[donationTerms, privacyNotice].map((d) =>
    clean({
      _id: d.id,
      _type: 'legalPage',
      title: d.title,
      titleTi: d.titleTi,
      subtitle: d.subtitle,
      subtitleTi: d.subtitleTi,
      noteTi: d.noteTi,
      sections: legalSections(d.sections),
    }),
  ),
  {
    _id: 'website-text-ti',
    _type: 'websiteText',
    // Only sections and phrases the English file has, as the Studio shows those.
    ...Object.fromEntries(
      Object.entries(en).map(([section, phrases]) => [
        section,
        {
          ...Object.fromEntries(Object.keys(phrases).map((key) => [key, ti[section]?.[key]])),
        },
      ]),
    ),
  },
];

const out = join(here, '..', 'current-content.ndjson');
writeFileSync(out, docs.map((d) => JSON.stringify(d)).join('\n') + '\n');
console.log(`Wrote ${docs.length} documents to ${out}`);
