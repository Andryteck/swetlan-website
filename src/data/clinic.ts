export interface ProcedureItem {
  id: string;
  name: string;
  duration?: string;
  price: number | null;
  priceLabel: string;
  note?: string;
  badge?: string;
  group?: string;
}

export interface ServiceCategory {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  startingPrice: string;
  image: string;
  highlights: string[];
  procedures: ProcedureItem[];
}

export interface AdvantageItem {
  number: string;
  title: string;
  description: string;
  image: string;
}

export interface EquipmentItem {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  serviceSlug: string;
}

export interface SpecialistItem {
  id: string;
  name: string;
  nameDative: string;
  role: string;
  experienceNote: string;
  reviewsCount: number;
  rating: number;
  specialties: string[];
  image: string;
  bookingLabel: string;
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  category: string;
  sessions: string;
  summary: string;
  beforeImage: string;
  afterImage: string;
  serviceSlug: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  source: "Google" | "YClients";
  rating: number;
  text: string;
  tag: string;
}

export interface PromoItem {
  id: string;
  badge: string;
  dateLabel: string;
  title: string;
  description: string;
  priceNote: string;
  image: string;
  serviceSlug: string;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaAction: "booking" | "link";
  href: string;
  image: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  image: string;
}

export const CLINIC_INFO = {
  name: "Swetlan Aesthetics",
  fullName: "Swetlan Aesthetics Ocean",
  subBrand: "by Dr. Swetlan aesthetic centre",
  tagline: "Центр эстетической косметологии, коррекции фигуры и массажа",
  city: "Минск",
  address: "г. Минск, пр-т Дзержинского, 3Б",
  addressDetails: "ТЦ «Ocean», 3 этаж, ст. м. Грушевка",
  coordinates: { lat: 53.8914935, lng: 27.527533 },
  plusCode: "VGRH+H2 Минск",
  phone: "+375 (33) 333-56-78",
  phoneHref: "tel:+375333335678",
  hoursWeekdays: "Пн–Пт: 09:00–21:00",
  hoursWeekends: "Сб–Вс: 10:00–20:00",
  hoursShort: "09:00–21:00 / вых. 10:00–20:00",
  onlineBookingNote: "Онлайн-запись круглосуточно",
  yclientsUrl: "https://n893297.yclients.com/",
  instagramUrl: "https://www.instagram.com/swetlan_aesthetics/",
  instagramHandle: "@swetlan_aesthetics",
  instagramStats: "7 756 подписчиков • 802 публикации",
  threadsUrl: "https://www.threads.com/@swetlan_aesthetics",
  googleRating: 5.0,
  googleReviewsCount: 55,
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=53.8914935,27.527533",
  features: [
    "Предварительная запись",
    "Оплата картой и NFC",
    "Платная парковка у БЦ",
    "Сертифицированные препараты",
    "Онлайн-запись 24/7",
    "Подарочные сертификаты",
  ],
  marqueeItems: [
    "10-этапная чистка лица −50% — 100 BYN",
    "Чистка лица + карбокситерапия −50%",
    "Абонементы на массаж Sfera Tube: −10% (5 сеансов) до −20% (10 сеансов)",
    "Онлайн-запись в центр 24/7",
    "Рейтинг 5.0 в Google (55 отзывов)",
  ],
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "hero-cosmetology",
    eyebrow: "Косметология лица • Минск, Грушевка",
    title: "Эстетика чистой, сияющей кожи без лишнего",
    subtitle:
      "10-этапная чистка лица со скидкой 50%, клинические пилинги BioRePeelCl3, PRX-T33, PEACH PEEL и pHformula в светлой атмосфере заботы.",
    ctaLabel: "Записаться на приём",
    ctaAction: "booking",
    href: "/services/cosmetology",
    secondaryLabel: "Смотреть прайс",
    secondaryHref: "/prices",
    image: "/images/hero-facial.jpg",
  },
  {
    id: "hero-sfera",
    eyebrow: "Аппаратная коррекция фигуры",
    title: "Sfera Tube — моделирование силуэта и тонус кожи",
    subtitle:
      "На аппарате Sfera Tube мы проводим аппаратный массаж (абонементы со скидкой от 10% за 5 сеансов до 20% за 10 сеансов) и прицельную липокоррекцию проблемных зон.",
    ctaLabel: "Выбрать процедуру",
    ctaAction: "link",
    href: "/services/sfera-tube",
    secondaryLabel: "Записаться онлайн",
    secondaryHref: "/contacts",
    image: "/images/hero-body.jpg",
  },
  {
    id: "hero-interior",
    eyebrow: "Swetlan Aesthetics Ocean • пр-т Дзержинского, 3Б",
    title: "Сервис премиум-класса в сердце Грушевки",
    subtitle:
      "Мы выросли из одного кабинета в современный центр эстетики и коррекции фигуры с командой лучших специалистов и рейтингом 5.0 в Google.",
    ctaLabel: "О центре и специалистах",
    ctaAction: "link",
    href: "/about",
    secondaryLabel: "Все направления",
    secondaryHref: "/services",
    image: "/images/hero-interior.jpg",
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    slug: "sfera-tube",
    title: "Коррекция фигуры (Sfera Tube)",
    shortTitle: "Коррекция фигуры",
    subtitle: "Аппаратный массаж и липокоррекция",
    description:
      "На оригинальном аппарате Sfera Tube мы выполняем два направления: аппаратный массаж тела (для лимфодренажа, снятия отёчности и упругости кожи) и прицельную липокоррекцию проблемных зон. На аппаратный массаж действуют абонементы с градацией скидки от 10% (за 5 сеансов) до 20% (за 10 сеансов), а курс липокоррекции обычно составляет 2–3 сеанса с интервалом 3 недели.",
    startingPrice: "от 100 BYN",
    image: "/images/hero-body.jpg",
    highlights: [
      "Аппаратный массаж Sfera Tube: абонементы со скидкой от 10% (5 сеансов) до 20% (10 сеансов)",
      "Липокоррекция на Sfera Tube: курс 2–3 сеанса с интервалом 3 недели",
      "Лицензионное оборудование и индивидуальный контроль специалиста",
    ],
    procedures: [
      {
        id: "st-massage-45",
        name: "Массаж Sfera Tube (45 мин)",
        duration: "55 мин слот",
        price: 100,
        priceLabel: "100 – 110 BYN",
        group: "Аппаратный массаж",
        badge: "Хит",
      },
      {
        id: "st-massage-60",
        name: "Массаж Sfera Tube (60 мин)",
        duration: "1 ч 15 мин слот",
        price: 120,
        priceLabel: "120 – 130 BYN",
        group: "Аппаратный массаж",
      },
      {
        id: "st-lipo-flanks",
        name: "Липокоррекция зоны боков (1 бок)",
        duration: "1 ч 15 мин",
        price: 320,
        priceLabel: "320 BYN",
        group: "Липокоррекция Sfera Tube",
      },
      {
        id: "st-lipo-knees",
        name: "Липокоррекция коленей (1 колено)",
        duration: "1 ч 15 мин",
        price: 340,
        priceLabel: "340 BYN",
        group: "Липокоррекция Sfera Tube",
      },
      {
        id: "st-lipo-withers",
        name: "Липокоррекция холки",
        duration: "1 ч 15 мин",
        price: 340,
        priceLabel: "340 BYN",
        group: "Липокоррекция Sfera Tube",
      },
      {
        id: "st-lipo-galife",
        name: "Липокоррекция наружной поверхности бедра «Галифе» (1 бедро)",
        duration: "1 ч 15 мин",
        price: 370,
        priceLabel: "370 – 390 BYN",
        group: "Липокоррекция Sfera Tube",
      },
      {
        id: "st-lipo-calf",
        name: "Липокоррекция голени (1 голень)",
        duration: "1 ч 15 мин",
        price: 390,
        priceLabel: "390 BYN",
        group: "Липокоррекция Sfera Tube",
      },
      {
        id: "st-lipo-back-thigh",
        name: "Липокоррекция задней поверхности бедра (1 бедро)",
        duration: "1 ч 15 мин",
        price: 390,
        priceLabel: "390 BYN",
        group: "Липокоррекция Sfera Tube",
      },
      {
        id: "st-lipo-front-thigh",
        name: "Липокоррекция передней поверхности бедра (1 бедро)",
        duration: "1 ч 15 мин",
        price: 390,
        priceLabel: "390 BYN",
        group: "Липокоррекция Sfera Tube",
      },
      {
        id: "st-lipo-abdomen",
        name: "Липокоррекция живота",
        duration: "сеанс 2 ч",
        price: 590,
        priceLabel: "590 BYN",
        group: "Липокоррекция Sfera Tube",
      },
      {
        id: "st-lipo-glutes",
        name: "Липокоррекция ягодиц",
        duration: "1 ч 15 мин",
        price: 660,
        priceLabel: "660 BYN",
        group: "Липокоррекция Sfera Tube",
      },
      {
        id: "st-lipo-inner-thigh",
        name: "Липокоррекция внутренней поверхности бедра (2 бедра)",
        duration: "2 ч 20 мин",
        price: 690,
        priceLabel: "690 BYN",
        group: "Липокоррекция Sfera Tube",
      },
      {
        id: "st-lipo-hips",
        name: "Липокоррекция бёдер (2 бедра)",
        duration: "1 ч",
        price: 690,
        priceLabel: "690 BYN",
        group: "Липокоррекция Sfera Tube",
      },
    ],
  },
  {
    slug: "cosmetology",
    title: "Косметология лица",
    shortTitle: "Косметология",
    subtitle: "Чистки, уходы, карбокситерапия и пилинги",
    description:
      "Индивидуальный подбор протоколов для молодой и зрелой кожи: от бережной ультразвуковой и 10-этапной чистки лица до сертифицированных пилингов BioRePeelCl3, PEACH PEEL, PRX-T33, pHformula и Yellow Peel.",
    startingPrice: "от 35 BYN",
    image: "/images/service-cosmetology.jpg",
    highlights: [
      "Консультация бесплатна при проведении процедуры или покупке косметики",
      "Бренды: BioRePeelCl3, PEACH PEEL, PRX-T33, pHformula, Smichae Peel",
      "Подбор домашнего ухода специалистом центра",
    ],
    procedures: [
      {
        id: "cos-consult",
        name: "Консультация косметолога",
        duration: "40 мин",
        price: 50,
        priceLabel: "50 BYN",
        note: "Бесплатно при проведении процедуры или покупке косметики",
        group: "Консультация и базовый уход",
      },
      {
        id: "cos-10step",
        name: "10-этапная чистка лица",
        duration: "1 ч 20 мин",
        price: 100,
        priceLabel: "100 BYN",
        badge: "−50%",
        group: "Чистки лица",
      },
      {
        id: "cos-uz",
        name: "Ультразвуковая чистка лица",
        duration: "1 ч 30 мин",
        price: 75,
        priceLabel: "75 BYN",
        group: "Чистки лица",
      },
      {
        id: "cos-mech",
        name: "Механическая чистка лица",
        duration: "1 ч 30 мин",
        price: 85,
        priceLabel: "85 BYN",
        group: "Чистки лица",
      },
      {
        id: "cos-combo",
        name: "Комбинированная чистка лица",
        duration: "1 ч 30 мин",
        price: 95,
        priceLabel: "95 BYN",
        group: "Чистки лица",
      },
      {
        id: "cos-face-massage",
        name: "Классический массаж лица",
        duration: "55 мин",
        price: 80,
        priceLabel: "80 BYN",
        group: "Уходы и маски",
      },
      {
        id: "cos-alginate",
        name: "Альгинатная маска",
        duration: "40 мин",
        price: 35,
        priceLabel: "35 BYN",
        group: "Уходы и маски",
      },
      {
        id: "cos-carboxy",
        name: "Карбокситерапия",
        duration: "30 мин",
        price: 100,
        priceLabel: "100 BYN",
        group: "Уходы и маски",
      },
      {
        id: "cos-azelaic",
        name: "Азелаиновый пилинг",
        duration: "30 мин",
        price: 90,
        priceLabel: "90 BYN",
        group: "Пилинги и обновление кожи",
      },
      {
        id: "cos-ph-express",
        name: "Экспресс-процедура для обновления кожи (pHformula)",
        duration: "35 мин",
        price: 90,
        priceLabel: "90 BYN",
        group: "Пилинги и обновление кожи",
      },
      {
        id: "cos-smichae",
        name: "Smichae Peel",
        duration: "30 мин",
        price: 105,
        priceLabel: "105 BYN",
        group: "Пилинги и обновление кожи",
      },
      {
        id: "cos-antiacne",
        name: "Пилинг Anti-Acne",
        duration: "30 мин",
        price: 105,
        priceLabel: "105 BYN",
        group: "Пилинги и обновление кожи",
      },
      {
        id: "cos-peptide",
        name: "Пилинг Peptide (гиперчувствительная кожа / купероз)",
        duration: "30 мин",
        price: 105,
        priceLabel: "105 BYN",
        group: "Пилинги и обновление кожи",
      },
      {
        id: "cos-ferulic",
        name: "Феруловый пилинг",
        duration: "30 мин",
        price: 105,
        priceLabel: "105 BYN",
        group: "Пилинги и обновление кожи",
      },
      {
        id: "cos-ph-acne",
        name: "Программа обновления проблемной кожи / акне (pHformula)",
        duration: "40 мин",
        price: 125,
        priceLabel: "125 BYN",
        group: "Пилинги и обновление кожи",
      },
      {
        id: "cos-biorepeel-face",
        name: "Пилинг BioRePeelCl3 (лицо)",
        duration: "30 мин",
        price: 130,
        priceLabel: "130 BYN",
        group: "Пилинги и обновление кожи",
      },
      {
        id: "cos-biorepeel-neck",
        name: "Пилинг BioRePeelCl3 (лицо + шея)",
        duration: "40 мин",
        price: 150,
        priceLabel: "150 BYN",
        group: "Пилинги и обновление кожи",
      },
      {
        id: "cos-peach",
        name: "Пилинг PEACH PEEL",
        duration: "30 мин",
        price: 160,
        priceLabel: "160 BYN",
        group: "Пилинги и обновление кожи",
      },
      {
        id: "cos-prx",
        name: "Пилинг PRX-T33",
        duration: "30 мин",
        price: 175,
        priceLabel: "175 BYN",
        badge: "Топ",
        group: "Пилинги и обновление кожи",
      },
      {
        id: "cos-yellow",
        name: "Yellow Peel с ретинолом",
        duration: "1 ч",
        price: 185,
        priceLabel: "185 BYN",
        group: "Пилинги и обновление кожи",
      },
    ],
  },
  {
    slug: "laser",
    title: "Лазерная эпиляция и омоложение",
    shortTitle: "Лазерные услуги",
    subtitle: "Омоложение кожи и бережная эпиляция",
    description:
      "Комфортные лазерные процедуры на лицензионном оборудовании: выравнивание тона, стимуляция коллагена, лазерное омоложение лица и бережная эпиляция зон.",
    startingPrice: "от 75 BYN",
    image: "/images/service-equipment.jpg",
    highlights: [
      "Индивидуальная настройка параметров под фототип",
      "Ведущие специалисты по эпиляции — Александра и Ксения",
      "Уточняйте актуальные комплексы эпиляции у администратора",
    ],
    procedures: [
      {
        id: "las-rejuv-face",
        name: "Лазерное омоложение зоны лица",
        duration: "30 мин",
        price: 75,
        priceLabel: "75 – 90 BYN",
        group: "Лазерное омоложение",
      },
      {
        id: "las-rejuv-combo",
        name: "Лазерное омоложение (лицо + другая зона)",
        duration: "25 мин",
        price: 105,
        priceLabel: "105 – 120 BYN",
        group: "Лазерное омоложение",
      },
      {
        id: "las-epil-consult",
        name: "Лазерная эпиляция зон (индивидуальный расчёт / Ultimate)",
        duration: "по зоне",
        price: null,
        priceLabel: "По запросу",
        note: "Актуальный прайс по зонам и абонементам уточняйте при записи или в YClients",
        group: "Лазерная эпиляция",
      },
    ],
  },
  {
    slug: "massage",
    title: "Ручной массаж",
    shortTitle: "Массаж",
    subtitle: "Классический, лимфодренажный, антицеллюлитный",
    description:
      "Авторские техники ручного массажа для снятия мышечных зажимов, улучшения лимфотока, восстановления ресурса и коррекции контуров тела.",
    startingPrice: "от 60 BYN",
    image: "/images/service-massage.jpg",
    highlights: [
      "Сертифицированные мастера с высоким рейтингом отзывов",
      "Сеансы от 35 до 90 минут под вашу задачу",
      "Чистые кабинеты, одноразовые расходники и тёплая атмосфера",
    ],
    procedures: [
      {
        id: "mas-collar",
        name: "Массаж шейно-воротниковой зоны",
        duration: "35 мин",
        price: 60,
        priceLabel: "60 BYN",
      },
      {
        id: "mas-back",
        name: "Шейно-воротниковая зона + спина",
        duration: "55 мин",
        price: 75,
        priceLabel: "75 BYN",
      },
      {
        id: "mas-classic-60",
        name: "Классический массаж (60 мин)",
        duration: "1 ч 10 мин слот",
        price: 100,
        priceLabel: "100 BYN",
        badge: "Популярно",
      },
      {
        id: "mas-classic-90",
        name: "Классический массаж (90 мин)",
        duration: "1 ч 40 мин слот",
        price: 130,
        priceLabel: "130 BYN",
      },
      {
        id: "mas-anticell",
        name: "Антицеллюлитный массаж (45 мин)",
        duration: "1 ч 5 мин слот",
        price: 105,
        priceLabel: "105 BYN",
      },
      {
        id: "mas-lymph-60",
        name: "Лимфодренажный массаж (60 мин)",
        duration: "1 ч 10 мин слот",
        price: 110,
        priceLabel: "110 BYN",
      },
      {
        id: "mas-lymph-90",
        name: "Лимфодренажный массаж (90 мин)",
        duration: "1 ч 40 мин слот",
        price: 140,
        priceLabel: "140 BYN",
      },
    ],
  },
  {
    slug: "spa",
    title: "SPA-программы и обёртывания",
    shortTitle: "SPA-программы",
    subtitle: "Ритуалы восстановления, дренажа и упругости",
    description:
      "Комплексные уходовые ритуалы для тела с фито-солями Мёртвого моря, моделирующими и дренажными составами, а также расслабляющим аромамассажем.",
    startingPrice: "от 25 BYN",
    image: "/images/hero-facial.jpg",
    highlights: [
      "4-этапная тройная методика коррекции целлюлита",
      "Натуральные соли Мёртвого моря и аромамасла",
      "Идеальный формат подарочного сертификата",
    ],
    procedures: [
      {
        id: "spa-paraffin",
        name: "Парафинотерапия (уход за кожей рук)",
        duration: "25 мин",
        price: 25,
        priceLabel: "25 BYN",
      },
      {
        id: "spa-drainage",
        name: "Дренажное обёртывание",
        duration: "1 ч",
        price: 90,
        priceLabel: "90 BYN",
      },
      {
        id: "spa-modeling",
        name: "Моделирующее обёртывание",
        duration: "1 ч 10 мин",
        price: 90,
        priceLabel: "90 BYN",
      },
      {
        id: "spa-deadsea",
        name: "Фито-солевое обёртывание с солью Мёртвого моря",
        duration: "1 ч 20 мин",
        price: 99,
        priceLabel: "99 BYN",
      },
      {
        id: "spa-indian",
        name: "Индийское обёртывание",
        duration: "1 ч 20 мин",
        price: 99,
        priceLabel: "99 BYN",
      },
      {
        id: "spa-triple",
        name: "Тройная методика коррекции целлюлита (4 этапа)",
        duration: "1 ч 20 мин",
        price: 120,
        priceLabel: "120 BYN",
        badge: "Комплекс",
      },
      {
        id: "spa-india-massage",
        name: "СПА-аромамассаж India",
        duration: "1 ч 30 мин",
        price: 155,
        priceLabel: "155 BYN",
      },
    ],
  },
  {
    slug: "solarium",
    title: "Солярий MegaSun",
    shortTitle: "Солярий MegaSun",
    subtitle: "Бережный загар с коллагеновыми лампами",
    description:
      "Современный солярий MegaSun с коллагеновыми лампами для ровного загара и одновременного ухода за кожей. Администратор подбирает оптимальное время, а в кабинете вас ждут все необходимые расходники.",
    startingPrice: "2,70 BYN / мин",
    image: "/images/hero-interior.jpg",
    highlights: [
      "Коллагеновые лампы MegaSun (161 отзыв на YClients)",
      "Шапочка, очки, одноразовое бельё, стикини и салфетки включены",
      "Дезодоранты, бронзаторы и активаторы загара в наличии",
    ],
    procedures: [
      {
        id: "sol-1min",
        name: "Сеанс в солярии MegaSun (1 минута)",
        duration: "слот 20 мин",
        price: 2.7,
        priceLabel: "2,70 BYN / мин",
        note: "Точную длительность сеанса подбирает администратор под ваш фототип",
      },
    ],
  },
  {
    slug: "taping",
    title: "Кинезио-тейпирование",
    shortTitle: "Тейпирование",
    subtitle: "Поддержка мышц, суставов и осанки",
    description:
      "Профессиональное тейпирование для снятия нагрузки, уменьшения дискомфорта, профилактики травм и мягкой коррекции осанки.",
    startingPrice: "от 25 BYN",
    image: "/images/service-massage.jpg",
    highlights: [
      "Длительность процедуры — 30 минут",
      "Гипоаллергенные дышащие тейпы",
      "Отлично сочетается с ручным массажем",
    ],
    procedures: [
      { id: "tap-elbow", name: "Тейпирование: локоть", duration: "30 мин", price: 25, priceLabel: "25 BYN" },
      { id: "tap-knee", name: "Тейпирование: колено", duration: "30 мин", price: 25, priceLabel: "25 BYN" },
      { id: "tap-shoulder", name: "Тейпирование: плечо", duration: "30 мин", price: 30, priceLabel: "30 BYN" },
      { id: "tap-lumbar", name: "Тейпирование: поясница", duration: "30 мин", price: 35, priceLabel: "35 BYN" },
      { id: "tap-back", name: "Тейпирование: спина", duration: "30 мин", price: 40, priceLabel: "40 BYN" },
      { id: "tap-thigh", name: "Тейпирование: бедро", duration: "30 мин", price: 40, priceLabel: "40 BYN" },
      { id: "tap-back-trapez", name: "Тейпирование: спина + трапеция", duration: "30 мин", price: 60, priceLabel: "60 BYN" },
      { id: "tap-lumbar-back", name: "Тейпирование: поясница + спина", duration: "30 мин", price: 70, priceLabel: "70 BYN" },
      { id: "tap-posture", name: "Тейпирование: осанка", duration: "30 мин", price: 70, priceLabel: "70 BYN" },
      { id: "tap-other", name: "Тейпирование: другие зоны", duration: "по зоне", price: null, priceLabel: "По запросу" },
    ],
  },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    number: "01",
    title: "Лицензионное оборудование и препараты",
    description:
      "Работаем только на сертифицированной аппаратуре Sfera Tube, MegaSun и проверенных клинических пилингах BioRePeelCl3, PRX-T33, PEACH PEEL и pHformula.",
    image: "/images/service-equipment.jpg",
  },
  {
    number: "02",
    title: "Рейтинг 5.0 в Google и доверие клиентов",
    description:
      "55 отзывов в Google с оценкой 5.0 и сотни реальных откликов на YClients подтверждают стабильное качество процедур и внимательный сервис.",
    image: "/images/hero-interior.jpg",
  },
  {
    number: "03",
    title: "Персонализированный подход",
    description:
      "Подбираем комплексные и индивидуальные программы ухода с учётом возраста, состояния кожи и целей — без навязывания лишних процедур.",
    image: "/images/service-cosmetology.jpg",
  },
  {
    number: "04",
    title: "Внимание к каждой детали комфорта",
    description:
      "В кабинетах всегда идеально чисто; для гостей солярия и SPA предусмотрены шапочка, очки, одноразовое бельё, стикини, салфетки и средства ухода.",
    image: "/images/hero-facial.jpg",
  },
  {
    number: "05",
    title: "Удобная локация у ст. м. Грушевка",
    description:
      "Центр расположен в ТЦ «Ocean» (пр-т Дзержинского, 3Б, 3 этаж) рядом с метро и платной парковкой. Работаем ежедневно, включая выходные.",
    image: "/images/hero-body.jpg",
  },
  {
    number: "06",
    title: "Выгодные абонементы и онлайн-запись 24/7",
    description:
      "Абонементы на аппаратный массаж Sfera Tube со скидкой от 10% (5 сеансов) до 20% (10 сеансов), сезонные акции −50% на чистки и мгновенная онлайн-запись через YClients в любое время суток.",
    image: "/images/service-massage.jpg",
  },
];

