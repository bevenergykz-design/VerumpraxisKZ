// English service pages and articles for foreign founders, investors and in-house counsel.
// Facts checked against sources current in December 2026: new Tax Code of Kazakhstan
// (in force 1 January 2026), AIFC and Astana Hub official materials, IRS instructions.

import type { ServicePage, Article } from './types';

const PRICE_NOTE =
  'Indicative, not an offer. We confirm the exact price after a short call; government fees, registry charges, translation and notary are extra.';

export const servicesEn: ServicePage[] = [
  // ---------------------------------------------------------------------------
  {
    slug: 'foreign-companies-kazakhstan',
    lang: 'en',
    alt: 'foreign-companies-kazakhstan',
    name: 'Legal services for foreign companies',
    title: 'Legal Services for Foreign Companies in Kazakhstan | Almaty',
    description:
      'Legal services for foreign companies and investors in Kazakhstan: company formation, AIFC, residence permits, bank accounts, Kazakh and US tax. Almaty law firm.',
    h1: 'Legal services for foreign companies and investors in Kazakhstan',
    lead:
      'We help foreign companies, founders and investors set up and run a business in Kazakhstan. We register the company, arrange visas and residence permits for the people involved, open bank accounts and keep the business in line with Kazakh corporate and tax rules. If your group also has a US company, we prepare the US filings as well, so both sides of the structure tell the same story.',
    forWhom: [
      'Foreign companies opening a subsidiary or branch in Kazakhstan',
      'Founders who are moving to Almaty or Astana and want to run their own company here',
      'Investors putting money into a Kazakh business or an AIFC holding company',
      'In-house counsel who need a local firm to take care of corporate housekeeping, contracts and filings',
      'Kazakh-based owners of US companies who need the Kazakh and US tax positions to match',
    ],
    blocks: [
      {
        h: 'Doing business in Kazakhstan: where foreign investors usually start',
        p: [
          'Most foreign clients come to us with three practical questions. Which legal entity to use, what the founders and directors need in terms of visas and permits, and how quickly the company can get a working bank account. The answers depend on each other, so we look at them together before anything is filed.',
          'For an operating business the usual choice is a limited liability partnership (LLP, known locally as TOO). It is the Kazakh equivalent of a private limited company, and foreigners can own all of it. In most sectors there are no limits on the foreign share; a few sectors, such as media, telecoms and subsoil use, have them, and we check this before registration. A branch makes sense when the parent wants to keep everything on one balance sheet. A private company in the Astana International Financial Centre (AIFC) suits holding structures, joint ventures and financial businesses that want English-law documents and the AIFC Court. IT companies often add Astana Hub participation on top of an LLP to use its tax regime.',
          'Kazakhstan has a new Tax Code since 1 January 2026. The standard VAT rate rose to 16%, corporate income tax stays at 20% in most sectors, and many incentive rules were rewritten. Advice given before 2026 should be checked again.',
        ],
      },
      {
        h: 'What we do for foreign companies in Kazakhstan',
        list: [
          'Company formation: LLP with foreign shareholders, branch or representative office of a foreign company',
          'AIFC private company registration and AIFC holding structures over a Kazakh LLP',
          'Astana Hub participation for IT businesses',
          'C5 business visa, business-immigrant permits, investor residence permit, IIN for every foreigner involved',
          'Corporate and personal bank accounts in Kazakh banks, including the compliance questionnaire',
          'Registered address, corporate decisions, changes of directors and shareholders',
          'Contracts with Kazakh and foreign counterparties, in English and Russian',
          'Kazakh tax advice and tax opinions, including controlled foreign company (CFC) rules and currency control',
          'Ongoing legal support on a monthly retainer',
        ],
      },
      {
        h: 'One team for the Kazakh and US sides of your structure',
        p: [
          'Many of our clients live in Kazakhstan and own a US company, or run a Kazakh business under a US parent. Here the usual problem is not one country’s rules but the gap between two sets of advisers. A Kazakh accountant files the CFC notice one way, a US preparer files Form 5472 another way, and the bank sees two different pictures.',
          'We cover both sides. We look at the Kazakh CFC and currency control rules, the US filings (pro forma Form 1120 with Form 5472, Form 1040-NR, FBAR) and the US–Kazakhstan income tax treaty together. The result is one structure that holds up in front of banks and tax authorities in both countries.',
        ],
      },
      {
        h: 'Who works on your matter',
        p: [
          'Company formation and migration work is led by Tair Buirakulov, a lawyer in practice since 2011. Since 2017 he has focused on companies with foreign shareholders, relations between partners, AIFC structures combined with Kazakh entities, and the migration and banking requirements for founders, directors and beneficial owners from more than 50 countries.',
          'Kazakh tax structuring, dividends, CFC questions and investment deals are also handled by Tair. Iskander Bagayev, a partner with more than 13 years of experience, takes care of currency control, registration of foreign-currency contracts with the National Bank, dealings with the State Revenue Committee (KGD), and opening and maintaining bank accounts. Disputes before Kazakh courts and in arbitration are handled by Zhanna Akpayeva, an advocate and mediator who previously sat as a civil judge. We work in English, Russian, Kazakh and Chinese.',
        ],
      },
      {
        h: 'Indicative fees',
        p: [PRICE_NOTE],
        table: {
          head: ['Service', 'Indicative fee, USD'],
          rows: [
            ['LLP with a foreign founder in Almaty', 'from $1,500'],
            ['Turnkey LLP package: LLP, IIN, bank account, registered address', 'from $2,100'],
            ['AIFC private company (AIFC fee separately, per AIFC tariffs)', 'from $3,000'],
            ['AIFC holding company plus Almaty LLP', 'from $4,000'],
            ['C5 business visa', 'from $1,200'],
            ['Residence permit (temporary or permanent)', 'from $500'],
            ['Ongoing legal support for a Kazakh company', 'from $300 per month'],
            ['Pro forma Form 1120 and Form 5472 for a US company', 'from $400 per year'],
          ],
        },
      },
    ],
    steps: [
      { t: 'Short call', d: 'We learn what you plan to do in Kazakhstan, who the owners and directors are and which countries they come from.' },
      { t: 'Structure memo', d: 'We recommend the entity, the migration route for each person and the tax regime, with timing and costs.' },
      { t: 'Documents', d: 'We prepare the charter and decisions and tell you which foreign documents to apostille and translate.' },
      { t: 'Registration and permits', d: 'We register the company, obtain IINs, file visa or permit applications and open the bank account.' },
      { t: 'Ongoing support', d: 'We stay on as your local counsel for contracts, filings, corporate changes and tax questions.' },
    ],
    deliverables: [
      'A written recommendation on structure, permits and tax regime',
      'A registered company with its charter, BIN and corporate decisions',
      'IINs, visas or permits for the foreigners involved',
      'An opened bank account with online banking',
      'A compliance calendar for Kazakhstan and, where relevant, the US',
    ],
    faq: [
      {
        q: 'Can a foreigner own 100% of a company in Kazakhstan?',
        a: 'Yes, in most sectors. A foreign individual or company can be the only shareholder of a Kazakh LLP. Some sectors, such as media and telecoms, have ownership limits, and one detail of the LLP law restricts a single-shareholder company from being the sole participant, so we check the chain of ownership before filing.',
      },
      {
        q: 'Do I need to be in Kazakhstan to set up a company?',
        a: 'It depends on who the founder is. A foreign company can register a subsidiary remotely, through a representative under a power of attorney. An individual foreign founder cannot avoid a visit: they need business-immigrant status (a C5 visa or, for EAEU citizens, a business-immigrant temporary residence permit) and an IIN, and the bank will also want to meet the director.',
      },
      {
        q: 'Should a foreign investor choose an LLP or an AIFC company?',
        a: 'It depends on what the company will do. An LLP is the normal vehicle for trading, services and hiring staff in Kazakhstan. An AIFC company is better for holding shares, joint ventures under English-law documents and licensed financial activity, and its tax exemptions apply only to specific financial and ancillary services.',
      },
      {
        q: 'Do you work with clients in English?',
        a: 'Yes. All our lawyers work with international clients, and we draft contracts and memos in English, Russian or both. Kazakh state filings are in Kazakh or Russian, and we prepare translations for you.',
      },
      {
        q: 'Can you help if we already have a US company?',
        a: 'Yes, that is one of our main areas. We check how your US company is treated under the Kazakh CFC rules, prepare the US filings such as Form 5472, and make sure the two positions are consistent.',
      },
      {
        q: 'How long does it take to start operating?',
        a: 'Usually three to six weeks from the first call to a registered LLP with an open bank account. State registration itself usually takes one to three business days after filing; visa timing for foreign founders and bank compliance reviews are the main variables.',
      },
    ],
    related: ['register-company-in-kazakhstan-as-foreigner', 'llp-vs-aifc-vs-astana-hub'],
    card:
      'Company formation, AIFC, permits, bank accounts and tax for foreign companies and investors doing business in Kazakhstan.',
  },

  // ---------------------------------------------------------------------------
  {
    slug: 'company-registration-kazakhstan',
    lang: 'en',
    alt: 'company-registration-kazakhstan',
    name: 'Company formation in Kazakhstan',
    title: 'Company Formation in Kazakhstan: LLP and Branch for Foreigners',
    description:
      'Register a company in Kazakhstan with foreign shareholders: LLP or branch, founder documents, C5 visa, IIN, bank account and taxes under the 2026 Tax Code.',
    h1: 'Company formation in Kazakhstan for foreign founders',
    lead:
      'A foreigner can register a company in Kazakhstan and own all of it. The usual vehicle is a limited liability partnership (LLP), and state registration itself usually takes one to three business days after filing. The weeks go into preparing foreign documents, the founder’s visa or permit, the IIN and the bank account, and that is where we do most of the work.',
    forWhom: [
      'Foreign companies opening a Kazakh subsidiary or branch',
      'Individual founders relocating to Kazakhstan',
      'Groups adding a Kazakh operating company under an AIFC or foreign holding company',
      'Investors buying into an existing Kazakh LLP',
    ],
    blocks: [
      {
        h: 'Register a company in Kazakhstan: LLP, branch or representative office',
        p: [
          'An LLP is a separate legal entity with limited liability, a charter and one or more participants. It can trade, hire staff, sign contracts in its own name and apply for incentives such as Astana Hub. For almost every operating business this is the right choice.',
          'A branch of a foreign company is not a separate legal entity. It is record-registered in Kazakhstan, acts under a power of attorney from the parent and is taxed as a permanent establishment. The parent stays fully liable. A branch suits contractors on a single project and companies that want one set of books.',
          'A representative office cannot earn income. It can represent the parent and support its business, which is enough for market research and liaison, but not for selling.',
        ],
      },
      {
        h: 'What a foreign shareholder needs',
        p: [
          'A corporate founder provides an extract from its commercial register and its charter documents, apostilled or legalised, with a notarised translation into Kazakh and Russian. We send you the exact list early, because collecting and apostilling papers abroad is usually the slowest part.',
          'An individual founder provides a passport and, depending on citizenship, a migration basis to do business here. Most foreign nationals apply for a C5 business-immigrant visa; citizens of the Eurasian Economic Union apply for a business-immigrant temporary residence permit after arrival. Under the migration rules a business immigrant must register a company or join one within a set period after entering and put in the charter capital, so we time the visa and the registration together.',
          'Two structural points come up often. A Kazakh LLP cannot have as its sole participant another company that itself has a single owner, so a one-person holding company may need a second participant. And a few sectors, such as media, telecoms and subsoil use, limit foreign ownership or require approvals.',
        ],
      },
      {
        h: 'The director, the IIN and the bank account',
        p: [
          'Every foreigner who will sign for the company needs an individual identification number (IIN). The company gets its business identification number (BIN) at registration. The director will also need an electronic digital signature to use the state portals and online banking.',
          'A foreign director, as a rule, needs a work permit or a suitable status. Since 31 August 2025 no permit is required for the first head of an LLP whose sole participant is a foreign legal entity (Government Resolution No. 635). We check this for your case. Sources and practice differ on directors who manage from abroad, so we settle this for your specific people before registration.',
          'Banks decide on accounts themselves. In practice they ask for the charter, the ownership chain up to the beneficial owners, a description of the business and expected flows, and they usually want to meet the director in person.',
        ],
      },
      {
        h: 'Taxes after registration',
        p: [
          'An LLP pays corporate income tax at 20% under the general regime. It must register for VAT once turnover exceeds 10,000 monthly calculation indices (about KZT 43 million in 2026); the standard VAT rate is now 16%. A simplified regime may be available to small businesses, but not to every activity or ownership structure. These figures come from the new Tax Code in force since 1 January 2026, and we check the current wording for your activity.',
          'Payments abroad, such as dividends, royalties and service fees, can carry withholding tax and currency control formalities. If the shareholder is in a treaty country, the rate can often be reduced with a tax residence certificate.',
        ],
      },
      {
        h: 'Timeline and indicative fees',
        p: [
          'State registration usually takes one to three business days after filing; with document preparation on our side, allow five to ten business days. The full path for a foreign founder, with visa or permit, IIN and bank account, usually takes three to six weeks.',
          PRICE_NOTE,
        ],
        table: {
          head: ['Service', 'Indicative fee, USD'],
          rows: [
            ['LLP in Almaty with a foreign founder', 'from $1,500'],
            ['Turnkey LLP package: LLP, IIN, bank account, Almaty address for 12 months', 'from $2,100'],
            ['IIN for a foreign individual', 'from $200'],
            ['Corporate bank account in Kazakhstan', 'from $500'],
            ['Registered address in Almaty, 12 months', 'from $200'],
            ['C5 business visa', 'from $1,200'],
            ['AIFC holding company plus Almaty LLP', 'from $4,000'],
          ],
        },
      },
    ],
    steps: [
      { t: 'Structure check', d: 'We confirm the entity type, the ownership chain and any sector limits, and choose the tax regime.' },
      { t: 'Foreign documents', d: 'You collect and apostille the founder documents from our list; we arrange notarised translations.' },
      { t: 'Charter and decisions', d: 'We draft the charter, the founding decision, the director appointment and powers of attorney.' },
      { t: 'Registration', d: 'We file with the registration authority and receive the BIN.' },
      { t: 'IIN, signature, bank', d: 'We obtain IINs, set up the digital signature and take the director through the bank onboarding.' },
    ],
    deliverables: [
      'Registered LLP with charter, founding decision and BIN',
      'Appointed director with IIN and electronic digital signature',
      'Open corporate bank account with online banking',
      'Registered address agreement',
      'A short note on your tax regime and first filing deadlines',
    ],
    faq: [
      {
        q: 'Can a foreigner open an LLP in Kazakhstan and own 100%?',
        a: 'Yes. Foreign individuals and companies can hold 100% of a Kazakh LLP in most sectors. Restrictions apply in a few areas such as media, telecoms and subsoil use.',
      },
      {
        q: 'Can I register an LLP remotely by power of attorney?',
        a: 'It depends on who the founder is. A foreign company can act through a representative under a power of attorney, so its owners need not travel for registration. An individual foreign founder cannot avoid a visit: they need business-immigrant status (a C5 visa or, for EAEU citizens, a business-immigrant temporary residence permit) and an IIN.',
      },
      {
        q: 'Does a foreign founder need a C5 visa?',
        a: 'As a rule, yes, if the founder is an individual from outside the Eurasian Economic Union. EAEU citizens apply for a business-immigrant residence permit instead. A foreign company as founder does not need a visa, but its director in Kazakhstan does need a migration basis.',
      },
      {
        q: 'Can a foreigner be the director of a Kazakh LLP?',
        a: 'Yes. A foreign director, as a rule, needs a work permit or a suitable status. Since 31 August 2025 no permit is required for the first head of an LLP whose sole participant is a foreign legal entity (Government Resolution No. 635). We check this for your case.',
      },
      {
        q: 'Is there a minimum share capital?',
        a: 'For small businesses there is no meaningful minimum. In practice we set the capital at a level the bank and partners will take seriously, and the founder must actually pay it in within the period set by law.',
      },
      {
        q: 'How long does company formation in Kazakhstan take?',
        a: 'State registration usually takes one to three business days after filing. With apostilles, the founder’s visa or permit, IIN and a bank account, the full path usually takes three to six weeks.',
      },
    ],
    related: ['register-company-in-kazakhstan-as-foreigner', 'llp-vs-aifc-vs-astana-hub'],
    card:
      'LLP with foreign shareholders or a branch: documents, founder visa, IIN, bank account and tax set-up under the 2026 rules.',
  },

  // ---------------------------------------------------------------------------
  {
    slug: 'aifc-company-registration',
    lang: 'en',
    alt: 'aifc-company-registration',
    name: 'AIFC company registration',
    title: 'AIFC Company Registration: Private Company in the AIFC',
    description:
      'AIFC company registration for foreign founders: English common law, AIFC Court, tax exemptions for financial services, staff visas and bank accounts. From USD 3,000.',
    h1: 'AIFC company registration for foreign founders',
    lead:
      'An AIFC private company is a Kazakh-registered company that lives under the separate legal system of the Astana International Financial Centre, based on English common law, with its own court and registrar. It works well for holding companies, joint ventures and financial businesses. Its tax exemptions are real but narrow: they apply to specified financial and ancillary services, not to every business.',
    forWhom: [
      'Foreign investors setting up a holding company for Kazakh or Central Asian assets',
      'Partners who want a shareholders’ agreement and charter under English-law principles',
      'Fund managers, fintech companies and other financial businesses',
      'Groups that need an AIFC company above a Kazakh operating LLP',
    ],
    blocks: [
      {
        h: 'What an AIFC company is',
        p: [
          'The AIFC has its own body of company law, written in English and based on English common law principles. Companies are registered by the AIFC Registrar of Companies. Disputes can go to the AIFC Court or the AIFC International Arbitration Centre, both staffed by judges and arbitrators from common law jurisdictions.',
          'For a foreign investor this means familiar documents: articles of association, shareholder resolutions and share classes that work the way they would in London. That is the main reason clients choose the AIFC for holding companies and joint ventures, even when the tax exemptions do not apply to them.',
        ],
      },
      {
        h: 'AIFC tax benefits: what they cover and what they don’t',
        p: [
          'The Constitutional Statute on the AIFC (Article 6) and the Tax Code exempt AIFC participants from corporate income tax on income from certain financial services and ancillary services until 1 January 2066. Ancillary services (legal, audit, accounting and consulting) are exempt only on income received from AIFC bodies and AIFC participants. There are further exemptions for investment funds, for securities listed on the AIX exchange, for dividends and capital gains on shares in AIFC participants, and for income tax of foreign employees, each with its own conditions.',
          'Everything else is taxed under the general Kazakh rules. An AIFC company that trades goods or sells IT services pays 20% corporate income tax and, above the threshold, 16% VAT like any LLP. Claiming the exemption also requires separate accounting for exempt and taxable income. We tell clients this at the start, because a lot of marketing about the AIFC suggests a general tax holiday that does not exist.',
        ],
      },
      {
        h: 'When an AIFC company makes sense',
        list: [
          'A holding company owning a Kazakh LLP or assets in the region',
          'A joint venture where the partners want English-law style documents and the AIFC Court',
          'Licensed financial activity: asset management, fintech, investment funds',
          'Legal, accounting or consulting firms serving AIFC bodies and participants (the exemption covers only that income)',
          'Founders who need visas for foreign staff without work permits',
        ],
      },
      {
        h: 'Visas and staff',
        p: [
          'Foreign founders do not need a Kazakh visa to incorporate an AIFC company. AIFC participants are exempt from work permits for foreign employees, and the AIFC Expat Centre can issue work visas for up to five years. AIFC also has an investor visa route. We arrange these applications together with the incorporation.',
        ],
      },
      {
        h: 'Bank account and ongoing obligations',
        p: [
          'An AIFC company opens accounts in Kazakh banks the same way an LLP does, but compliance teams look harder at the ownership chain and the source of funds. We prepare that package before the application so the questions come once, not three times.',
          'After incorporation the company keeps a registered address in the AIFC, files an annual return and accounts with the Registrar, keeps its registers of shareholders and beneficial owners up to date, and files Kazakh tax returns like any other Kazakh taxpayer.',
        ],
      },
      {
        h: 'Indicative fees',
        p: ['AIFC private company registration usually takes 10 to 20 business days. The AIFC registration fee is paid separately, per AIFC tariffs.', PRICE_NOTE],
        table: {
          head: ['Service', 'Indicative fee, USD'],
          rows: [
            ['AIFC private company (AIFC registration fee separately)', 'from $3,000'],
            ['Turnkey AIFC package: company, bank account, AIFC address for 12 months', 'from $3,950'],
            ['Corporate bank account for an AIFC company', 'from $750'],
            ['Registered address in the AIFC, 12 months', 'from $750'],
            ['AIFC holding company plus Almaty LLP', 'from $4,000'],
          ],
        },
      },
    ],
    steps: [
      { t: 'Purpose and structure', d: 'We confirm that the AIFC fits your goal and whether any tax exemption actually applies.' },
      { t: 'Name and documents', d: 'We check the name, draft the articles and resolutions, and prepare beneficial owner and source of funds disclosures.' },
      { t: 'Filing with the Registrar', d: 'We file the application and answer the Registrar’s questions.' },
      { t: 'Tax registration and bank', d: 'The company receives its BIN; we prepare the bank compliance package and open the account.' },
      { t: 'Visas and annual cycle', d: 'We arrange staff visas and set up the annual return and tax calendar.' },
    ],
    deliverables: [
      'Incorporated AIFC private company with articles and resolutions',
      'Registers of shareholders, directors and beneficial owners',
      'BIN and Kazakh tax registration',
      'Opened bank account',
      'A written note on which AIFC tax exemptions apply to your income and which do not',
    ],
    faq: [
      {
        q: 'Does an AIFC company pay tax in Kazakhstan?',
        a: 'Yes, unless its income falls within a specific exemption. Income from qualifying financial services is exempt from corporate income tax until 1 January 2066, and ancillary services (legal, audit, accounting and consulting) are exempt only on income received from AIFC bodies and AIFC participants; other income is taxed at the general 20% rate.',
      },
      {
        q: 'Is an AIFC company good for an IT business?',
        a: 'Usually not for tax reasons, because IT services are not covered by the AIFC exemptions. IT companies more often use an LLP with Astana Hub participation, sometimes under an AIFC holding company.',
      },
      {
        q: 'Do I need to visit Kazakhstan to register an AIFC company?',
        a: 'No, incorporation can be done remotely and founders do not need a visa for it. Opening the bank account usually requires the director to meet the bank at some point.',
      },
      {
        q: 'How much does AIFC company registration cost?',
        a: 'Our fee starts at USD 3,000; the AIFC registration fee is paid separately, per AIFC tariffs. A bank account and AIFC registered address are extra, or included in the turnkey package from USD 3,950.',
      },
      {
        q: 'Can an AIFC company own a Kazakh LLP?',
        a: 'Yes. This is a common structure: the AIFC company holds the shares and the shareholder agreements, and the LLP runs the business, hires staff and holds operating licences.',
      },
      {
        q: 'Which law governs disputes in an AIFC company?',
        a: 'AIFC acts based on English common law govern the company’s internal affairs. Disputes can go to the AIFC Court or the AIFC International Arbitration Centre.',
      },
    ],
    related: ['llp-vs-aifc-vs-astana-hub'],
    card:
      'Private company in the AIFC: English-law documents, AIFC Court, narrow tax exemptions explained honestly, visas for staff.',
  },

  // ---------------------------------------------------------------------------
  {
    slug: 'residence-permit-kazakhstan',
    lang: 'en',
    alt: 'residence-permit-kazakhstan',
    name: 'Residence permit, C5 visa, IIN, bank account',
    title: 'Kazakhstan Residence Permit for Investors, C5 Visa, IIN, Bank',
    description:
      'Kazakhstan residence permit for investors and founders: C5 business visa, business-immigrant permit, investor route, IIN and a bank account for non-residents.',
    h1: 'Kazakhstan residence permit for investors and business founders',
    lead:
      'A foreigner who wants to run a business in Kazakhstan needs a migration status that matches what they actually do here. For most founders that is a C5 business-immigrant visa or a business-immigrant temporary residence permit. Investors who put from USD 300,000 into the charter capital of Kazakh companies or into securities can apply for an investor visa; we check the exact threshold and conditions on the date of application. A residence permit is a separate status with its own requirements. Everyone also needs an IIN, and usually a local bank account.',
    forWhom: [
      'Founders and co-owners of a Kazakh LLP',
      'Foreign directors and key staff of Kazakh companies',
      'Investors considering the investor residence route',
      'Non-residents who need an IIN or a bank account in Kazakhstan',
    ],
    blocks: [
      {
        h: 'Which status you actually need',
        p: [
          'People often ask for a “residence permit” when what they need first is a visa. The order matters. A C5 visa is a business-immigrant visa for nationals of countries that need a visa or that have no relevant visa-free agreement. A temporary residence permit is the status for business immigrants from visa-free countries, including citizens of the Eurasian Economic Union. A permanent residence permit is a separate, longer-term status with its own requirements.',
          'Migration policy is changing during 2026. A presidential decree of April 2026 set a reform of the migration system, including the investor route, with implementation due by the end of 2026. We check the current rules at the time of each application rather than relying on last year’s practice.',
        ],
      },
      {
        h: 'C5 visa and business-immigrant permit for founders',
        p: [
          'A business immigrant must register a company in Kazakhstan, or join an existing one, within a set period after entry, and must contribute the charter capital. The application usually includes a business plan and the company documents. If the founder does not set up or join a company in time, the status is at risk.',
          'We plan the visa and the company registration together. Doing them in the wrong order is the most common reason founders lose weeks.',
        ],
      },
      {
        h: 'Kazakhstan residence permit for investors',
        p: [
          'Foreign investors who put from USD 300,000 into the charter capital of Kazakh companies or into securities can apply for an investor visa; we check the exact threshold and conditions on the date of application, before you transfer money. The investor visa is a visa, not a residence permit: temporary or permanent residence is a separate status with its own grounds and requirements.',
          'The AIFC runs its own investor visa programme for those investing through the AIFC. It can be the faster route if your structure already includes an AIFC company.',
        ],
      },
      {
        h: 'IIN for foreigners',
        p: [
          'An individual identification number (IIN) is the tax and personal ID number that every Kazakh system uses. Without it you cannot be a director, open a bank account, sign with a digital signature or file anything with the state. Foreigners can get an IIN as non-residents. As a rule, the IIN is issued at an in-person visit, usually within 1 to 5 business days. Since November 2026 there is a pilot for online issue through QazETA, and whether a particular Kazakh consulate issues IINs is something we confirm case by case.',
        ],
      },
      {
        h: 'Open a bank account in Kazakhstan as a non-resident',
        p: [
          'Kazakh banks open accounts for non-resident individuals and for companies with foreign owners, but each bank sets its own compliance rules. Expect to provide a passport, IIN, proof of address and an explanation of where your money comes from and what the account is for. For a company the bank also wants the charter, the ownership chain up to the beneficial owners and a description of the business. In practice the bank wants to meet the account holder or director in person.',
          'We choose the bank based on your citizenship, currencies and business, prepare the compliance package and come to the meeting. The bank makes the final decision, and we say so upfront.',
        ],
      },
      {
        h: 'Indicative fees',
        p: [PRICE_NOTE],
        table: {
          head: ['Service', 'Indicative fee, USD'],
          rows: [
            ['C5 business visa', 'from $1,200'],
            ['Temporary or permanent residence permit', 'from $500'],
            ['IIN for a foreign individual', 'from $200'],
            ['Corporate bank account in Kazakhstan', 'from $500'],
            ['Turnkey LLP package: LLP, IIN, bank account, registered address', 'from $2,100'],
          ],
        },
      },
    ],
    steps: [
      { t: 'Choose the route', d: 'We look at your citizenship, plans and investment and pick the status that fits.' },
      { t: 'Documents', d: 'We give you the list, check passports and foreign documents, and arrange translations.' },
      { t: 'Company and visa', d: 'Where needed we register the company and file the visa or permit application in the right order.' },
      { t: 'IIN and bank', d: 'We obtain your IIN and take you through bank onboarding.' },
      { t: 'Renewals', d: 'We track expiry dates and prepare extensions or the move to a longer status.' },
    ],
    deliverables: [
      'A written plan of the migration route for each person',
      'Visa or residence permit application filed and followed through',
      'IIN for each foreigner involved',
      'Personal or corporate bank account',
      'A reminder schedule for renewals and reporting',
    ],
    faq: [
      {
        q: 'Can I get a residence permit in Kazakhstan by opening a company?',
        a: 'Yes, that is the business-immigrant route. You obtain a C5 visa or a business-immigrant temporary residence permit and register or join a company within the required period. A permanent residence permit has separate conditions.',
      },
      {
        q: 'How much do I need to invest for a Kazakhstan investor visa?',
        a: 'From USD 300,000 into the charter capital of Kazakh companies or into securities; we check the exact threshold and conditions on the date of application. The investor visa and a residence permit are separate statuses, each with its own requirements.',
      },
      {
        q: 'Can a foreigner get an IIN without a residence permit?',
        a: 'Yes. Non-residents can obtain an IIN with a passport and a notarised translation. As a rule, the IIN is issued at an in-person visit, usually within 1 to 5 business days. Since November 2026 there is a pilot for online issue through QazETA, and whether a particular Kazakh consulate issues IINs is something we confirm case by case.',
      },
      {
        q: 'Can a non-resident open a bank account in Kazakhstan?',
        a: 'Yes, but each bank decides case by case. You need an IIN, a passport and a clear explanation of the account’s purpose and source of funds, and the bank will usually want to meet you in person.',
      },
      {
        q: 'Does a director of a Kazakh LLP need a residence permit?',
        a: 'A foreign director, as a rule, needs a work permit or a suitable status. Since 31 August 2025 no permit is required for the first head of an LLP whose sole participant is a foreign legal entity (Government Resolution No. 635). We check this for your case.',
      },
      {
        q: 'Do AIFC companies have easier visa rules?',
        a: 'Yes. AIFC participants are exempt from work permits for foreign staff, and the AIFC Expat Centre can issue work visas for up to five years.',
      },
    ],
    related: ['register-company-in-kazakhstan-as-foreigner'],
    card:
      'C5 business visa, business-immigrant permit, investor residence permit, IIN and bank accounts for founders and investors.',
  },

  // ---------------------------------------------------------------------------
  {
    slug: 'us-tax',
    lang: 'en',
    alt: 'us-tax',
    name: 'US tax for foreign owners',
    title: 'US Tax Returns for Foreign-Owned Companies: Prepared and Filed',
    description:
      'We prepare and file US tax returns for foreign-owned companies and non-residents: Forms 1120, 1065, pro forma 1120 with 5472, 1040-NR, FBAR, via IRS e-file.',
    h1: 'US tax returns for foreign-owned US companies and non-residents, prepared and filed',
    lead:
      'A US company owned by a foreigner has US filing duties even when it owes no US tax. A single-member LLC with a foreign owner files a pro forma Form 1120 with Form 5472 every year in which it had dealings with its owner, and missing it costs USD 25,000 per form. We prepare and file these forms, Form 1040-NR when the owner has US-taxable income and FBAR where it applies, and we answer IRS inquiries on the returns we prepared. We work with a partner in the US: a tax preparer registered with the California Tax Education Council (CTEC) and an authorized IRS e-file provider.',
    forWhom: [
      'Foreign owners of single-member US LLCs',
      'Founders of Delaware corporations with foreign shareholders',
      'Kazakh tax residents with US companies who need both sides to match',
      'Owners who missed past filings or received an IRS penalty notice',
    ],
    blocks: [
      {
        h: 'We prepare and file your US returns',
        p: [
          'You sign; we file through IRS e-file wherever the IRS allows it (FBAR goes through FinCEN’s BSA E-Filing system). The exception is the pro forma Form 1120 with Form 5472 for a foreign-owned LLC and its Form 7004: the IRS does not accept them electronically, so we send them by fax or mail to Ogden and keep the confirmation. We answer IRS inquiries on the returns we prepared and signed.',
        ],
        list: [
          'Form 1120 for a C-Corporation, with Form 5472 at 25% foreign ownership',
          'Form 1120-S for an S-Corporation (no non-resident shareholders allowed)',
          'Form 1065 and K-1s for a multi-member LLC',
          'Pro forma 1120 with Form 5472 for a foreign-owned LLC',
          'Form 7004 extensions',
          'Form 1040-NR for non-resident individuals',
          'Forms 1099 and 1042-S',
          'FBAR (FinCEN Form 114) and Form 8938',
          'State annual reports and franchise tax',
        ],
      },
      {
        h: 'Form 5472 and pro forma 1120 for a foreign-owned LLC',
        p: [
          'A single-member LLC owned by a foreign person is treated as a corporation for this one purpose. It must file Form 5472 attached to a pro forma Form 1120 for every year in which it had a reportable transaction with its owner or another related party. Contributions of capital, distributions, loans and the owner paying company expenses all count, so most LLCs have to file even with no income.',
          'For a calendar-year company the return is due on 15 April. Form 7004 extends it by six months. They cannot be e-filed: the IRS instructions direct them to a dedicated fax number or a mailing address in Ogden, Utah.',
          'The penalty for not filing, or filing an incomplete form, is USD 25,000 per form. If the failure continues more than 90 days after the IRS notifies you, a further USD 25,000 applies for each 30-day period (Instructions for Form 5472, Rev. December 2024). Until the form is filed, the statute of limitations for the related tax years stays open (26 U.S.C. § 6501(c)(8)).',
        ],
      },
      {
        h: 'Do you owe US income tax as a non-resident',
        p: [
          'Usually not, if all the work is done outside the United States. A non-resident pays US income tax on income effectively connected with a US trade or business and on certain US-source passive income. Services you perform physically in Kazakhstan are foreign-source income, even when the client and the bank account are in the US.',
          'This changes if you work while in the US, have a US office, US employees or someone who concludes contracts for you there. Then the owner may need to file Form 1040-NR, due 15 April if there were US wages subject to withholding and 15 June otherwise. The US–Kazakhstan income tax treaty can limit US tax on business profits to income attributable to a permanent establishment in the US.',
        ],
      },
      {
        h: 'Corporations with foreign shareholders',
        p: [
          'A Delaware C-Corporation files Form 1120 and pays federal tax at 21% on its profits, plus state taxes and Delaware franchise tax. If a foreign person owns at least 25%, the corporation also files Form 5472 for transactions with that shareholder. We prepare the federal return and coordinate state filings.',
        ],
      },
      {
        h: 'FBAR, Form 8938 and other reports',
        p: [
          'FBAR (FinCEN Form 114) applies to US persons, and a US LLC counts as one even when it is disregarded for income tax. If the company has accounts outside the US with a combined balance above USD 10,000 at any time in the year, it files an FBAR, due 15 April with an automatic extension to 15 October. Form 8938 has its own thresholds and applies mainly to US individuals and certain domestic entities.',
          'Beneficial ownership (BOI) reporting to FinCEN no longer applies to companies formed in the US: a final rule effective in August 2026 limits it to foreign companies registered to do business in the US.',
        ],
      },
      {
        h: 'IRS letters and penalties',
        p: [
          'Most IRS letters we see for foreign-owned LLCs are USD 25,000 penalty notices for a late Form 5472. First-time abatement works only in narrow cases, if it applies at all; for the Form 5472 penalty we usually rely on reasonable cause: what happened, why, and what you did once you found out. A well-documented reply, sent on time, gives the best chance. Where the notice concerns a return we prepared and signed, we answer the IRS ourselves. If the matter goes to IRS Appeals or Collection, a professional with unlimited representation rights before the IRS (an enrolled agent, CPA or tax attorney) whom we work with takes it on.',
          'The first contact from the IRS is a letter by post. Do not trust calls or messages in the name of the IRS that were not preceded by a letter.',
          'For past years that were never filed, it is better to send the returns before the IRS writes to you, with a reasonable cause statement attached.',
        ],
      },
      {
        h: 'The Kazakh side, and indicative fees',
        p: [
          'If you are a Kazakh tax resident, your US company is also a question for the Kazakh controlled foreign company rules and currency control. Our Kazakh tax team works on the same file, so the US and Kazakh positions match.',
          PRICE_NOTE,
        ],
        table: {
          head: ['Service', 'Indicative fee, USD'],
          rows: [
            ['Pro forma Form 1120 and Form 5472, per year', 'from $400'],
            ['Late years with reasonable cause statement, per year', 'from $600'],
            ['Form 1120 for a C-Corporation, per year', 'from $1,200'],
            ['Form 1040-NR, per year', 'from $400'],
            ['FBAR and Form 8938, per year', 'from $200'],
            ['Reply to an IRS notice, including penalty relief request', 'from $500'],
            ['W-8BEN, W-8BEN-E or W-9 for platforms and clients', 'from $100'],
            ['Written US tax memo on a specific question', 'from $1,500'],
          ],
        },
      },
    ],
    steps: [
      { t: 'Facts', d: 'We collect formation documents, EIN letter, bank statements and a list of dealings between you and the company.' },
      { t: 'Analysis', d: 'We confirm which forms apply, whether there is US-taxable income and how the treaty applies.' },
      { t: 'Preparation', d: 'We prepare the returns and statements and send them for your review and signature.' },
      { t: 'Filing', d: 'We file through IRS e-file, and send the pro forma 1120 with Form 5472 and its Form 7004 by fax or mail. You get the IRS acknowledgement or the fax confirmation.' },
      { t: 'Calendar', d: 'We give you next year’s deadlines for the US and, where relevant, Kazakhstan.' },
    ],
    deliverables: [
      'Filed returns and IRS confirmations (e-file acknowledgement or fax transmission confirmation)',
      'Copies of everything filed, for your records',
      'A reply to the IRS with supporting documents, where there is a notice',
      'A short memo on your US tax position and treaty points',
      'A US and Kazakhstan compliance calendar',
    ],
    faq: [
      {
        q: 'Do I need to file Form 5472 if my LLC had no income?',
        a: 'Yes, in most cases. The filing depends on transactions with the owner, not on income. Putting money into the company or taking it out is a reportable transaction.',
      },
      {
        q: 'What is the penalty for not filing Form 5472?',
        a: 'USD 25,000 per form per year, plus another USD 25,000 for each 30 days the failure continues more than 90 days after an IRS notice. The penalty can be challenged on reasonable cause grounds; first-time abatement applies only in narrow cases, if at all.',
      },
      {
        q: 'Does a non-resident pay US tax when working from Kazakhstan?',
        a: 'As a rule, no. Services performed outside the US are foreign-source income, and without a US trade or business there is no US income tax. Working while physically in the US or having a US office changes this.',
      },
      {
        q: 'Do I need to file Form 1040-NR?',
        a: 'Only if you have US-taxable income, for example income effectively connected with a US trade or business. Owning a US LLC that earns only from work done abroad usually does not trigger a 1040-NR.',
      },
      {
        q: 'I received an IRS penalty letter for Form 5472. What should I do?',
        a: 'Do not ignore it and do not pay before reading it closely. Note the deadline on the letter, gather the facts about why the form was late, and file a reasonable cause request. We review the letter and prepare the reply, and answer the IRS ourselves where the return was one we prepared. If the matter goes to Appeals or Collection, an enrolled agent, CPA or tax attorney whom we work with takes it on.',
      },
      {
        q: 'Does my US LLC need to report to FinCEN about beneficial owners?',
        a: 'No, not if it was formed in the US. Since the FinCEN final rule of August 2026, BOI reporting applies only to foreign companies registered to do business in the US.',
      },
      {
        q: 'Do I also need to report my US company in Kazakhstan?',
        a: 'It depends on the state and the form of the company. The US as a whole is on the list of countries whose companies are not treated as CFCs, but Wyoming is on the list of preferential tax jurisdictions, and for a company with no entity-level tax (a single-member LLC) the country exception may not work. So we check your structure, and if there is a CFC, we file the CFC participation notice by 31 March. Currency control may require its own notices.',
      },
    ],
    related: [],
    card:
      'We prepare and file US returns for foreign owners: pro forma 1120 and Form 5472, 1120, 1065, 1040-NR, FBAR, plus IRS penalty letters.',
  },
];

