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

function Section({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  return <section id={id} className="scroll-mt-24 space-y-3"><h2 className="font-display text-2xl font-semibold">{title}</h2>{children}</section>;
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
  const mapPoint = p.mapPoint || p.name;
  const management = p.management || (p.operator ? t.managedBy(p.operator) : undefined);
  const gallery = place.gallery ?? [];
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
    .slice(0, place.group === 4 ? 4 : 3);
  const nextStop = places.find((item) => item.slug === place.nextStop);
  const pairedStop = nextStop || related[0];
  const worship = /kirche|kirchengemeinde/i.test(place.de.operator);
  const visitNote = t.visitNotes[place.group === 4 ? 4 : place.group === 2 && !place.indoor ? 3 :
    worship ? 1 : place.indoor ? 2 : 0];
  const guidedVisit = slug === 'speyrer-pfleghof' || slug === 'ausgrabungsmuseum-st-dionys';
  const outdoors = !place.indoor && (place.group === 2 || place.group === 4);
  const visitMode = place.routeGuide ? t.hikeMode : guidedVisit ? t.guidedMode : place.indoor ? t.interiorMode :
    outdoors ? t.outdoorMode : t.exteriorMode;
  const suggestedMinutes: Record<string, string> = {
    'stadtmuseum-gelbes-haus': '45–75',
    'schreiber-museum': '45–75',
    'villa-merkel': '45–90',
    'tierpark-nymphaea': '60–120',
    'mercedes-benz-museum': '120–180',
  };
  const minutes = suggestedMinutes[slug] || (place.indoor || outdoors ? '20–40' : '10–20');
  const duration = place.routeGuide ? t.stageLength : slug === 'speyrer-pfleghof' ? t.cellarLength :
    slug === 'allerheiligenkapelle-stadtarchiv' ? t.archiveLength : `${minutes}${locale === 'zh' ? ' 分钟' : ' min'}`;
  const quickLinks = [
    ['visitor-information', t.info],
    ['opening-hours', t.hours],
    ['arrival', t.directions],
    ['walking-route', t.route],
    ['visitor-faq', t.faq],
  ];
  const url = siteFacts.baseUrl + nearbyPath(locale, slug);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': place.routeGuide ? 'TouristTrip' : 'TouristAttraction', name: p.name, description: p.intro, url,
        image: [siteFacts.baseUrl + image, ...gallery.map(({ file }) => `${siteFacts.baseUrl}/nearby/${file}`)],
        ...(place.routeGuide ? {
          tripOrigin: { '@type': 'Place', name: mapPoint, hasMap: map },
          itinerary: related.map((stop) => ({ '@type': 'Place', name: stop[locale].name, url: siteFacts.baseUrl + nearbyPath(locale, stop.slug) })),
        } : {
          hasMap: map,
          address: { '@type': 'PostalAddress', streetAddress: place.address, addressLocality: municipality, addressCountry: 'DE' },
        }) },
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
        <img src={image} alt={p.photoAlt || p.name} fetchPriority="high" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'var(--hero-overlay)' }} />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 w-full text-white">
          <a className="underline" href={nearbyPath(locale)}>{t.back}</a>
          <h1 className="font-display text-3xl sm:text-5xl font-bold mt-4 mb-3">{p.name}</h1>
          <p className="text-lg max-w-2xl">{p.intro}</p>
          <p className="mt-3">{ratingLabel ? <>{ratingLabel} · </> : !place.routeGuide && <><a className="underline" href={map}>{t.reviewsTitle}</a> · </>}{hours} · <a className="underline" href={map}>{t.mapAction} · {mapPoint}</a></p>
        </div>
      </section>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 space-y-9">
        <aside className="space-y-3 rounded-2xl border p-5 sm:p-7" style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }} aria-labelledby="about-nearby-place">
          <h2 id="about-nearby-place" className="font-display text-2xl font-semibold">{t.aboutPlace(p.name)}</h2>
          {management && <p><strong>{management}</strong></p>}
          <p>{p.about}</p>
          {management && <a className="underline text-sm" href={place.managementSource || place.source}>{t.managementInfo}</a>}
        </aside>
        <nav aria-label={t.sectionLinks} className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {quickLinks.map(([id, name]) => <a key={id} href={`#${id}`} className="underline underline-offset-4">{name}</a>)}
        </nav>
        <Section title={t.tips}><p>{p.tip}</p></Section>

        <Section title={t.info} id="visitor-information">
          <dl className="grid sm:grid-cols-3 gap-4 rounded-2xl border p-5" style={{ borderColor: 'var(--border-color)', background: 'var(--card-bg)' }}>
            {[[t.address, address], [t.area, municipality], [t.visitMode, visitMode], [t.visitLength, duration], [t.hours, hours], [t.tickets, tickets],
              ...(p.operator ? [[t.operator, p.operator]] : [])].map(([label, value]) => (
              <div key={label}><dt className="font-semibold">{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <a className="underline" href={place.source}>{t.source}</a>
          {place.additionalSource && <a className="block underline" href={place.additionalSource}>{place.routeGuide ? t.trailSource : t.furtherSource}</a>}
        </Section>
        <Section title={t.hours} id="opening-hours"><p>{hours}</p></Section>
        <Section title={t.tickets}><p>{tickets}</p></Section>
        <Section title={t.directions} id="arrival">
          <p>{travel}</p>
          <a className="block underline" href={map}>{t.mapAction} · {mapPoint}</a>
          <a className="underline" href="https://www.vvs.de/fahrplanauskunft">{t.planner}</a>
          {place.visitorSource && <a className="block underline" href={place.visitorSource}>{t.furtherSource}</a>}
        </Section>
        {p.highlights ? <Section title={t.features}><p>{p.highlights}</p></Section> : (
          <Section title={t.features}><p>{p.extraQuestion?.[1] || p.about}</p></Section>
        )}
        <Section title={t.route} id="walking-route">
          <ol className="list-decimal pl-6 space-y-2">
            {p.route.map((step) => <li key={step}>{step}</li>)}
            {nextStop && <li><a className="underline" href={nearbyPath(locale, nextStop.slug)}>{nextStop[locale].name}</a></li>}
          </ol>
        </Section>
        <Section title={t.visitorNotes}><p>{visitNote}</p></Section>
        <Section title={t.photo}>
          <p>{p.photo}</p>
          <a className="text-sm underline" href={place.photoSource}>{place.photoCredit}</a>
          {gallery.map(({ file, source, caption }) => (
            <figure key={file} className="space-y-2">
              <img src={`/nearby/${file}`} alt={caption[locale]} loading="lazy" className="max-h-[32rem] w-auto max-w-full rounded-xl" />
              <figcaption className="text-sm">{caption[locale]} · <a className="underline" href={source}>Wikimedia Commons</a></figcaption>
            </figure>
          ))}
        </Section>
        <Section title={t.stay}><p>{p.stay || t.lodging}</p></Section>
        <Section title={t.faq} id="visitor-faq">
          {[address, hours, tickets, travel, p.photo].map((answer, i) => (
            <details key={t.questions[i]}><summary className="font-semibold cursor-pointer">{t.questions[i]}</summary><p className="mt-2">{answer}</p></details>
          ))}
          {p.extraQuestion && (
            <>
              <details><summary className="font-semibold cursor-pointer">{p.extraQuestion[0]}</summary><p className="mt-2">{p.extraQuestion[1]}</p></details>
              {p.route.length > 2 && <details><summary className="font-semibold cursor-pointer">{t.nextQuestion}</summary><p className="mt-2">{p.route[p.route.length - 1]}</p></details>}
            </>
          )}
          {p.faq?.map(({ question, answer }) => (
            <details key={question}><summary className="font-semibold cursor-pointer">{question}</summary><p className="mt-2">{answer}</p></details>
          ))}
          {pairedStop && !place.routeGuide && (
            <details><summary className="font-semibold cursor-pointer">{t.pairQuestion}</summary>
              <p className="mt-2"><a className="underline" href={nearbyPath(locale, pairedStop.slug)}>{pairedStop[locale].name}</a> · {pairedStop[locale].intro}</p>
            </details>
          )}
        </Section>
        {!place.routeGuide && <Section title={t.reviewsTitle}>
          {rating && <p>{ratingLabel} · <a className="underline" href={rating.source}>{locale === 'zh' ? 'Google Maps 数据来源' : locale === 'de' ? 'Google-Maps-Daten über' : 'Google Maps via'} {rating.publisher}</a> · {reviewDate[locale]}</p>}
          <a className="underline" href={map}>{t.reviews}</a>
        </Section>}
        <Section title={t.mapTitle}>
          <a className="underline" href={map}>{address} · {t.mapAction} {mapPoint}</a>
        </Section>
        <Section title={t.related}>
          <ul className="space-y-2">{related.map((item) => <li key={item.slug}><a className="underline" href={nearbyPath(locale, item.slug)}>{item[locale].name}</a></li>)}</ul>
        </Section>
      </div>
    </main>
  );
}
