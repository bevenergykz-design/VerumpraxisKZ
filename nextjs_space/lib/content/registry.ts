// Slug registry: the single list of service and article URLs, so cross-links
// between pages written separately always point at pages that exist.
//
// RU services:  /services/<slug>/        EN services:  /en/services/<slug>/
// RU articles:  /publications/<slug>/    EN articles:  /en/publications/<slug>/

export const RU_SERVICE_SLUGS = [
  'business-legal-support',          // Юридическое сопровождение бизнеса (абонентское)
  'international-lawyer',            // Юрист по международному праву (международный корпоративный юрист)
  'foreign-companies-kazakhstan',    // Юридические услуги для иностранных компаний и инвесторов
  'company-registration-kazakhstan', // Регистрация ТОО с иностранным участием
  'aifc-company-registration',       // Компания в МФЦА (AIFC)
  'astana-hub',                      // Резидентство Astana Hub
  'residence-permit-kazakhstan',     // ВНЖ, РВП, виза C5, ИИН, банковский счёт
  'us-market-entry',                 // Выход на рынок США (компания в США — без «LLC» в H1)
  'us-tax',                          // Налоги и отчётность в США (5472/1120, 1040-NR, FBAR)
  'irs-letters',                     // Ответ на письма и штрафы IRS
  'tax-opinion',                     // Налоговое заключение (РК и США)
  'us-tax-opinion',                  // Налоговое заключение по праву США (с налоговым специалистом США)
  'cfc-kazakhstan',                  // КИК и валютный контроль
  'international-structuring',       // Международная структура бизнеса (холдинги, МФЦА)
  'contracts',                       // Международные договоры и экспертиза
  'disputes',                        // Споры, суды, арбитраж
] as const;

export const EN_SERVICE_SLUGS = [
  'foreign-companies-kazakhstan',    // Legal services for foreign companies in Kazakhstan
  'company-registration-kazakhstan', // Company formation in Kazakhstan (LLP)
  'aifc-company-registration',       // AIFC company registration
  'residence-permit-kazakhstan',     // Residence permit, C5 visa, IIN, bank account
  'us-tax',                          // US tax compliance for foreign owners and non-residents
] as const;

export const RU_ARTICLE_SLUGS = [
  'kak-inostrancu-otkryt-too-v-kazakhstane',      // Как иностранцу открыть ТОО в Казахстане
  'too-mfca-ili-astana-hub',                      // ТОО, МФЦА или Astana Hub: что выбрать
  'vnzh-rvp-dlya-predprinimatelya',               // РВП и ВНЖ для предпринимателя и инвестора
  'yurist-dlya-biznesa-abonentskoe-obsluzhivanie',// Юрист для бизнеса: абонентское обслуживание
  'forma-5472-shtraf',                            // Форма 5472 и штраф $25 000
  'vyhod-na-rynok-ssha-iz-kazakhstana',           // Выход на рынок США из Казахстана: структура
  'kik-uvedomlenie',                              // КИК: когда подавать уведомление, письмо КГД
  'pismo-iz-irs',                                 // Пришло письмо из IRS: что делать
  'nalogi-ssha-dlya-nerezidenta',                 // Налоги США для нерезидента из Казахстана
  'nalogovoe-zaklyuchenie',                       // Налоговое заключение: когда оно нужно
  'delaware-c-corp-ili-llc',                      // Delaware C-Corp или LLC: что выбрать из Казахстана
  'nalogi-shtatov-ssha-dlya-kompanii',            // Налоги штатов США для компании нерезидента
  'kak-zapolnit-zayavlenie-o-kik',                // Как заполнить заявление об участии в КИК
] as const;

export const EN_ARTICLE_SLUGS = [
  'register-company-in-kazakhstan-as-foreigner', // How to register a company in Kazakhstan as a foreigner
  'llp-vs-aifc-vs-astana-hub',                   // LLP vs AIFC vs Astana Hub
] as const;
