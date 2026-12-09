import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/shared/page-header';
import { SectionWrapper } from '@/components/layout/section-wrapper';
import { SITE } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Privacy Notice',
  description:
    "How Mesfiney's Love Foundation collects, uses and protects your personal information.",
};

// Privacy notice for a small UK charity (UK GDPR Articles 13–14). Describes what this site and the
// charity actually do: two forms delivered by email, bank-transfer donations, Gift Aid, no cookies or analytics.
// The English text is the authoritative version; the Tigrinya page shows a note and the same text.
const LAST_UPDATED = 'December 2026';

type Section = { title: string; body: string[] };

const sections: Section[] = [
  {
    title: 'Who we are',
    body: [
      `${SITE.name} is a charity registered in England and Wales (charity number ${SITE.registrationNumber}). We are the "controller" of the personal information described in this notice, which means we decide how it is used.`,
      `For anything about your personal information, email us at ${SITE.contact.email}.`,
    ],
  },
  {
    title: 'What we collect',
    body: [
      'When you use our contact form: your name, email address, phone number (if you give it), the subject and your message.',
      'When you use our volunteer form: your name, email address, phone number, the areas you would like to help with, and anything you tell us about your experience and availability.',
      'When you donate: your name and the amount, as shown on our bank statement, and any reference you use. If you give us a Gift Aid declaration, also your home address and confirmation that you are a UK taxpayer.',
      'When you email us or talk to us: whatever you choose to tell us.',
      'Our website does not use cookies, analytics or advertising trackers. Like any website, our hosting provider keeps short-lived technical logs (such as IP addresses) to run and protect the site.',
    ],
  },
  {
    title: 'How we use it, and why we are allowed to',
    body: [
      'To reply to your enquiry, and to arrange volunteering: this is in our legitimate interests as a charity, and you would expect us to do it.',
      'To record and thank you for your donation, and to handle any refund: legitimate interests.',
      'To claim Gift Aid on your donation and keep the records HMRC requires: legal obligation.',
      'To send you updates about our work, such as our twice-yearly updates for members: only with your consent, which you can withdraw at any time by emailing us.',
    ],
  },
  {
    title: 'Who we share it with',
    body: [
      'We never sell your information or share it with other organisations for their own marketing.',
      'We share it only where needed: with HMRC when we claim Gift Aid, and with the service providers that run our website and email, who may only use it to provide their service to us. These are Netlify (website hosting), Resend (delivering form messages to our inbox) and Google (our email inbox).',
      'Some of these providers store data outside the UK. Where they do, they use safeguards approved under UK data protection law.',
      'We may also share information if the law requires it.',
    ],
  },
  {
    title: 'How long we keep it',
    body: [
      'Enquiries: up to 2 years after our last contact with you.',
      'Volunteer details: while you volunteer with us, and up to 2 years after.',
      'Donation and Gift Aid records: 6 years after the end of the financial year the donation was made in, as HMRC requires.',
      'Consent to receive updates: until you withdraw it.',
    ],
  },
  {
    title: 'Your rights',
    body: [
      'You can ask us for a copy of the information we hold about you, and ask us to correct it, delete it, limit how we use it, or stop using it. Where we rely on your consent, you can withdraw it at any time. Email us and we will reply within one month.',
      'If you are unhappy with how we have handled your information, please tell us first so that we can put it right. You also have the right to complain to the Information Commissioner’s Office (ICO) at ico.org.uk or on 0303 123 1113.',
    ],
  },
  {
    title: 'Changes to this notice',
    body: [
      `We may update this notice from time to time. The latest version is always on this page. Last updated: ${LAST_UPDATED}.`,
    ],
  },
];

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isTi = locale === 'ti';

  return (
    <>
      <PageHeader
        title={isTi ? 'ምሕላው ውልቃዊ ሓበሬታ' : 'Privacy Notice'}
        subtitle={
          isTi
            ? 'ውልቃዊ ሓበሬታኹም ብኸመይ ከም እንእክቦ፡ ከም እንጥቀመሉን ከም እንሕልዎን።'
            : 'How we collect, use and protect your personal information.'
        }
      />

      <SectionWrapper>
        <div className="mx-auto max-w-3xl">
          {isTi && (
            <p className="mb-10 rounded-2xl border border-trust-200 bg-trust-50/60 p-5 text-sm leading-relaxed text-trust-900">
              እዚ ሓበሬታ እዚ ብእንግሊዝኛ ጥራይ እዩ ዝርከብ። ሕቶታት እንተሃልዩኩም፡ ብኢመይል ርኸቡና።
            </p>
          )}

          <div lang="en" className="space-y-10">
            {sections.map((section, i) => (
              <section key={section.title}>
                <h2 className="font-serif text-2xl font-semibold text-foreground">
                  {i + 1}. {section.title}
                </h2>
                <div className="mt-3 space-y-3 leading-relaxed text-muted-foreground">
                  {section.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <p className="mt-12 text-sm text-muted-foreground">
            <Link
              href={`/${locale}/donation-terms`}
              className="font-medium text-brand-700 hover:underline"
            >
              {isTi ? 'ናይ ልግሲ ውዕላትን ቅጥዕታትን' : 'Read our donation terms'}
            </Link>
          </p>
        </div>
      </SectionWrapper>
    </>
  );
}
