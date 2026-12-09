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
    role: { ru: 'Управляющий партнёр', en: 'Managing Partner' },
    spec: {
      ru: 'Компании с иностранным участием, МФЦА, структуры владения, миграция учредителей и директоров',
      en: 'Companies with foreign shareholders, AIFC, ownership structures, immigration for founders and directors',
    },
    photo: '/images/tair-buirakulov.jpg',
    bio: {
      ru: [
        'Практикует с 2011 года, MBA. С 2017 года основная работа — создание компаний в Казахстане с иностранным участием и выстраивание отношений между партнёрами. Строит структуры владения из холдинга в МФЦА и операционного ТОО, ведёт налоговое структурирование и инвестиционные сделки. Помогал запускать проекты инвесторам из более чем 50 стран. Зарегистрированный юридический консультант МФЦА, член KazBar.',
      ],
      en: [
        'In practice since 2011, MBA. Since 2017 his core work has been setting up companies in Kazakhstan with foreign shareholders and structuring the relationship between partners. He builds ownership structures combining an AIFC holding company with a Kazakhstan LLP and handles tax structuring and investment transactions. He has helped investors from more than 50 countries launch projects in Kazakhstan. AIFC Registered Legal Adviser, member of KazBar.',
      ],
    },
    knowsAbout: ['Company formation in Kazakhstan', 'AIFC', 'Foreign investment', 'Shareholders agreements', 'Immigration for business', 'Corporate disputes'],
    memberOf: ['KazBar', 'AIFC Registered Legal Advisers'],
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
    id: 'iskander-bagaev',
    name: { ru: 'Искандер Багаев', en: 'Iskander Bagayev' },
    role: { ru: 'Партнёр', en: 'Partner' },
    spec: { ru: 'Госорганы, валютный контроль, банковское сопровождение', en: 'Government relations, currency control, banking' },
    photo: '/images/iskander-bagaev.jpg',
    bio: {
      ru: ['Больше 13 лет практики. Ведёт всё, где бизнесу нужно пройти через государство и банк: БИН нерезидента для иностранной компании, учётная регистрация валютных договоров в Национальном банке, работа с КГД, ГАСК и органами юстиции. Проверяет апостилированные документы иностранных учредителей, открывает счета в банках и сопровождает их дальше.'],
      en: ['More than 13 years in practice. He handles everything where a business has to get through the state and the bank: a non-resident BIN for a foreign company, registration of currency contracts with the National Bank, dealings with the tax authority (KGD), the construction inspectorate (GASK) and the justice authorities. He checks apostilled documents of foreign founders, opens bank accounts and supports them afterwards.'],
    },
    knowsAbout: ['Currency control Kazakhstan', 'Non-resident BIN', 'Bank account opening', 'State Revenue Committee', 'Apostille'],
  },
];

export const getPerson = (id: string) => TEAM.find((p) => p.id === id);