export const EQUIPMENT_ITEMS: EquipmentItem[] = [
  {
    id: "eq-sfera",
    name: "Sfera Tube",
    category: "Коррекция фигуры",
    description:
      "Оригинальный аппарат для компрессионного микровибрационного массажа и прицельной липокоррекции зон тела.",
    image: "/images/service-equipment.jpg",
    serviceSlug: "sfera-tube",
  },
  {
    id: "eq-megasun",
    name: "MegaSun с коллагеновыми лампами",
    category: "Уход и загар",
    description:
      "Премиальный солярий для деликатного, ровного оттенка кожи и одновременной стимуляции её тонуса.",
    image: "/images/hero-interior.jpg",
    serviceSlug: "solarium",
  },
  {
    id: "eq-laser",
    name: "Диодный лазер и омоложение",
    category: "Лазерная эстетика",
    description:
      "Современные лазерные протоколы для выравнивания рельефа, свежего тона лица и комфортной эпиляции.",
    image: "/images/hero-body.jpg",
    serviceSlug: "laser",
  },
  {
    id: "eq-cosmeceuticals",
    name: "pHformula • BioRePeelCl3 • PRX-T33",
    category: "Клиническая космецевтика",
    description:
      "Сертифицированные пилинги и уходовые линии PEACH PEEL, Smichae Peel и Yellow Peel для решения задач любого типа кожи.",
    image: "/images/service-cosmetology.jpg",
    serviceSlug: "cosmetology",
  },
];

