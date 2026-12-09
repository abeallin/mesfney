'use client';

import { useState, useSyncExternalStore } from 'react';
import { Check, Link as LinkIcon, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ShareButtonsProps {
  url: string;
  title: string;
  labels: { shareTitle: string; share: string; copyLink: string; linkCopied: string };
}

// WhatsApp and Facebook open their own share screens. "Share" uses the phone's share
// sheet (Instagram, Telegram, Messages…) where the browser has one.
const noSubscribe = () => () => {};

export function ShareButtons({ url, title, labels }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  // False while rendering on the server, then the browser's real answer.
  const canShare = useSyncExternalStore(
    noSubscribe,
    () => 'share' in navigator,
    () => false,
  );
  const text = `${title} ${url}`;

  async function copy() {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  return (
    <section aria-labelledby="share-heading" className="mt-10 rounded-2xl bg-brand-50 p-6">
      <h2 id="share-heading" className="text-lg font-semibold text-foreground">
        {labels.shareTitle}
      </h2>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button asChild variant="outline">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(text)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        </Button>
        <Button asChild variant="outline">
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Facebook
          </a>
        </Button>
        <Button asChild variant="outline">
          <a
            href={`https://x.com/intent/post?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            X
          </a>
        </Button>
        {canShare && (
          <Button
            variant="outline"
            onClick={() => navigator.share({ title, url }).catch(() => {})}
          >
            <Share2 className="size-4" aria-hidden />
            {labels.share}
          </Button>
        )}
        <Button variant="outline" onClick={copy}>
          {copied ? (
            <Check className="size-4" aria-hidden />
          ) : (
            <LinkIcon className="size-4" aria-hidden />
          )}
          <span aria-live="polite">{copied ? labels.linkCopied : labels.copyLink}</span>
        </Button>
      </div>
    </section>
  );
}
