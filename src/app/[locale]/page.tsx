import { HeroSection } from '@/components/home/hero-section';
import { ImpactStats } from '@/components/home/impact-stats';
import { MissionPreview } from '@/components/home/mission-preview';
import { FeaturedProjects } from '@/components/home/featured-projects';
import { CTABanner } from '@/components/home/cta-banner';

// Picks up edits made in Sanity within 5 minutes (src/lib/content.ts).
export const revalidate = 300;

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <>
      <HeroSection locale={locale} />
      <ImpactStats locale={locale} />
      <MissionPreview locale={locale} />
      <FeaturedProjects locale={locale} />
      <CTABanner locale={locale} />
    </>
  );
}
