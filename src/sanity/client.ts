import { createClient } from '@sanity/client';
import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url';
import { apiVersion, dataset, projectId, sanityConfigured } from './env';

// Reads published content only, through Sanity's CDN. No token: the dataset is public.
export const client = sanityConfigured
  ? createClient({ projectId, dataset, apiVersion, useCdn: true, perspective: 'published' })
  : null;

const builder = sanityConfigured ? createImageUrlBuilder({ projectId, dataset }) : null;

export function imageUrl(source: SanityImageSource, width: number, height?: number) {
  if (!builder) return undefined;
  let image = builder.image(source).width(width).auto('format').fit('crop');
  if (height) image = image.height(height);
  return image.url();
}
