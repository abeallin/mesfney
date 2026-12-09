import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: { projectId: 'kq4yqvv7', dataset: 'production' },
  // Hosted free by Sanity at https://mesfiney.sanity.studio after `npm run deploy`.
  studioHost: 'mesfiney',
  deployment: { autoUpdates: true },
});