export const SPECIALISTS: SpecialistItem[] = [
  {
    id: "spec-viktoria",
    name: "Виктория",
    nameDative: "Виктории",
    role: "Ведущий специалист",
    experienceNote: "143 отзыва в YClients • эстетика лица и подбор ухода",
    reviewsCount: 143,
    rating: 5.0,
    specialties: ["Косметология", "Чистки и пилинги", "Подбор ухода"],
    image: "/images/founder-portrait.jpg",
    bookingLabel: "Виктория",
  },
  {
    id: "spec-alexandra",
    name: "Александра",
    nameDative: "Александре",
    role: "Косметолог, специалист по лазерной эпиляции и массажу",
    experienceNote: "91 отзыв в YClients • лазерные протоколы и тело",
    reviewsCount: 91,
    rating: 5.0,
    specialties: ["Лазерная эпиляция", "Косметология", "Массаж"],
    image: "/images/service-cosmetology.jpg",
    bookingLabel: "Александра",
  },
  {
    id: "spec-ksenia",
    name: "Ксения",
    nameDative: "Ксении",
    role: "Специалист по массажу и лазерной эпиляции",
    experienceNote: "35 отзывов в YClients • ручной массаж и лазерная эпиляция",
    reviewsCount: 35,
    rating: 5.0,
    specialties: ["Ручной массаж", "Антицеллюлитный", "Лазерная эпиляция"],
    image: "/images/service-massage.jpg",
    bookingLabel: "Ксения",
  },
  {
    id: "spec-andrey",
    name: "Андрей",
    nameDative: "Андрею",
    role: "Специалист по массажу",
    experienceNote: "16 отзывов в YClients • восстановительные техники",
    reviewsCount: 16,
    rating: 5.0,
    specialties: ["Классический массаж", "ШВЗ и спина", "Лимфодренаж"],
    image: "/images/hero-body.jpg",
    bookingLabel: "Андрей",
  },
  {
    id: "spec-darya",
    name: "Дарья",
    nameDative: "Дарье",
    role: "Косметик, специалист по массажу",
    experienceNote: "Эстетический уход за кожей и SPA-программы",
    reviewsCount: 12,
    rating: 5.0,
    specialties: ["Уходы для лица", "SPA-обёртывания", "Массаж"],
    image: "/images/hero-facial.jpg",
    bookingLabel: "Дарья",
  },
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: "case-1",
    title: "Комплексный уход и обновление кожи лица",
    category: "Косметология лица",
    sessions: "Курс из 2 процедур (чистка + пилинг)",
    summary:
      "Выровняли микрорельеф и тон кожи, вернули естественное сияние и глубокую увлажнённость без периода реабилитации.",
    beforeImage: "/images/service-cosmetology.jpg",
    afterImage: "/images/service-cosmetology.jpg",
    serviceSlug: "cosmetology",
  },
  {
    id: "case-2",
    title: "Сияние и тонус после карбокситерапии и PRX-T33",
    category: "Пилинги и уходы",
    sessions: "1–3 визита в центре",
    summary:
      "Мягкое обновление дермы с учётом чувствительности кожи: уменьшение тусклости, ровная текстура и более плотный вид кожи.",
    beforeImage: "/images/service-cosmetology.jpg",
    afterImage: "/images/service-cosmetology.jpg",
    serviceSlug: "cosmetology",
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    author: "Алексей",
    source: "Google",
    rating: 5,
    tag: "Уход и консультация",
    text: "Удобное расположение в центре, очень уютная атмосфера. Отдельная благодарность специалисту Виктории — подобрала средства для ухода и просто и доступно всё рассказала.",
  },
  {
    id: "rev-2",
    author: "Вероника Пригодская",
    source: "Google",
    rating: 5,
    tag: "Ручной массаж",
    text: "Посещаю центр ради ручного массажа у Ксении — великолепное качество работы, после сеансов уходит напряжение, чувствуется лёгкость и настоящая забота.",
  },
  {
    id: "rev-3",
    author: "Екатерина Юхневич",
    source: "Google",
    rating: 5,
    tag: "Солярий MegaSun",
    text: "Вежливые администраторы всегда помогают подобрать оптимальное время в солярии. Идеальная чистота, есть всё до мелочей: шапочка, очки, одноразовое бельё, стикини, салфетки и кремы.",
  },
  {
    id: "rev-4",
    author: "Катя",
    source: "YClients",
    rating: 5,
    tag: "Лазерная эпиляция",
    text: "Была уже на третьей процедуре лазерной эпиляции у мастера Александры — всё аккуратно, комфортно и с отличным результатом. С удовольствием возвращаюсь.",
  },
  {
    id: "rev-5",
    author: "Дарья Климович",
    source: "Google",
    rating: 5,
    tag: "Сервис и атмосфера",
    text: "Прекрасный центр с тёплой атмосферой и доступными ценами. Радует забота до и после процедуры — даже дезодоранты и активаторы загара продуманы для гостей.",
  },
];

