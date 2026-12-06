import { ImageResponse } from 'next/og';
import { eventSlugs, getCityEvent } from '../data';

export const alt = 'User & Agents city gathering';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return eventSlugs.map((city) => ({ city }));
}

export default async function Image({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const event = getCityEvent(city);
  if (!event) throw new Error('Unknown event city');
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 68, background: '#f6f5ef', color: '#20231c', fontFamily: 'sans-serif' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <div style={{ display: 'flex', width: 58, height: 58, justifyContent: 'center', alignItems: 'center', background: '#20231c', color: 'white', borderRadius: 4, fontSize: 23, fontWeight: 700 }}>u&amp;a</div>
            <div style={{ fontSize: 26, fontWeight: 600 }}>User &amp; Agents</div>
          </div>
          <div style={{ fontSize: 22 }}>City gathering / 2026</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 85, fontWeight: 700, letterSpacing: -6, lineHeight: 1.05 }}>User &amp; Agents</div>
            <div style={{ display: 'flex', fontSize: 115, fontWeight: 700, letterSpacing: -7, lineHeight: 1.05 }}>{event.city}.</div>
            <div style={{ display: 'flex', fontSize: 26, marginTop: 27 }}>{event.dateLabel} / {event.venue.name}</div>
          </div>
          <div style={{ display: 'flex', width: 225, height: 225, background: event.accent, justifyContent: 'center', alignItems: 'center', fontSize: 120, fontWeight: 700, letterSpacing: -10 }}>{event.day}</div>
        </div>
      </div>
    ),
    size,
  );
}
