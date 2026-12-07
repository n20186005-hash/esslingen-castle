import type { Metadata } from 'next';
import { siteFacts } from '@/content/esslinger-burg';
import { nearbyPath } from '@/content/nearby';
import { topicLocales, type TopicLocale } from '@/lib/topic';

export function nearbyMetadata(locale: TopicLocale, title: string, description: string, slug?: string): Metadata {
  const url = (language: string) => siteFacts.baseUrl + nearbyPath(language, slug);
  const images = slug ? [`${siteFacts.baseUrl}/nearby/${slug}.webp`] : undefined;
  return {
    title, description,
    alternates: {
      canonical: url(locale),
      languages: { ...Object.fromEntries(topicLocales.map((language) => [language, url(language)])), 'x-default': url('de') },
    },
    openGraph: {
      title, description, url: url(locale), type: 'website',
      images,
    },
    twitter: { card: images ? 'summary_large_image' : 'summary', title, description, images },
  };
}
