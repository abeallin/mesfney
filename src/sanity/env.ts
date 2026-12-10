// Sanity project the trustees edit at https://mesfiney.sanity.studio (see studio/).
// Set SANITY_PROJECT_ID to an empty string to fall back to src/data/events.ts.
export const projectId = process.env.SANITY_PROJECT_ID ?? 'kq4yqvv7';
export const dataset = process.env.SANITY_DATASET || 'production';
export const apiVersion = '2026-12-01';

export const sanityConfigured = projectId !== '';
