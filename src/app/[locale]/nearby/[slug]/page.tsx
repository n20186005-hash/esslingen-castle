import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { siteFacts } from '@/content/esslinger-burg';
import { copy, isTopicLocale, mapLink, municipalityOf, nearbyPath, places, ratings, reviewDate } from '@/content/nearby';
import { nearbyMetadata } from '@/lib/nearby-metadata';
import { topicLocales } from '@/lib/topic';
import type { ReactNode } from 'react';

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return topicLocales.flatMap((locale) => places.map(({ slug }) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const place = places.find((item) => item.slug === slug);
  if (!place || !isTopicLocale(locale)) notFound();
  return nearbyMetadata(locale, place[locale].name, place[locale].intro, slug);
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return <section className="space-y-3"><h2 className="font-display text-2xl font-semibold">{title}</h2>{children}</section>;
}

export default async function NearbyDetail({ params }: Props) {
  const { locale, slug } = await params;
  const index = places.findIndex((item) => item.slug === slug);
  const place = places[index];
  if (!place || !isTopicLocale(locale)) notFound();
  setRequestLocale(locale);
  const t = copy[locale];
  const p = place[locale];
  const image = `/nearby/${slug}.webp`;
  const map = mapLink(place);
  const rating = ratings[slug];
  const ratingLabel = rating && `★ ${new Intl.NumberFormat(locale).format(rating.score)} (${new Intl.NumberFormat(locale).format(rating.count)})`;
  const municipality = municipalityOf(place);
  const address = `${place.address}, ${municipality}`;
  const travel = p.travel || t.travel;
  const hours = p.hours || (place.indoor ? t.indoorHours : t.outdoorHours);
  const tickets = p.tickets || (place.indoor ? t.indoorTickets : t.outdoorTickets);
  const related = [...places.slice(index + 1), ...places.slice(0, index)]
    .filter((item) => item.group === place.group)
    .sort((a, b) => Number(municipalityOf(b) === municipality) - Number(municipalityOf(a) === municipality))
    .slice(0, 3);
  const url = siteFacts.baseUrl + nearbyPath(locale, slug);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'TouristAttraction', name: p.name, description: p.intro, url,
        image: siteFacts.baseUrl + image, hasMap: map,
        address: { '@type': 'PostalAddress', streetAddress: place.address, addressLocality: municipality, addressCountry: 'DE' } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.home, item: `${siteFacts.baseUrl}/${locale}` },
        { '@type': 'ListItem', position: 2, name: t.back, item: siteFacts.baseUrl + nearbyPath(locale) },
        { '@type': 'ListItem', position: 3, name: p.name, item: url },
      ] },
    ],
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
      <section className="relative min-h-[58vh] pt-24 flex items-end pb-16 overflow-hidden">
        <img src={image} alt={p.name} fetchPriority="high" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'var(--hero-overlay)' }} />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 w-full text-white">
          <a className="underline" href={nearbyPath(locale)}>{t.back}</a>
          <h1 className="font-display text-3xl sm:text-5xl font-bold mt-4 mb-3">{p.name}</h1>
          <p className="text-lg max-w-2xl">{p.intro}</p>
          <p className="mt-3">{ratingLabel ? <>{ratingLabel} · </> : <><a className="underline" href={map}>{t.reviewsTitle}</a> · </>}{hours} · <a className="underline" href={map}>{t.map}</a></p>
        </div>
      </section>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 space-y-9">
        <Section title={t.about}>
          {p.operator && <p><strong>{t.operator}</strong> · {p.operator}</p>}
          <p>{p.about}</p>
        </Section>
        <Section title={t.tips}><p>{p.tip}</p></Section>
        <Section title={t.info}>
          <dl className="grid sm:grid-cols-3 gap-4 rounded-2xl border p-5" style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>
            {[[t.address, address], [t.area, municipality], [t.hours, hours], [t.tickets, tickets],
              ...(p.operator ? [[t.operator, p.operator]] : [])].map(([label, value]) => (
              <div key={label}><dt className="font-semibold">{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <a className="underline" href={place.source}>{t.source}</a>
        </Section>
        <Section title={t.directions}>
          <p>{travel}</p>
          <a className="underline" href="https://www.vvs.de/fahrplanauskunft">{t.planner}</a>
        </Section>
        <Section title={t.route}><ol className="list-decimal pl-6 space-y-2">{p.route.map((step) => <li key={step}>{step}</li>)}</ol></Section>
        <Section title={t.photo}><p>{p.photo}</p><a className="text-sm underline" href={place.photoSource}>{place.photoCredit}</a></Section>
        <Section title={t.stay}><p>{p.stay || t.lodging}</p></Section>
        <Section title={t.faq}>
          {[address, hours, tickets, travel, p.photo].map((answer, i) => (
            <details key={t.questions[i]}><summary className="font-semibold cursor-pointer">{t.questions[i]}</summary><p className="mt-2">{answer}</p></details>
          ))}
        </Section>
        <Section title={t.reviewsTitle}>
          {rating && <p>{ratingLabel} · <a className="underline" href={rating.source}>Google Maps via {rating.publisher}</a> · {reviewDate[locale]}</p>}
          <a className="underline" href={map}>{t.reviews}</a>
        </Section>
        <Section title={t.mapTitle}>
          <a className="underline" href={map}>{address} · {t.map}</a>
        </Section>
        <Section title={t.related}>
          <ul className="space-y-2">{related.map((item) => <li key={item.slug}><a className="underline" href={nearbyPath(locale, item.slug)}>{item[locale].name}</a></li>)}</ul>
        </Section>
      </div>
    </main>
  );
}
