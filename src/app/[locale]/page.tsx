import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import LocalTipsSection from '@/components/LocalTipsSection';
import WeatherSection from '@/components/WeatherSection';
import FacilitiesSection from '@/components/FacilitiesSection';
import HistorySection from '@/components/HistorySection';
import BasicInfo from '@/components/BasicInfo';
import HoursSection from '@/components/HoursSection';
import TicketsSection from '@/components/TicketsSection';
import TransportSection from '@/components/TransportSection';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import MapEmbed from '@/components/MapEmbed';
import FaqSection from '@/components/FaqSection';
import SourcesSection from '@/components/SourcesSection';
import HomeStructuredData from '@/components/HomeStructuredData';
import { copy, isTopicLocale, nearbyHighlights, nearbyPath, schurwaldRoute } from '@/content/nearby';
import Footer from '@/components/Footer';
import { siteFacts } from '@/content/esslinger-burg';

export const metadata = {
  other: {
    'geo.position': `${siteFacts.latitude};${siteFacts.longitude}`,
    ICBM: `${siteFacts.latitude}, ${siteFacts.longitude}`,
  },
};

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const pageUrl = `${siteFacts.baseUrl}/${locale}`;

  return (
    <>
      <Header />
      <HomeStructuredData locale={locale} pageUrl={pageUrl} />
      <main>
        <Hero />
        <Intro />
        {isTopicLocale(locale) && (
          <section aria-labelledby="nearby-home-title" className="max-w-6xl mx-auto px-4 sm:px-6 mb-8 space-y-4">
            <h2 id="nearby-home-title" className="font-display text-2xl sm:text-3xl font-semibold">{copy[locale].nearbyHeading}</h2>
            <a className="block rounded-xl border p-4 hover:underline" href={nearbyPath(locale, schurwaldRoute.slug)}
              style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>
              <span className="block font-semibold">{schurwaldRoute[locale].name}</span>
              <span className="block text-sm mt-1">{schurwaldRoute[locale].intro}</span>
            </a>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {nearbyHighlights.map((place) => (
                <li key={place.slug}>
                  <a className="block h-full rounded-xl border p-4 hover:underline" href={nearbyPath(locale, place.slug)}
                    style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>
                    <span className="block font-semibold">{place[locale].name}</span>
                    <span className="block text-sm mt-1">{place[locale].intro}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a className="inline-block font-medium underline underline-offset-4" style={{ color: 'var(--accent)' }} href={nearbyPath(locale)}>
              {copy[locale].title}
            </a>
          </section>
        )}
        <LocalTipsSection />
        <WeatherSection />
        <FacilitiesSection />
        <HistorySection />
        <BasicInfo />
        <HoursSection />
        <TicketsSection />
        <TransportSection />
        <Gallery />
        <Reviews />
        <MapEmbed />
        <FaqSection locale={locale} />
        <SourcesSection locale={locale} />
      </main>
      <Footer />
    </>
  );
}
