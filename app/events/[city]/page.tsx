import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { EventWebsite } from '../EventWebsite';
import { eventSlugs, getCityEvent } from '../data';

export const dynamicParams = false;

export function generateStaticParams() {
  return eventSlugs.map((city) => ({ city }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  const event = getCityEvent(city);
  if (!event) return {};
  const description = event.introduction;
  return {
    metadataBase: new URL(event.domain),
    title: event.title,
    description,
    alternates: { canonical: event.domain },
    openGraph: {
      type: 'website',
      url: event.domain,
      siteName: 'User & Agents',
      title: event.title,
      description,
      images: [{ url: '/events/' + city + '/opengraph-image', width: 1200, height: 630, alt: event.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: event.title,
      description,
      images: ['/events/' + city + '/opengraph-image'],
    },
  };
}

export default async function CityEventPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  const event = getCityEvent(city);
  if (!event) notFound();
  return <EventWebsite event={event} />;
}
