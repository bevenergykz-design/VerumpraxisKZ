import type { ContentLang } from './types';

// People shown as authors and on /team/. Facts only from the firm's own
// materials; anything not confirmed stays out.
export interface Person {
  id: string;
  name: Record<ContentLang, string>;
  role: Record<ContentLang, string>;
  spec: Record<ContentLang, string>;
  photo?: string;
  bio: Record<ContentLang, string[]>;
  knowsAbout: string[];
  memberOf?: string[];
}

export const TEAM: Person[] = [
  {
    id: 'tair-buirakulov',
    name: { ru: 'Таир Буйракулов', en: 'Tair Buirakulov' },
    role: { ru: 'Юрист, корпоративная практика', en: 'Lawyer, Corporate Practice' },
    spec: {
      ru: 'Компании с иностранным участием, МФЦА, структуры владения, миграция учредителей и директоров',
      en: 'Companies with foreign shareholders, AIFC, ownership structures, immigration for founders and directors',
    },
    photo: '/images/tair-buirakulov.jpg',
    bio: {
      ru: [
        'Практикует с 2011 года. С 2017 года основная работа — создание компаний в Казахстане с иностранным участием и выстраивание отношений между партнёрами: от выбора формы и устава до корпоративного договора.',
        'Строит структуры владения из холдинга в МФЦА и операционной компании в Казахстане, в том числе с участием компаний из других стран. Сопровождал выполнение миграционных требований для учредителей, директоров и конечных бенефициаров и открытие банковских счетов для компаний из более чем 50 стран.',
        'Ведёт корпоративные споры, споры по подряду и с государственными органами, сопровождает инвестиционные сделки. Член Палаты юридических консультантов.',
      ],
      en: [
        'In practice since 2011. Since 2017 his core work has been setting up companies in Kazakhstan with foreign shareholders and putting the relationship between partners on a proper legal footing, from choosing the legal form and charter to the shareholders’ agreement.',
        'He builds ownership structures combining an AIFC holding company with an operating company in Kazakhstan, including groups with companies from other countries. He has handled immigration requirements for founders, directors and ultimate beneficial owners and opened bank accounts for companies from more than 50 countries.',
        'He also handles corporate disputes, construction disputes and disputes with state bodies, and advises on investment transactions. Member of the Chamber of Legal Consultants.',
      ],
    },
    knowsAbout: ['Company formation in Kazakhstan', 'AIFC', 'Foreign investment', 'Shareholders agreements', 'Immigration for business', 'Corporate disputes'],
    memberOf: ['Палата юридических консультантов'],
  },
  {
    id: 'zhanna-akpayeva',
    name: { ru: 'Жанна Акпаева', en: 'Zhanna Akpayeva' },
    role: { ru: 'Юрист, адвокат, партнёр', en: 'Attorney, Advocate, Partner' },
    spec: { ru: 'Судебные споры, финансовое и цифровое право, медиация', en: 'Litigation, financial and digital law, mediation' },
    photo: '/images/zhanna-akpayeva.jpg',
    bio: {
      ru: [
        'Адвокат и медиатор, в недавнем прошлом — судья по гражданским делам в Алматы. До назначения судьёй более 16 лет вела адвокатскую практику.',
        'Возглавляла юридическую службу АО «Тройка Диалог Казахстан», работала в юридическом департаменте группы компаний Astana Group, участвовала в рабочих группах Ассоциации финансистов Казахстана и АРРФР.',
        'Особая экспертиза — цифровые сделки и электронные доказательства. Автор публикаций по гражданскому процессу и цифровому праву.',
      ],
      en: [
        'Advocate and mediator, until recently a civil court judge in Almaty. Before her appointment she practised as an advocate for more than 16 years.',
        'She headed the legal function of Troika Dialog Kazakhstan JSC, worked in the legal department of Astana Group and took part in working groups of the Association of Financiers of Kazakhstan and the financial regulator (ARDFM).',
        'Her particular expertise is digital transactions and electronic evidence. Author of publications on civil procedure and digital law.',
      ],
    },
    knowsAbout: ['Litigation', 'Civil procedure', 'Banking disputes', 'Digital evidence', 'Mediation'],
  },
  {
    id: 'batyr-adaybaev',
    name: { ru: 'Батыр Адайбаев', en: 'Batyr Adaybaev' },
    role: { ru: 'Юрист, арбитр', en: 'Lawyer, Arbitrator' },
    spec: { ru: 'Корпоративное, инвестиционное, налоговое и энергетическое право, арбитраж', en: 'Corporate, investment, tax and energy law, arbitration' },
    photo: '/images/batyr-adaybaev.jpg',
    bio: {
      ru: [
        'Более 25 лет практики. Начинал в 1997 году в международных юридических фирмах — Squire Sanders & Dempsey, Macleod Dixon, Norton Rose: недропользование, инвестиции, корпоративные сделки, налоги.',
        'Руководил правовыми направлениями в АО «КазТрансГаз Аймақ» и АО «Алматыметроқұрылыс». Участвовал в международных арбитражах, в том числе в Стокгольмском арбитраже на стороне Правительства РК.',
        'Кандидат юридических наук. Член Королевского института арбитров (CIArb), арбитр Казахстанского международного арбитража и Арбитражного центра НПП «Атамекен». Казахский, русский, английский, турецкий.',
      ],
      en: [
        'More than 25 years in practice. He started in 1997 at international law firms — Squire Sanders & Dempsey, Macleod Dixon and Norton Rose — working on subsoil use, investment, corporate transactions and tax.',
        'He led legal functions at KazTransGas Aimak JSC and Almatymetroqurylys JSC and has acted in international arbitrations, including SCC proceedings on behalf of the Government of Kazakhstan.',
        'PhD in Law (Candidate of Legal Sciences). Member of the Chartered Institute of Arbitrators (CIArb), arbitrator at the Kazakhstan International Arbitration and the NCE Atameken Arbitration Centre. Kazakh, Russian, English, Turkish.',
      ],
    },
    knowsAbout: ['Corporate law', 'Investment law', 'Energy law', 'International arbitration', 'Due diligence'],
    memberOf: ['Chartered Institute of Arbitrators (CIArb)'],
  },
  {
    id: 'gulzhamal-askarova',
    name: { ru: 'Гульжамал Аскарова', en: 'Gulzhamal Askarova' },
    role: { ru: 'Сертифицированный аудитор, налоговый консультант', en: 'Certified Auditor, Tax Consultant' },
    spec: { ru: 'Налоги, аудит, бухгалтерский учёт', en: 'Tax, audit, accounting' },
    photo: '/images/gulzhamal-askarova.jpg',
    bio: {
      ru: [
        'Сертифицированный аудитор Республики Казахстан, профессиональный бухгалтер. Более 10 лет работала в налоговых органах РК и более 20 лет — в крупных компаниях нефтяного и горнорудного сектора.',
        'Член Палаты налоговых консультантов и Союза аудиторов Казахстана.',
      ],
      en: [
        'Certified auditor of the Republic of Kazakhstan and professional accountant. More than 10 years in the Kazakhstan tax authorities and over 20 years with major oil, gas and mining companies.',
        'Member of the Chamber of Tax Consultants and the Union of Auditors of Kazakhstan.',
      ],
    },
    knowsAbout: ['Kazakhstan tax', 'Audit', 'Accounting', 'Tax disputes'],
    memberOf: ['Палата налоговых консультантов', 'Союз аудиторов Казахстана'],
  },
];

export const getPerson = (id: string) => TEAM.find((p) => p.id === id);
