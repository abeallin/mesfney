import { ImageResponse } from 'next/og';
import { getEvent } from '@/lib/events';
import { formatEventDate } from '@/lib/format-event-date';

// The picture WhatsApp, Facebook and others show when an event link is shared.
// English only: the image renderer's built-in font has no Ge'ez script.
export const revalidate = 300;
export const alt = "Event from Mesfiney's Love Foundation";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function EventImage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { slug } = await params;
  const event = await getEvent(slug);
  const title = event?.title ?? "Mesfiney's Love Foundation";
  const when = event ? formatEventDate(event, 'en') : '';
  // Satori decodes JPEG and PNG, not WebP, so ask Sanity's CDN for a JPEG.
  const photo = event?.imageUrl?.replace('auto=format', 'fm=jpg');

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: 'linear-gradient(135deg, #082f2c 0%, #115e59 55%, #93370e 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: 64,
            width: photo ? 640 : 1200,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: '#ec7a10',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 24,
              }}
            >
              ♥
            </div>
            <span style={{ fontSize: 22, fontWeight: 700 }}>Mesfiney&apos;s Love Foundation</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 20, color: '#fdba74', fontWeight: 700, letterSpacing: 2 }}>
              EVENT
            </span>
            <div
              style={{
                marginTop: 12,
                fontSize: photo ? 52 : 64,
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: -1,
              }}
            >
              {title}
            </div>
            {when && (
              <div style={{ marginTop: 22, fontSize: 26, color: '#fdedd3' }}>{when}</div>
            )}
            {event?.location && (
              <div style={{ marginTop: 6, fontSize: 24, color: '#ccfbf1' }}>{event.location}</div>
            )}
          </div>

          <span style={{ fontSize: 18, color: '#99f6e4' }}>UK Registered Charity No. 1139089</span>
        </div>
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element -- rendered by Satori, not the browser
          <img
            src={photo}
            alt=""
            width={560}
            height={630}
            style={{ width: 560, height: 630, objectFit: 'cover' }}
          />
        )}
      </div>
    ),
    size,
  );
}
