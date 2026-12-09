import Link from 'next/link';
import { Heart, Mail, ExternalLink } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { SITE, NAV_LINKS, NAV_KEY_MAP } from '@/lib/constants';
import { getTranslations } from '@/lib/get-translations';

export function Footer({ locale }: { locale: string }) {
  const t = getTranslations(locale);
  const navMap = t.nav as Record<string, string>;

  return (
    <footer className="border-t bg-muted/50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* About */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Heart className="size-5 fill-brand-500 text-brand-500" />
              <span className="font-serif font-bold text-foreground">{t.Header.title}</span>
            </div>
            <p className="text-sm text-muted-foreground">
              {t.footer.about}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-3 font-semibold text-foreground">{t.footer.quickLinks}</h3>
            <ul className="space-y-1">
              {NAV_LINKS.filter((link) => link.href !== '/contact').map((link) => {
                const href = link.href === '/' ? `/${locale}` : `/${locale}${link.href}`;
                return (
                  <li key={link.href}>
                    <Link
                      href={href}
                      className="inline-block py-1 text-sm text-muted-foreground transition-colors hover:text-brand-700"
                    >
                      {navMap[NAV_KEY_MAP[link.href]]}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-3 font-semibold text-foreground">{t.footer.contactUs}</h3>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li className="flex items-center gap-2 py-1">
                <Mail className="size-4 shrink-0 text-trust-600" />
                <a
                  href={`mailto:${SITE.contact.email}`}
                  className="transition-colors hover:text-brand-700"
                >
                  {SITE.contact.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="mb-3 font-semibold text-foreground">{t.footer.legal}</h3>
            <a
              href={SITE.charityCommissionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-brand-700"
            >
              <span>{t.common.charityRegistration}</span>
              <ExternalLink className="size-3.5" />
            </a>
            <p className="mt-1 text-sm text-muted-foreground">
              {t.Header.title}
            </p>
            <Link
              href={`/${locale}/donation-terms`}
              className="mt-2 inline-block py-1 text-sm text-muted-foreground transition-colors hover:text-brand-700"
            >
              {locale === 'ti' ? 'ናይ ልግሲ ውዕላትን ቅጥዕታትን' : 'Donation terms'}
            </Link>
            <Link
              href={`/${locale}/privacy`}
              className="block py-1 text-sm text-muted-foreground transition-colors hover:text-brand-700"
            >
              {locale === 'ti' ? 'ምሕላው ውልቃዊ ሓበሬታ' : 'Privacy notice'}
            </Link>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="text-center text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} {t.Header.title}. {t.footer.rightsReserved}
          </p>
        </div>
      </div>
    </footer>
  );
}
