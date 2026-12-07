import data from './nearby-places.json';
import expansion from './nearby-expansion.json';
import schurwald from './nearby-schurwald.json';
import { topicLocales, type TopicLocale } from '@/lib/topic';

type NearbyCopy = {
  name: string;
  intro: string;
  about: string;
  tip: string;
  photo: string;
  route: string[];
  operator: string;
  hours: string;
  tickets: string;
  travel?: string;
  stay?: string;
  management?: string;
  highlights?: string;
  extraQuestion?: string[];
  mapPoint?: string;
  photoAlt?: string;
  faq?: { question: string; answer: string }[];
};

export type NearbyPlace = Record<TopicLocale, NearbyCopy> & {
    slug: string;
    group: number;
    address: string;
    indoor: boolean;
    source: string;
    photoSource: string;
    photoCredit: string;
    municipality?: string;
    managementSource?: string;
    additionalSource?: string;
    mapName?: string;
    routeGuide?: boolean;
    nextStop?: string;
    visitorSource?: string;
    gallery?: { file: string; source: string; caption: Record<TopicLocale, string> }[];
  };

export const places: NearbyPlace[] = [...data, ...expansion, ...schurwald];

export const schurwaldRoute = schurwald.find((place) => place.routeGuide)!;

export const nearbyHighlights = [
  'postmichelbrunnen', 'schwoerhaus', 'schaeferwehr',
  'neckarfreibad', 'hundertwasserhaus-plochingen', 'grabkapelle-wuerttemberg',
  'bebenhaeuser-pfleghof', 'kielmeyerhaus',
  'allerheiligenkapelle-stadtarchiv', 'denkendorfer-pfleghof',
  'blaubeurer-pfleghof', 'ehemalige-synagoge-heppaecher',
].flatMap((slug) => places.filter((place) => place.slug === slug));

export const municipalityOf = (place: NearbyPlace) => place.municipality ?? 'Esslingen am Neckar';

export function isTopicLocale(locale: string): locale is TopicLocale {
  return topicLocales.some((language) => language === locale);
}

export const nearbyPath = (locale: string, slug?: string) =>
  `/${locale}/nearby${slug ? `/${slug}` : ''}`;

export const mapLink = (place: NearbyPlace) =>
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(`${place.mapName || place.de.name}, ${place.address}, ${municipalityOf(place)}`);

