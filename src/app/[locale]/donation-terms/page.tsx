import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/legal-page';
import { getLegalDocument } from '@/lib/content';
import { getTranslations } from '@/lib/get-translations';

// The text is edited in Sanity ("Donation terms"); src/data/legal.ts is the fallback.
export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Donation Terms',
  description:
    "How donations to Mesfiney's Love Foundation are made, used, refunded and protected.",
};

export default async function DonationTermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = getTranslations(locale);
  const doc = await getLegalDocument('donation-terms');

  return (
    <LegalPage
      doc={doc}
      locale={locale}
      footerLink={{ href: `/${locale}/donate`, label: t.legal.backToDonate }}
    />
  );
}
