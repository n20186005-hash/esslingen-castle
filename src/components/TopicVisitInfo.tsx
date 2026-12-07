import { copy, nearbyPath } from '@/content/nearby';
import { siteFacts } from '@/content/esslinger-burg';
import type { TopicLocale } from '@/lib/topic';

const castleOperators = { de: 'Stadt Esslingen am Neckar', en: 'City of Esslingen am Neckar', zh: '内卡河畔埃斯林根市政府' };

const texts = {
  de: { castle: 'Besuch der Esslinger Burg', city: 'Altstadtbesuch', cityAddress: 'Marktplatz, 73728 Esslingen am Neckar', cityHours: 'Öffentliche Plätze und Wege frei zugänglich. Für Innenräume gelten die jeweiligen Öffnungszeiten.', cityTickets: 'Der Rundgang im öffentlichen Raum ist kostenlos.', cityOperator: 'Stadt Esslingen am Neckar (öffentlicher Raum); die einzelnen Häuser haben eigene Betreiber.', cityJourney: 'Vom Bahnhof Esslingen (Neckar) über die Bahnhofstraße und Agnesbrücke zum Marktplatz.', castleHours: 'Außenanlagen ganzjährig zugänglich.', castleTickets: 'Außenanlagen kostenlos.', castleJourney: 'Vom Bahnhof Esslingen (Neckar) zum Marktplatz und über die Burgstaffel oder Burgsteige hinauf.', ratingDate: 'Google Maps, Oktober 2026' },
  en: { castle: 'Visiting Esslingen Castle', city: 'Visiting the old town', cityAddress: 'Marktplatz, 73728 Esslingen am Neckar', cityHours: 'Public squares and paths are freely accessible. Indoor venues set their own hours.', cityTickets: 'The walk through public spaces is free.', cityOperator: 'City of Esslingen am Neckar (public spaces); individual venues have their own operators.', cityJourney: 'From Esslingen (Neckar) station, follow Bahnhofstraße and cross Agnesbrücke to reach Marktplatz.', castleHours: 'Outdoor grounds accessible year-round.', castleTickets: 'Free access to the outdoor grounds.', castleJourney: 'From Esslingen (Neckar) station, walk to Marktplatz, then climb via Burgstaffel or Burgsteige.', ratingDate: 'Google Maps, October 2026' },
  zh: { castle: '参观埃斯林根堡', city: '老城游览信息', cityAddress: 'Marktplatz, 73728 Esslingen am Neckar', cityHours: '公共广场和步道可自由通行，室内场馆按各自时段开放。', cityTickets: '公共区域步行游览免费。', cityOperator: '公共空间由内卡河畔埃斯林根市政府管理，各场馆另有运营方。', cityJourney: '从 Esslingen (Neckar) 火车站沿 Bahnhofstraße 步行，经 Agnesbrücke 桥抵达市集广场。', castleHours: '城堡户外区域全年开放。', castleTickets: '户外区域免费。', castleJourney: '从 Esslingen (Neckar) 火车站步行到市集广场，再走 Burgstaffel 台阶或 Burgsteige 坡道上山。', ratingDate: 'Google 地图，2026 年 10 月' },
};

export default function TopicVisitInfo({ locale, castle }: { locale: TopicLocale; castle: boolean }) {
  const t = copy[locale];
  const p = texts[locale];
  const map = castle ? siteFacts.mapsShareUrl : 'https://www.google.com/maps/search/?api=1&query=Marktplatz%2C+Esslingen+am+Neckar';
  const count = new Intl.NumberFormat(locale).format(Number(siteFacts.reviewCount));
  return (
    <section className="rounded-2xl p-6 space-y-4" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
      <h2 className="font-display text-2xl font-semibold">{castle ? p.castle : p.city}</h2>
      <dl className="grid sm:grid-cols-2 gap-4">
        {[
          [t.operator, castle ? castleOperators[locale] : p.cityOperator],
          [t.address, castle ? `${siteFacts.street}, ${siteFacts.postalCode} ${siteFacts.city}` : p.cityAddress],
          [t.hours, castle ? p.castleHours : p.cityHours],
          [t.tickets, castle ? p.castleTickets : p.cityTickets],
          [t.directions, castle ? p.castleJourney : p.cityJourney],
        ].map(([label, value]) => <div key={label}><dt className="font-semibold">{label}</dt><dd>{value}</dd></div>)}
      </dl>
      {castle && <p>★ {siteFacts.ratingValue} ({count}) · <a className="underline" href={siteFacts.mapsShareUrl}>{p.ratingDate}</a></p>}
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        <a className="underline" href={map}>{t.map}</a>
        {castle && <a className="underline" href={map}>{t.reviews}</a>}
        <a className="underline" href={nearbyPath(locale)}>{t.title}</a>
      </div>
    </section>
  );
}