export const PROMOS: PromoItem[] = [
  {
    id: "promo-clean-50",
    badge: "−50%",
    dateLabel: "Акция сезона",
    title: "10-этапная чистка лица за 100 BYN",
    description:
      "Глубокое и бережное очищение кожи с индивидуальным подбором средств, увлажнением и рекомендациями по домашнему уходу.",
    priceNote: "100 BYN • 1 ч 20 мин",
    image: "/images/service-cosmetology.jpg",
    serviceSlug: "cosmetology",
  },
  {
    id: "promo-combo-50",
    badge: "−50%",
    dateLabel: "Выгодный комплекс",
    title: "Чистка лица + карбокситерапия",
    description:
      "Двойное действие для ровного тона, чистоты пор и здорового сияния кожи уже после первого визита.",
    priceNote: "Скидка 50% на комплекс",
    image: "/images/hero-facial.jpg",
    serviceSlug: "cosmetology",
  },
  {
    id: "promo-sfera-15",
    badge: "−10%…−20%",
    dateLabel: "Абонемент на массаж",
    title: "Абонементы на массаж Sfera Tube",
    description:
      "Выгодная градация скидки на аппаратный массаж Sfera Tube: 10% за 5 сеансов и до 20% за 10 сеансов. Также в продаже подарочные сертификаты и уходовая косметика.",
    priceNote: "Скидка от 10% до 20%",
    image: "/images/hero-body.jpg",
    serviceSlug: "sfera-tube",
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "cert-1",
    title: "Сертификат соответствия оборудования Sfera Tube",
    issuer: "Swetlan Aesthetics Ocean • Минск",
    image: "/images/certificate-sample.svg",
  },
  {
    id: "cert-2",
    title: "Подтверждение оригинальности препаратов pHformula & BioRePeelCl3",
    issuer: "Официальная дистрибуция • РБ",
    image: "/images/certificate-sample.svg",
  },
  {
    id: "cert-3",
    title: "Стандарты качества и гигиены кабинетов",
    issuer: "by Dr. Swetlan aesthetic centre",
    image: "/images/certificate-sample.svg",
  },
];

export function getAllProceduresFlat() {
  return SERVICE_CATEGORIES.flatMap((category) =>
    category.procedures.map((proc) => ({
      ...proc,
      categorySlug: category.slug,
      categoryTitle: category.shortTitle,
      categoryImage: category.image,
    }))
  );
}
