import Link from 'next/link';
import { PageHeader } from '@/components/shared/page-header';
import { SectionWrapper } from '@/components/layout/section-wrapper';
import { getTranslations } from '@/lib/get-translations';
import type { LegalDocument } from '@/types';

interface LegalPageProps {
  doc: LegalDocument;
  locale: string;
  footerLink: { href: string; label: string };
}

// Donation terms and privacy notice. On the Tigrinya page the Tigrinya version is shown
// when one has been written; otherwise a note and the English text.
export function LegalPage({ doc, locale, footerLink }: LegalPageProps) {
  const t = getTranslations(locale);
  const isTi = locale === 'ti';
  const tigrinyaText = isTi && doc.sectionsTi && doc.sectionsTi.length > 0;
  const sections = tigrinyaText ? doc.sectionsTi! : doc.sections;
  const updated = new Intl.DateTimeFormat(isTi ? 'ti-ER' : 'en-GB', {
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/London',
  }).format(new Date(doc.lastUpdated));

  return (
    <>
      <PageHeader
        title={(isTi && doc.titleTi) || doc.title}
        subtitle={(isTi && doc.subtitleTi) || doc.subtitle}
      />

      <SectionWrapper>
        <div className="mx-auto max-w-3xl">
          {isTi && !tigrinyaText && doc.noteTi && (
            <p className="mb-10 rounded-2xl border border-trust-200 bg-trust-50/60 p-5 text-sm leading-relaxed text-trust-900">
              {doc.noteTi}
            </p>
          )}

          <div lang={tigrinyaText ? 'ti' : 'en'} className="space-y-10">
            {sections.map((section, i) => (
              <section key={`${i}-${section.title}`}>
                <h2 className="font-serif text-2xl font-semibold text-foreground">
                  {i + 1}. {section.title}
                </h2>
                <div className="mt-3 space-y-3 leading-relaxed text-muted-foreground">
                  {section.body.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <p className="mt-10 text-sm text-muted-foreground">
            {t.legal.lastUpdated}: {updated}
          </p>

          <p className="mt-6 text-sm text-muted-foreground">
            <Link href={footerLink.href} className="font-medium text-brand-700 hover:underline">
              {footerLink.label}
            </Link>
          </p>
        </div>
      </SectionWrapper>
    </>
  );
}
