import { SITE } from '@/lib/constants';
import type { LegalDocument } from '@/types';

// Fallback copies of the donation terms and privacy notice. The live text is edited in
// Sanity (https://mesfiney.sanity.studio, "Donation terms" and "Privacy notice") and
// loaded by getLegalDocument in src/lib/content.ts; these are shown only if Sanity has none.
// The English text is the authoritative version.

const LAST_UPDATED = '2026-12-01';

// Privacy notice for a small UK charity (UK GDPR Articles 13–14). Describes what this site and the
// charity actually do: two forms delivered by email, bank-transfer donations, Gift Aid, no cookies or analytics.
export const privacyNotice: LegalDocument = {
  id: 'privacy',
  title: 'Privacy Notice',
  titleTi: 'ምሕላው ውልቃዊ ሓበሬታ',
  subtitle: 'How we collect, use and protect your personal information.',
  subtitleTi: 'ውልቃዊ ሓበሬታኹም ብኸመይ ከም እንእክቦ፡ ከም እንጥቀመሉን ከም እንሕልዎን።',
  noteTi: 'እዚ ሓበሬታ እዚ ብእንግሊዝኛ ጥራይ እዩ ዝርከብ። ሕቶታት እንተሃልዩኩም፡ ብኢመይል ርኸቡና።',
  lastUpdated: LAST_UPDATED,
  sections: [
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
      'We may update this notice from time to time. The latest version is always on this page.',
    ],
  },
],
};

// Generic donation terms for a small UK charity taking bank transfers.
export const donationTerms: LegalDocument = {
  id: 'donation-terms',
  title: 'Donation Terms',
  titleTi: 'ናይ ልግሲ ውዕላትን ቅጥዕታትን',
  subtitle: 'How your donation is made, used and protected.',
  subtitleTi: 'ልግስኹም ብኸመይ ከም ዝእከብ፡ ከም ዝጥቀመሉን ከም ዝሕሎን።',
  noteTi: 'እዞም ውዕላት ብእንግሊዝኛ ጥራይ እዮም ዝርከቡ። ሕቶታት እንተሃልዩኩም፡ ብኢመይል ርኸቡና።',
  lastUpdated: LAST_UPDATED,
  sections: [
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
      'We may update these terms from time to time. The version on this page applies to donations made after it was published.',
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
],
};
