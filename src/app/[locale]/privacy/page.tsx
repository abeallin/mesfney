import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal/legal-page';
import { getLegalDocument } from '@/lib/content';
import { getTranslations } from '@/lib/get-translations';

// The text is edited in Sanity ("Privacy notice"); src/data/legal.ts is the fallback.
export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Privacy Notice',
  description:
    "How Mesfiney's Love Foundation collects, uses and protects your personal information.",
};

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = getTranslations(locale);
  const doc = await getLegalDocument('privacy');

  return (
    <LegalPage
      doc={doc}
      locale={locale}
      footerLink={{ href: `/${locale}/donation-terms`, label: t.legal.readDonationTerms }}
    />
  );
}