export const copy = {
  de: {
    visitMode: "Besuchsform", visitLength: "Empfohlene Zeit vor Ort", sectionLinks: "Schnellzugriff", exteriorMode: "Außenbesichtigung", outdoorMode: "Spaziergang im Freien", interiorMode: "Innenbesuch zu Öffnungszeiten", guidedMode: "Führung nach Termin", hikeMode: "Streckenwanderung", stageLength: "Je nach gewählter Etappe", cellarLength: "Für eine Führung rund 90 Min.", archiveLength: "Außen 10–20 min. Archiv nach Termin",
    features: "Geschichte, Architektur und was sich vor Ort entdecken lässt", visitorNotes: "Hinweise vor dem Besuch", pairQuestion: "Welches Ziel liegt auf derselben Runde?", furtherSource: "Weitere Besuchsinformationen",
    visitNotes: ["Bleib auf dem öffentlichen Gehweg und halte Türen und Einfahrten frei.", "Gehe bei laufendem Gottesdienst leise vor oder warte mit der Besichtigung bis danach.", "Prüfe die Einlasszeit und plane bei Führungen einen kurzen Vorlauf ein.", "Halte dich an die ausgeschilderten Wege. An Ufern und Wehren bleib hinter den Absperrungen.", "Plane die Rückfahrt vor dem Start und halte dich an die Wegmarkierungen."],
    nearbyHeading: 'Ausflugsziele in der Nähe', aboutPlace: (name: string) => `Über ${name}`,
    managedBy: (operator: string) => `Zuständig für diesen Besuchsort: ${operator}.`,
    highlights: 'Geschichte, Architektur und Details', mapAction: 'Auf Google Maps öffnen',
    managementInfo: 'Quelle und Ansprechpartner', nextQuestion: 'Wie geht der Spaziergang nach dem Besuch weiter?',
    title: 'Sehenswürdigkeiten rund um die Esslinger Burg', intro: 'Altstadt, Klosterhöfe und Neckar: Wähle ein Ziel für deinen Rundgang durch Esslingen.',
    groups: ['Altstadt und Stadttore', 'Museen und historische Höfe', 'Parks und Neckar', 'Ausflüge nach Plochingen und Stuttgart', 'Esslinger Höhenweg und Schurwald'],
    home: 'Esslinger Burg', back: 'Alle Sehenswürdigkeiten in der Nähe', map: 'Karte öffnen', tips: 'Besuchstipps', about: 'Geschichte und Besonderheiten', info: 'Auf einen Blick', address: 'Adresse', hours: 'Öffnungszeiten', tickets: 'Eintritt', operator: 'Betreiber', directions: 'Anreise', route: 'Rundgang', photo: 'Fotostandpunkt', stay: 'Übernachten', reviews: 'Besucherbewertungen auf Google Maps ansehen', source: 'Informationen zur Sehenswürdigkeit', faq: 'Häufige Fragen', related: 'In der Nähe weitergehen',
    trailSource: 'Wanderweg im Schurwald', area: 'Ort', reviewsTitle: 'Besucherbewertungen', mapTitle: 'Adresse und Karte', planner: 'VVS-Fahrplanauskunft',
    travel: 'Mit der S-Bahn oder Regionalbahn bis Esslingen (Neckar). Vom Bahnhof führt der Fußweg zum angegebenen Ziel. Für Busverbindungen die Zieladresse in der VVS-Fahrplanauskunft eingeben.',
    lodging: 'Eine Unterkunft in der Altstadt eignet sich für einen Rundgang zu Fuß. Rund um den Bahnhof liegen Bahn und Bus für weitere Ausflüge nah.',
    outdoorHours: 'Von öffentlichen Wegen aus bei Tageslicht besichtigen.', outdoorTickets: 'Die Besichtigung vom öffentlichen Weg ist kostenlos.',
    indoorHours: 'Aktuelle Besuchszeiten beim Anbieter prüfen.', indoorTickets: 'Aktuelle Preise und Buchung beim Anbieter prüfen.',
    questions: ['Wo liegt das Ziel?', 'Kann ich spontan vorbeikommen?', 'Was kostet der Besuch?', 'Wie komme ich ohne Auto hin?', 'Wo lohnt sich ein Foto?'],
  },
  en: {
    visitMode: "How to visit", visitLength: "Suggested time on site", sectionLinks: "On this page", exteriorMode: "Exterior from public space", outdoorMode: "Outdoor walk", interiorMode: "Interior visit during opening hours", guidedMode: "Timed guided visit", hikeMode: "Section hike", stageLength: "Depends on the stages you choose", cellarLength: "About 90 min for the tour", archiveLength: "10–20 min outside. Archive use by appointment",
    features: "Highlights and what to look for", visitorNotes: "Before you go", pairQuestion: "What can I pair with this visit?", furtherSource: "More visitor information",
    visitNotes: ["Stay on the public pavement and keep entrances and driveways clear.", "If a service is underway, keep quiet or wait until it finishes to look around.", "Check the admission time and allow a short buffer before a guided visit.", "Use marked public paths and stay behind barriers along banks and weirs.", "Plan the return before setting out and follow the waymarks."],
    nearbyHeading: 'Explore nearby', aboutPlace: (name: string) => `About ${name}`,
    managedBy: (operator: string) => `This site is looked after by ${operator}.`,
    highlights: 'History, architecture and details to look for', mapAction: 'Open in Google Maps',
    managementInfo: 'Source and contact information', nextQuestion: 'Where can I continue walking after this stop?',
    title: 'Places to visit near Esslingen Castle', intro: 'Explore Esslingen one stop at a time, from the old town and former monastic estates to the Neckar riverbank.',
    groups: ['Old town and town gates', 'Museums and historic estates', 'Parks and the Neckar', 'Trips to Plochingen and Stuttgart', 'Esslingen Höhenweg and Schurwald'],
    home: 'Esslingen Castle', back: 'All nearby sights', map: 'Open map', tips: 'Visiting tips', about: 'History and highlights', info: 'At a glance', address: 'Address', hours: 'Opening times', tickets: 'Admission', operator: 'Operator', directions: 'Getting there', route: 'Walking route', photo: 'Photo spot', stay: 'Where to stay', reviews: 'Read visitor reviews on Google Maps', source: 'Visitor information for this sight', faq: 'Frequently asked questions', related: 'Continue exploring nearby',
    trailSource: 'Schurwald trail information', area: 'Town or city', reviewsTitle: 'Visitor reviews', mapTitle: 'Address and map', planner: 'VVS journey planner',
    travel: 'Take the S-Bahn or regional train to Esslingen (Neckar), then walk to the listed address. For a bus connection, enter the destination address in the VVS journey planner.',
    lodging: 'Stay in the old town for a walking itinerary. A room near the station puts onward trains and buses within easy reach.',
    outdoorHours: 'View from public paths during daylight.', outdoorTickets: 'Free to see from the public path.',
    indoorHours: 'See the operator’s current visiting times.', indoorTickets: 'See the operator’s current prices and booking information.',
    questions: ['Where is the sight?', 'Can I visit without planning ahead?', 'How much does it cost?', 'Can I get there without a car?', 'Where should I take a photo?'],
  },
  zh: {
    visitMode: "参观方式", visitLength: "建议停留", sectionLinks: "本页速查", exteriorMode: "从公共区域参观外观", outdoorMode: "户外步行游览", interiorMode: "开放时段入内参观", guidedMode: "按导览场次入内", hikeMode: "分段徒步", stageLength: "按所选路段安排", cellarLength: "导览约 90 分钟", archiveLength: "外观 10–20 分钟，查档按预约安排",
    features: "发现魅力与现场看点", visitorNotes: "游览须知", pairQuestion: "可以和哪一处景点一起游览？", furtherSource: "更多参观资讯",
    visitNotes: ["沿公共人行道参观，给门口、车道和住户出入口留出空间。", "遇到礼拜时保持安静，可等仪式结束后再进堂参观。", "先查当天入场时段，参加定时导览时提前到集合点。", "沿标示的公共步道走，在河岸和水堰按护栏及现场标识通行。", "出发前查返程，行走时按步道标记和现场公告选择路线。"],
    nearbyHeading: '周边游览', aboutPlace: (name: string) => `关于${name}`,
    managedBy: (operator: string) => `这里由${operator}负责管理或运营。`,
    highlights: '历史、建筑与观察重点', mapAction: '在 Google 地图打开',
    managementInfo: '管理与参观资讯', nextQuestion: '看完后，步行可以怎么接着走？',
    title: '埃斯林根堡周边景点', intro: '从老城街巷、修道院旧院走到内卡河畔，挑选想停留的地点，安排自己的埃斯林根路线。',
    groups: ['老城与城门', '博物馆与历史院落', '公园与内卡河', '普洛兴根与斯图加特短途游', '埃斯林根高地步道与舒尔瓦尔德'],
    home: '埃斯林根堡', back: '查看全部周边景点', map: '打开地图', tips: '游览建议', about: '历史与看点', info: '基础信息', address: '地址', hours: '开放时间', tickets: '门票', operator: '管理主体', directions: '交通方式', route: '游览路线', photo: '拍照机位', stay: '住宿建议', reviews: '在 Google 地图查看游客评分和评价', source: '景点参观资讯', faq: '常见问题', related: '继续游览附近景点',
    trailSource: '舒尔瓦尔德步道资料', area: '所在城市', reviewsTitle: '游客评分与评价', mapTitle: '地址与地图', planner: 'VVS 公共交通查询',
    travel: '搭乘市郊列车或区域列车至 Esslingen (Neckar) 站，再步行前往所列地址。需要换乘巴士时，可在 VVS 行程查询中输入景点地址。',
    lodging: '住在老城，方便步行串联景点。还要搭火车或巴士前往邻近城镇时，火车站一带更方便。',
    outdoorHours: '建议白天从公共通道参观。', outdoorTickets: '从公共通道参观免费。',
    indoorHours: '开放时段见运营方当期访客公告。', indoorTickets: '票价与预约方式见运营方当期访客公告。',
    questions: ['景点在哪里？', '可以临时到访吗？', '参观需要门票吗？', '不开车怎么到？', '站在哪里拍照合适？'],
  },
};

export const ratings: Record<string, { score: number; count: number; source: string; publisher: string }> = {
  'altes-rathaus': {
    score: 4.7, count: 647, source: 'https://wanderlog.com/list/geoCategory/1588093/attractions', publisher: 'Wanderlog',
  },
  'stadtkirche-st-dionys': {
    score: 4.7, count: 391, source: 'https://wanderlog.com/place/details/296615/stadtkirche-st-dionys', publisher: 'Wanderlog',
  },
  'klein-venedig': {
    score: 4.5, count: 638, source: 'https://wanderlog.com/list/geoCategory/1588093/attractions', publisher: 'Wanderlog',
  },
};

export const reviewDate = { de: '7. Dezember 2026', en: '7 December 2026', zh: '2026 年 12 月 7 日' };