// =============================================================================

export const articlesEn: Article[] = [
  {
    slug: 'register-company-in-kazakhstan-as-foreigner',
    lang: 'en',
    alt: 'kak-inostrancu-otkryt-too-v-kazakhstane',
    title: 'How to Register a Company in Kazakhstan as a Foreigner (2026)',
    description:
      'How to register a company in Kazakhstan as a foreigner in 2026: LLP or branch, founder documents, C5 visa, director, IIN, bank account, taxes and timeline.',
    h1: 'How to register a company in Kazakhstan as a foreigner',
    published: '2026-12-01',
    updated: '2026-12-01',
    author: 'tair',
    category: 'Doing business in Kazakhstan',
    summary: [
      'A foreigner can register a company in Kazakhstan and own 100% of it in most sectors. The usual vehicle is a limited liability partnership (LLP).',
      'State registration usually takes one to three business days after filing. Plan for three to six weeks in total, because foreign documents, the founder’s visa or permit, the IIN and the bank account take longer than the filing.',
      'An individual foreign founder needs business-immigrant status: a C5 visa or, for EAEU citizens, a business-immigrant temporary residence permit. A foreign company as founder does not, and can register remotely by power of attorney.',
      'Since 1 January 2026 a new Tax Code applies: corporate income tax stays at 20%, VAT is 16%, and incentive rules were rewritten.',
    ],
    blocks: [
      {
        h: 'Start with the question of who will own the company',
        p: [
          'I have been setting up Kazakh companies for foreign shareholders since 2017, and most delays I see come from one early mistake: the client starts with the registration and only later asks who should own the company and who will run it. In Kazakhstan these choices drive everything else, from the visa you need to what the bank will ask.',
          'There are two basic options. Either a foreign company becomes the shareholder, or a foreign individual does. If a company is the founder, nobody needs a Kazakh visa for the registration itself, and the company can act through a representative under a power of attorney. If an individual is the founder, that person usually needs a business-immigrant status before or at the same time as the registration.',
          'One rule surprises people. Under the Kazakh LLP law, a partnership cannot have as its sole participant another company that itself has only one owner. If your holding company has a single shareholder and you want it to own 100% of the Kazakh LLP, we need to look at the chain and sometimes add a second participant or change the holding level.',
        ],
      },
      {
        h: 'LLP, branch or representative office',
        p: [
          'For an operating business, the limited liability partnership (LLP, in Russian TOO) is the standard choice. It is a separate legal entity, the participants’ liability is limited to their contributions, and it can hire staff, sign contracts, hold licences and apply for Astana Hub participation. A foreign company or individual can be its only participant in most sectors.',
          'A branch is a registered division of the foreign company, not a separate entity. It works under the parent’s power of attorney and is taxed as a permanent establishment, and the parent answers for its debts. Contractors on a single project and groups that want one set of books sometimes prefer it.',
          'A representative office cannot earn income. It is for liaison, marketing and supporting the parent. If you plan to invoice Kazakh customers, you need an LLP or a branch.',
          'If you also want English-law documents, a holding company in the Astana International Financial Centre (AIFC) on top of the LLP is a common addition. We compare these options in a separate article on LLP, AIFC and Astana Hub.',
        ],
      },
      {
        h: 'Documents a foreign shareholder needs',
        p: [
          'For a corporate shareholder we need a recent extract from the commercial register and the charter documents, with an apostille or consular legalisation, and a notarised translation into Kazakh and Russian. We also need the decision of the foreign company to set up the LLP and a power of attorney for whoever signs on its behalf.',
          'For an individual shareholder we need the passport with a notarised translation and the migration document that allows business activity in Kazakhstan.',
          'Collecting and apostilling documents abroad is often the slowest step, sometimes two to three weeks. We send the exact list at the start so this runs in parallel with the visa and the drafting.',
        ],
        list: [
          'Extract from the commercial register (corporate founder), apostilled and translated',
          'Charter or articles of the foreign company, apostilled and translated',
          'Decision to establish the LLP and appoint the director',
          'Power of attorney for the representative in Kazakhstan',
          'Passport of each individual founder and of the director, with translation',
          'Information on beneficial owners for the registration form and the bank',
        ],
      },
      {
        h: 'Visas and permits for founders and directors',
        p: [
          'Most foreign nationals who come to Kazakhstan to do business apply for a C5 business-immigrant visa at a Kazakh consulate before entering. Citizens of the Eurasian Economic Union, such as Russia, Belarus, Kyrgyzstan and Armenia, do not need a visa, but they need a business-immigrant temporary residence permit, which is issued after arrival. In both cases the business immigrant must register a company or join one within a set period after entry and pay in the charter capital.',
          'The director is a separate question. A foreign director, as a rule, needs a work permit or a suitable status. Since 31 August 2025 no permit is required for the first head of an LLP whose sole participant is a foreign legal entity (Government Resolution No. 635). We check this for your case. A founder who is also the director can rely on business-immigrant status. Practice differs on a director who manages the company from abroad and only visits occasionally, and we look at each person’s case rather than give a general answer.',
          'Migration rules are being revised in 2026 under an April presidential decree, with changes to be implemented by the end of the year. Check the current procedure before you book flights. Our page on residence permits keeps up with these changes.',
        ],
      },
      {
        h: 'The registration itself',
        p: [
          'Once the documents are ready, we file the application with the registration authority. The company receives its business identification number (BIN) on registration; there is no separate tax registration step for the BIN. State registration usually takes one to three business days after filing; filings with foreign founders often go through a public service centre rather than the online portal, because the foreign documents have to be checked on paper.',
          'For small businesses there is no meaningful minimum charter capital. We still set the capital at a level the bank and future partners will take seriously, and the founders must pay it in within the period set by law.',
        ],
      },
      {
        h: 'IIN, digital signature and bank account',
        p: [
          'Every foreigner who will sign for the company needs an individual identification number (IIN). Non-residents can get one. As a rule, the IIN is issued at an in-person visit, usually within 1 to 5 business days. Since November 2026 there is a pilot for online issue through QazETA, and whether a particular Kazakh consulate issues IINs is something we confirm case by case. The director then obtains an electronic digital signature, which is needed for the state portals, tax filings and online banking.',
          'The bank account is where foreign-owned companies most often get stuck. Kazakh banks decide themselves and look closely at the ownership chain, the source of funds and the expected payment flows. Expect to provide the charter, the full ownership structure up to the beneficial owners, a short description of the business and the main counterparties. In practice the bank wants to meet the director in person. We pick a bank based on your currencies and countries and prepare the file before the meeting, which saves a lot of back and forth.',
        ],
      },
      {
        h: 'Taxes for a foreign-owned LLP in 2026',
        p: [
          'Kazakhstan has had a new Tax Code since 1 January 2026. For an LLP under the general regime the corporate income tax rate stays at 20%. VAT registration is required once turnover exceeds 10,000 monthly calculation indices, about KZT 43 million in 2026, and the standard VAT rate is now 16%. A simplified regime is available to some small businesses, but not to every activity or ownership structure.',
          'Payments to the foreign parent, such as dividends, royalties and service fees, can be subject to withholding tax and currency control formalities. If the parent is resident in a country with a tax treaty, a tax residence certificate often reduces the rate. If the owner is a Kazakh tax resident with foreign companies, the controlled foreign company rules come into play as well.',
          'IT companies should look at Astana Hub. Its participants can reduce corporate income tax on qualifying income to zero and get VAT and payroll relief until 1 January 2029, provided at least 90% of their income comes from priority IT activities.',
        ],
      },
      {
        h: 'Realistic timeline and budget',
        p: [
          'A realistic plan looks like this: one week for the structure and the document list, two to three weeks for apostilles and the founder’s visa running in parallel, one to three business days for state registration, and another one to two weeks for the IIN, signature and bank account. Three to six weeks from start to a working company is normal.',
          'Our fee for an LLP with a foreign founder in Almaty starts at USD 1,500. The turnkey package with IIN, bank account and a registered address for a year starts at USD 2,100. Government fees, translations and apostilles abroad are extra. If you tell us who the owners are and what the company will do, we can give you an exact plan and price after a short call.',
        ],
      },
    ],
    faq: [
      {
        q: 'Can a foreigner open a company in Kazakhstan?',
        a: 'Yes. Foreign individuals and companies can register an LLP and own up to 100% of it in most sectors. A few sectors, such as media, telecoms and subsoil use, have limits or need approvals.',
      },
      {
        q: 'Can I register a company in Kazakhstan without visiting?',
        a: 'If the founder is a foreign company, yes, through a representative under a power of attorney. An individual foreign founder cannot avoid a visit: they need business-immigrant status (a C5 visa or, for EAEU citizens, a business-immigrant temporary residence permit) and an IIN.',
      },
      {
        q: 'Do I need a residence permit to own a Kazakh company?',
        a: 'Not to own shares through a foreign company. An individual who comes to Kazakhstan to run their business needs a business-immigrant status: a C5 visa or, for EAEU citizens, a temporary residence permit.',
      },
      {
        q: 'How long does it take to register a company in Kazakhstan?',
        a: 'State registration usually takes one to three business days after filing. With apostilles, the founder’s visa or permit, IIN and bank account, the full path usually takes three to six weeks.',
      },
      {
        q: 'What taxes does a Kazakh LLP pay?',
        a: 'Under the general regime, 20% corporate income tax and, once turnover exceeds 10,000 MCI, 16% VAT, plus payroll taxes for staff. Small businesses may qualify for a simplified regime, and IT companies may qualify for Astana Hub relief.',
      },
      {
        q: 'Can a foreigner be the director of a Kazakh LLP?',
        a: 'Yes. A foreign director, as a rule, needs a work permit or a suitable status. Since 31 August 2025 no permit is required for the first head of an LLP whose sole participant is a foreign legal entity (Government Resolution No. 635). We check this for your case.',
      },
    ],
    services: ['company-registration-kazakhstan', 'residence-permit-kazakhstan', 'foreign-companies-kazakhstan'],
    card:
      'Step by step for 2026: choosing LLP or branch, founder documents, C5 visa, director, IIN, bank account and taxes.',
  },

  // ---------------------------------------------------------------------------
  {
    slug: 'llp-vs-aifc-vs-astana-hub',
    lang: 'en',
    alt: 'too-mfca-ili-astana-hub',
    title: 'LLP vs AIFC vs Astana Hub: Which Suits a Foreign Investor',
    description:
      'LLP, AIFC company or Astana Hub? A 2026 comparison for foreign investors in Kazakhstan: law, taxes, visas, banking, costs and which structure fits which business.',
    h1: 'LLP, AIFC company or Astana Hub: which structure to choose in Kazakhstan',
    published: '2026-12-01',
    updated: '2026-12-01',
    author: 'tair',
    category: 'Doing business in Kazakhstan',
    summary: [
      'An LLP is the default for an operating business in Kazakhstan: it hires staff, trades and pays 20% corporate income tax and 16% VAT under the 2026 Tax Code.',
      'An AIFC company gives you English-law style documents and the AIFC Court. Its tax exemptions, until 1 January 2066, apply only to specific financial services, and ancillary services (legal, audit, accounting and consulting) are exempt only on income received from AIFC bodies and AIFC participants.',
      'Astana Hub is not a type of company but a status for IT businesses. It gives corporate income tax, VAT and payroll relief until 1 January 2029 if at least 90% of income comes from priority IT activities.',
      'Many foreign groups combine them: an AIFC holding company above a Kazakh LLP, with the LLP joining Astana Hub if it is an IT business.',
    ],
    blocks: [
      {
        h: 'Three different things, often compared as if they were one',
        p: [
          'Clients usually ask “LLP, AIFC or Astana Hub?” as if these were three competing company types. They are not. An LLP is a legal form under ordinary Kazakh law. An AIFC private company is a legal form under the separate legal system of the Astana International Financial Centre. Astana Hub is a status that a Kazakh legal entity can obtain if it works in IT, and it brings a tax regime with it.',
          'So the real questions are two. Which law do you want your company and your shareholder relations to live under? And does your business qualify for a special tax regime? Once you separate these, the choice is usually clear.',
        ],
      },
      {
        h: 'Side-by-side comparison',
        table: {
          head: ['Question', 'LLP / AIFC company / Astana Hub'],
          rows: [
            ['What it is', 'Kazakh legal entity / company under AIFC law / tax and support status for IT companies'],
            ['Governing law', 'Kazakh civil law / AIFC acts based on English common law / follows the legal form of the company'],
            ['Disputes', 'Kazakh courts or arbitration / AIFC Court or AIFC IAC / as for the underlying company'],
            ['Corporate income tax', '20% / exempt only for qualifying financial services, and for ancillary services only on income from AIFC bodies and participants, until 2066 / 100% reduction on qualifying IT income until 2029'],
            ['VAT', '16% above the threshold / general rules except specific exemptions / exemptions on qualifying sales and imports'],
            ['Foreign staff', 'Work permits or business-immigrant status / no work permits, visas up to 5 years / simplified rules for hiring foreign specialists, scope checked at the hiring date'],
            ['Typical use', 'Operating business / holding, joint venture, finance / software, IT services, product companies'],
            ['Our fee, USD', 'from $1,500 / from $3,000, AIFC fee separately per AIFC tariffs / from $1,000'],
          ],
        },
      },
      {
        h: 'The LLP: the default for doing business in Kazakhstan',
        p: [
          'If you plan to sell to Kazakh customers, hire staff and sign local contracts, you need an operating company here, and that is almost always an LLP. It is the form that banks, state bodies and counterparties know best, and every local accountant can run its books.',
          'Under the new Tax Code in force since 1 January 2026, an LLP pays 20% corporate income tax under the general regime. VAT registration starts once turnover exceeds 10,000 monthly calculation indices, roughly KZT 43 million in 2026, and the standard rate is 16%. Some small businesses can use a simplified regime instead.',
          'The weak points of an LLP for foreign investors are corporate rather than tax. Kazakh corporate law gives less room than English law for share classes, drag and tag provisions and detailed investor protections. Shareholder agreements are possible but less tested. That is the gap the AIFC fills.',
        ],
      },
      {
        h: 'The AIFC company: English-law documents and a narrow tax regime',
        p: [
          'An AIFC private company is registered by the AIFC Registrar of Companies, keeps its documents in English and is governed by AIFC acts based on English common law. Disputes go to the AIFC Court or the AIFC International Arbitration Centre. For a foreign investor or a joint venture this is often the deciding factor: the articles and the shareholders’ agreement work the way lawyers in London or Singapore expect.',
          'The tax exemptions are narrower than many websites suggest. Under Article 6 of the Constitutional Statute on the AIFC and the Tax Code, AIFC participants are exempt from corporate income tax until 1 January 2066 on income from certain financial services and ancillary services, where ancillary services (legal, audit, accounting and consulting) are exempt only on income received from AIFC bodies and AIFC participants. There are also exemptions for funds, for securities listed on the AIX, for dividends and gains on shares in AIFC participants, and for income tax of foreign employees, each with conditions. Income outside these categories is taxed like any Kazakh company’s, and the exempt income must be tracked separately.',
          'On the migration side, AIFC participants do not need work permits for foreign staff, and the AIFC Expat Centre issues work visas of up to five years. Founders can incorporate without a Kazakh visa.',
        ],
      },
      {
        h: 'Astana Hub: a tax regime for IT companies',
        p: [
          'Astana Hub is the international technology park for IT start-ups. A legal entity working in priority information and communication technology activities can apply to become a participant. The current rules were approved in December 2025 and amended in July 2026, and the tax relief now sits in the new Tax Code.',
          'The benefits are substantial: a 100% reduction of corporate income tax on qualifying income, VAT exemptions on certain sales and imports, and relief on individual income tax and social tax within Chapter 82 of the Tax Code; which employees it covers, we check. These tax benefits run until 1 January 2029. Participants also have simplified rules for hiring foreign specialists; we check the scope of that at the hiring date.',
          'The conditions matter as much as the benefits. At least 90% of the company’s annual income must come from priority IT activities (Tax Code, Article 17). Larger participants must submit an auditor-confirmed report on their income structure each year, and participants pay a membership fee. If the 90% test fails, the company loses the relief for that period. Note also that dividends paid to non-resident shareholders are not exempt.',
        ],
      },
      {
        h: 'Common combinations',
        p: [
          'For an IT company with foreign founders, a frequent structure is an LLP in Almaty or Astana with Astana Hub status, owned by an AIFC holding company. The LLP employs the team and receives the tax relief; the AIFC company holds the shares, carries the shareholders’ agreement and is where investors come in.',
          'For a trading or services business there is usually no tax reason for the AIFC, and an LLP owned directly by the foreign parent is simpler and cheaper. For a fund manager or fintech business, the AIFC is the starting point because of licensing and the financial services exemptions.',
          'If any of the owners are Kazakh tax residents, check how each layer is treated under the controlled foreign company rules. If there is a US parent or US owners, look also at US rules on foreign subsidiaries: a Kazakh tax break can increase tax at the US level.',
        ],
      },
      {
        h: 'How we would choose',
        p: [
          'We ask three questions. Where will the money be earned and the people work? Who are the investors and what documents will they want? Does the activity fit a regime: AIFC financial or ancillary services, or Astana Hub priority IT activities? The answers usually point to one of the combinations above.',
          'Our fees start from USD 1,500 for an LLP with a foreign founder, from USD 3,000 for an AIFC company (the AIFC registration fee is separate, per AIFC tariffs), from USD 1,000 for Astana Hub participation, and from USD 4,000 for an AIFC holding with an Almaty LLP. Government fees are extra. We are happy to look at your plan and tell you which option we would choose and why.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is an AIFC company tax-free?',
        a: 'No. Only income from specified financial services, ancillary services income from AIFC bodies and participants, and certain investment income is exempt until 1 January 2066. Other income is taxed at the general 20% corporate income tax rate.',
      },
      {
        q: 'Can a foreign-owned company join Astana Hub?',
        a: 'Yes, a Kazakh legal entity with foreign shareholders can apply if it works in priority IT activities. It must earn at least 90% of its income from those activities to keep the tax relief.',
      },
      {
        q: 'How long do Astana Hub tax benefits last?',
        a: 'Under the current Tax Code, the Astana Hub tax benefits run until 1 January 2029. Participant status itself continues, but new admission conditions apply from that date.',
      },
      {
        q: 'Should a foreign investor choose an LLP or an AIFC company?',
        a: 'For an operating business, usually an LLP. Choose an AIFC company when you need English-law shareholder documents, a holding or joint venture vehicle, or you carry on financial services.',
      },
      {
        q: 'Can an AIFC company own a Kazakh LLP?',
        a: 'Yes. An AIFC holding company over an LLP is one of the most common structures for foreign groups in Kazakhstan.',
      },
      {
        q: 'Do AIFC companies need work permits for foreign employees?',
        a: 'No. AIFC participants are exempt from work permits, and the AIFC Expat Centre issues work visas for up to five years.',
      },
    ],
    services: ['aifc-company-registration', 'company-registration-kazakhstan', 'foreign-companies-kazakhstan'],
    card:
      'A 2026 comparison of the LLP, the AIFC company and Astana Hub status: law, taxes, visas, costs and common combinations.',
  },
];
