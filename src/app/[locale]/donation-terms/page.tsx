import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHeader } from '@/components/shared/page-header';
import { SectionWrapper } from '@/components/layout/section-wrapper';
import { SITE } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Donation Terms',
  description:
    "How donations to Mesfiney's Love Foundation are made, used, refunded and protected.",
};

// Generic donation terms for a small UK charity taking bank transfers.
// The English text is the authoritative version; the Tigrinya page shows a note and the same text.
const LAST_UPDATED = 'December 2026';

type Section = { title: string; body: string[] };

function sections(): Section[] {
  return [
    {
      title: 'About us',
      body: [
        `${SITE.name} ("we", "us") is a charity registered in England and Wales (charity number ${SITE.registrationNumber}). Our bank account is held in the name ${SITE.bank.accountName}.`,
        'These terms apply to every donation made to us, however it is made. By making a donation you agree to them.',
      ],
    },
    {
      title: 'Your donation',
      body: [
        'A donation is a voluntary gift. You do not receive goods, services or any other benefit in return.',
        'We accept donations by bank transfer. Please use your full name as the payment reference so that we can identify and thank you. If you are giving from outside the UK, use the SWIFT/BIC and IBAN shown on our Donate page.',
        'Any charges made by your bank, including for international transfers or currency conversion, are paid by you. We receive the amount that reaches our account.',
        'Regular gifts by standing order are set up, changed and cancelled through your own bank. Please let us know if you set one up, so that we can thank you and keep you updated.',
      ],
    },
    {
      title: 'How we use your donation',
      body: [
        'Donations are used to further our charitable purposes: promoting the physical and mental wellbeing, the education and the relief of poverty of children in need and children with special needs in Eritrea.',
        'Unless you tell us otherwise, your donation goes where it is needed most. If you would like your gift to support a particular project, tell us before you give. If that project is fully funded or cannot go ahead, we will use your gift for a similar purpose or contact you first.',
        'All of our trustees and volunteers give their time free of charge.',
      ],
    },
    {
      title: 'Refunds',
      body: [
        'If you made a donation by mistake, for example the wrong amount or a duplicate payment, contact us within 30 days and we will refund it to the account it came from.',
        'We may not be able to refund a donation once it has been spent on our work or once Gift Aid has been claimed on it.',
      ],
    },
    {
      title: 'Gift Aid',
      body: [
        'If you are a UK taxpayer we can claim an extra 25p for every £1 you give, at no cost to you. To do this we need a Gift Aid declaration from you; ask us for one when you donate.',
        'You must pay at least as much Income Tax or Capital Gains Tax in the tax year as all the charities and Community Amateur Sports Clubs you donate to will reclaim on your gifts. If you pay less, it is your responsibility to pay any difference.',
        'Please tell us if you change your name or address, or no longer pay enough tax, so that we can update or cancel your declaration.',
      ],
    },
    {
      title: 'Your personal information',
      body: [
        'We keep the details you give us (such as your name, contact details and donation history) only to process your donation, claim Gift Aid, thank you and, if you have agreed, send you updates about our work.',
        'We never sell your information or share it with other organisations for their own use. We follow UK data protection law (the UK GDPR and the Data Protection Act 2018).',
        'You can ask to see the information we hold about you, correct it, or ask us to delete it, by emailing us. Our Privacy Notice explains this in full.',
      ],
    },
    {
      title: 'Declining a donation',
      body: [
        'We may decline or return a donation if accepting it would conflict with our charitable purposes, our values or the law, or would harm the charity’s reputation.',
      ],
    },
    {
      title: 'Changes to these terms',
      body: [
        `We may update these terms from time to time. The version on this page applies to donations made after it was published. Last updated: ${LAST_UPDATED}.`,
        'These terms are governed by the law of England and Wales.',
      ],
    },
    {
      title: 'Questions and complaints',
      body: [
        `If you have any questions about these terms or your donation, email us at ${SITE.contact.email}.`,
        'If you are unhappy with how we have handled your donation or any of our fundraising, please email us. We will acknowledge your complaint within 7 days and aim to resolve it within 28 days.',
        'If you are still not satisfied, you can contact the Fundraising Regulator at fundraisingregulator.org.uk.',
      ],
    },
  ];
}

export default async function DonationTermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isTi = locale === 'ti';

  return (
    <>
      <PageHeader
        title={isTi ? 'ናይ ልግሲ ውዕላትን ቅጥዕታትን' : 'Donation Terms'}
        subtitle={
          isTi
            ? 'ልግስኹም ብኸመይ ከም ዝእከብ፡ ከም ዝጥቀመሉን ከም ዝሕሎን።'
            : 'How your donation is made, used and protected.'
        }
      />

      <SectionWrapper>
        <div className="mx-auto max-w-3xl">
          {isTi && (
            <p className="mb-10 rounded-2xl border border-trust-200 bg-trust-50/60 p-5 text-sm leading-relaxed text-trust-900">
              እዞም ውዕላት ብእንግሊዝኛ ጥራይ እዮም ዝርከቡ። ሕቶታት እንተሃልዩኩም፡ ብኢመይል ርኸቡና።
            </p>
          )}

          <div lang="en" className="space-y-10">
            {sections().map((section, i) => (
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
              href={`/${locale}/donate`}
              className="font-medium text-brand-700 hover:underline"
            >
              {isTi ? '← ናብ ገጽ ልግሲ ተመለሱ' : '← Back to Donate'}
            </Link>
          </p>
        </div>
      </SectionWrapper>
    </>
  );
}
