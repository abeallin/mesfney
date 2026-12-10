// Runs before `next build` (npm run build). Copies the Tigrinya wording edited in Sanity
// ("Tigrinya website text", document website-text-ti) into messages/ti.json for this build.
// Only phrases that exist in messages/en.json and are filled in are used; anything else
// keeps the Tigrinya already in the file. If Sanity can't be reached the build carries on
// with the file as it is, so a Sanity outage never stops a deploy.
import { readFileSync, writeFileSync } from 'node:fs';

const PROJECT = process.env.SANITY_PROJECT_ID ?? 'kq4yqvv7';
const DATASET = process.env.SANITY_DATASET || 'production';

// Returns early instead of process.exit: exiting right after fetch crashes Node on Windows.
async function main() {
  if (!PROJECT) {
    console.log('pull-tigrinya: no Sanity project, keeping messages/ti.json');
    return;
  }

  const file = new URL('../messages/ti.json', import.meta.url);
  const en = JSON.parse(readFileSync(new URL('../messages/en.json', import.meta.url), 'utf8'));
  const raw = readFileSync(file, 'utf8');
  const ti = JSON.parse(raw);

  const query = encodeURIComponent('*[_id == "website-text-ti"][0]');
  // The live API, not the CDN: a build right after publishing must not get a cached copy.
  const url = `https://${PROJECT}.api.sanity.io/v2026-12-01/data/query/${DATASET}?query=${query}&perspective=published`;

  let doc;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    doc = (await res.json()).result;
  } catch (error) {
    console.warn(`pull-tigrinya: could not read Sanity (${error.message}), keeping messages/ti.json`);
    return;
  }

  if (!doc) {
    console.log('pull-tigrinya: no Tigrinya text in Sanity yet, keeping messages/ti.json');
    return;
  }

  let changed = 0;
  for (const [section, phrases] of Object.entries(en)) {
    for (const key of Object.keys(phrases)) {
      const value = doc[section]?.[key];
      if (typeof value === 'string' && value.trim() !== '') {
        ti[section] ??= {};
        if (ti[section][key] !== value.trim()) changed++;
        ti[section][key] = value.trim();
      }
    }
  }

  const eol = raw.includes('\r\n') ? '\r\n' : '\n';
  writeFileSync(file, JSON.stringify(ti, null, 2).replaceAll('\n', eol) + eol);
  console.log(`pull-tigrinya: ${changed} phrase(s) updated from Sanity`);
}

await main();
