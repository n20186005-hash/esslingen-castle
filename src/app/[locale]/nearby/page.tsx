import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { copy, isTopicLocale, nearbyPath, places } from '@/content/nearby';
import { nearbyMetadata } from '@/lib/nearby-metadata';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isTopicLocale(locale)) notFound();
  return nearbyMetadata(locale, copy[locale].title, copy[locale].intro);
}

export default async function NearbyIndex({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isTopicLocale(locale)) notFound();
  setRequestLocale(locale);
  const t = copy[locale];
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-20 space-y-12">
      <div>
        <a className="underline" href={`/${locale}`}>{t.home}</a>
        <h1 className="font-display text-4xl font-bold mt-4 mb-3">{t.title}</h1>
        <p>{t.intro}</p>
      </div>
      {t.groups.map((group, index) => (
        <section key={group}>
          <h2 className="font-display text-2xl font-semibold mb-4">{group}</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {places.filter((place) => place.group === index).map((place) => (
              <li key={place.slug} className="rounded-2xl border p-5" style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>
                <a className="block hover:underline" href={nearbyPath(locale, place.slug)}>
                  <h3 className="font-display text-xl font-semibold mb-2">{place[locale].name}</h3>
                  <p className="text-sm">{place[locale].intro}</p>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
