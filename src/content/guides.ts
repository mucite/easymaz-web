import type { Lang } from '../i18n';

/**
 * The guides, and the only place their text lives.
 *
 * <p>Why these exist at all: the home page can rank for one cluster of searches and no more, and
 * the searches this business is uniquely able to answer are not "restaurant POS" — every vendor in
 * Addis competes for that — but the directive. "Directive 1142/2026", "electronic invoicing
 * Ethiopia", "sales register software accreditation": high intent, low competition, and answerable
 * here from the instrument itself rather than from a press summary of it.
 *
 * <p>Structured rather than authored as HTML or Markdown so that both languages are typed the same
 * way and neither can drift into markup the design does not cover. A block is a heading, a run of
 * paragraphs, or a list. That is the whole vocabulary, and it is enough for an explainer.
 *
 * <p>Every factual claim here is read off Directive No. 1142/2026 itself and carries its article
 * number. Nothing is a legal opinion and the page says so: the audience is a restaurant owner
 * deciding whether this concerns them yet, not a lawyer.
 */
export type Block =
  | { h: string }
  | { p: string[] }
  | { list: string[] };

export type GuideText = {
  /** The <title>, and the h1. Under about 60 characters so search does not truncate it. */
  title: string;
  /** The meta description. One sentence that answers the query, 150 characters or so. */
  description: string;
  /** The standfirst under the h1. Longer than the description and written to be read, not scanned. */
  standfirst: string;
  blocks: Block[];
};

export type Guide = {
  slug: string;
  /**
   * Draft guides stay out of the build entirely — no file, no sitemap entry, no link.
   *
   * <p>A stub published early is a thin page, and a handful of thin pages is how a small site
   * teaches a search engine that its pages are not worth crawling. Better to ship one that answers
   * its question completely.
   */
  published: boolean;
  /** ISO date, for the article schema and the byline. */
  updated: string;
  text: Record<Lang, GuideText>;
};

export const GUIDES: Guide[] = [
  {
    slug: 'directive-1142-2026',
    published: true,
    updated: '2026-09-09',
    text: {
      en: {
        title: 'Directive 1142/2026: what it asks of a restaurant',
        description:
          'What Ethiopia’s electronic invoicing directive requires of a café or restaurant, which parts are already in force, and what is still waiting on a schedule from the Authority.',
        standfirst:
          'The Ministry of Revenues issued Electronic Invoicing System Administration Directive No. 1142/2026 in June 2026. It is in force. What it does not yet carry is a date for cafés and restaurants, and that distinction is the whole of what an owner needs to understand right now.',
        blocks: [
          { h: 'What the directive is' },
          {
            p: [
              'The directive governs two things at once: how an electronic invoice is issued, registered and corrected, and who is allowed to sell the software that does it. Most of its length is about the second. A sales register system has to be accredited before a taxpayer may lawfully use it, and the conditions on the supplier run to security clearance, a performance guarantee and a checksum proving the code has not changed since it was approved.',
              'For a restaurant, that division matters. Most of the obligations the directive creates fall on whoever built the till, not on the business ringing sales into it. What falls on the business is narrower and more practical.',
            ],
          },
          { h: 'Who it applies to' },
          {
            p: [
              'Article 26 makes a compliant electronic sales register mandatory for every taxpayer who keeps books of accounts under the tax law. That is the test, and it is worth being precise about: it is not turnover, and it is not sector. A taxpayer below the books-of-accounts threshold is outside the mandate and may still adopt one voluntarily, which the same article permits in as many words.',
              'Annex 2 lists the sectors the Authority has in view. Restaurants and beverage service are both on it.',
            ],
          },
          { h: 'When it starts' },
          {
            p: [
              'This is the question every owner asks and the honest answer is that the directive does not contain one. Article 29 says implementation "shall be carried out in accordance with the schedule issued by the Authority", and that schedule has not been published for this sector. The Board is separately empowered to issue the timetable suppliers and taxpayers follow.',
              'So the directive is in force and the obligation is not yet switched on for cafés and restaurants. Anyone quoting a firm commencement date for the sector today is quoting something that has not been published.',
            ],
          },
          { h: 'What a compliant receipt has to carry' },
          {
            p: [
              'The conformity conditions in Article 4 are the part a restaurant meets daily. In practice they come down to a receipt that identifies the taxpayer properly and a system that can prove what it did:',
            ],
          },
          {
            list: [
              'The taxpayer’s own identifiers on the document: TIN, VAT registration where the business is registered, the fiscal slip number and the machine registration code.',
              'An audit log of the operations performed and who performed them, exportable for an inspection.',
              'Role-based access, so a waiter and a cashier are not the same account.',
              'Encrypted communication and a digital signature over what is transmitted.',
              'Geo-fencing where the point of sale is mobile.',
            ],
          },
          {
            p: [
              'VAT is a separate instrument and is unchanged by any of this. Fifteen per cent is set by the VAT Proclamation, it applies to VAT-registered businesses only, and it applied before this directive and applies now.',
            ],
          },
          { h: 'What happens when the line goes down' },
          {
            p: [
              'Article 22 is the one to read twice, because it is where a restaurant is most likely to fall out of compliance without noticing. The till may fall back to manual invoices while registration is unavailable. Every one of those invoices then has to be registered with the Authority within 72 hours of the connection returning, quoting its own number.',
              'Seventy-two hours is short, it runs from the moment the till can register again rather than from when the invoice was written, and nothing about it is automatic. A restaurant that writes twenty paper invoices during an outage owes twenty registrations, and the clock on all of them starts together.',
            ],
          },
          { h: 'What to do about it now' },
          {
            p: [
              'Nothing about the commencement date is in a restaurant’s control, and there is no advantage in acting before the Authority names one. What is worth doing is the part that takes time regardless: knowing your four identifiers and having them recorded correctly, keeping the records the directive expects you to be able to produce, and satisfying yourself that whoever supplies your till is going to be accredited when the day comes. A system that is not accredited is not one you may lawfully sell through, and that is the supplier’s problem to solve before it becomes yours.',
              'This is a summary written for restaurant owners, not legal advice. The directive is the authority on itself, and your accountant or the Ministry of Revenues is the authority on how it applies to your business.',
            ],
          },
        ],
      },
      am: {
        title: 'መመሪያ 1142/2026፦ ከምግብ ቤት ምን ይጠበቃል',
        description:
          'የኢትዮጵያ የኤሌክትሮኒክ ደረሰኝ መመሪያ ከካፌና ከምግብ ቤት ምን ይጠይቃል፣ የትኛው ክፍል አሁን በሥራ ላይ ነው፣ እና ምን ገና በባለስልጣኑ መርሐ ግብር ይጠብቃል።',
        standfirst:
          'የገቢዎች ሚኒስቴር የኤሌክትሮኒክ ደረሰኝ ሥርዓት አስተዳደር መመሪያ ቁጥር 1142/2026ን በሰኔ 2026 አውጥቷል። መመሪያው በሥራ ላይ ነው። ገና ያልያዘው ነገር ለካፌና ለምግብ ቤት የሚሆን ቀን ነው፤ ይህ ልዩነት ባለቤት አሁን ማወቅ ያለበት ዋናው ነጥብ ነው።',
        blocks: [
          { h: 'መመሪያው ምንድን ነው' },
          {
            p: [
              'መመሪያው ሁለት ነገሮችን በአንድ ላይ ይመራል፦ የኤሌክትሮኒክ ደረሰኝ እንዴት እንደሚወጣ፣ እንደሚመዘገብና እንደሚታረም፤ እንዲሁም ያንን የሚሠራውን ሶፍትዌር ማን መሸጥ እንደሚችል። አብዛኛው ይዘቱ ስለ ሁለተኛው ነው። የሽያጭ መመዝገቢያ ሥርዓት ታክስ ከፋይ በሕጋዊ መንገድ ከመጠቀሙ በፊት እውቅና ማግኘት አለበት፤ በአቅራቢው ላይ የሚጣሉት ሁኔታዎችም የደኅንነት ማረጋገጫ፣ የመልካም አፈጻጸም ዋስትናና ኮዱ ካልተለወጠ የሚያረጋግጥ ቼክሰም ያካትታሉ።',
              'ለምግብ ቤት ይህ ልዩነት ጠቃሚ ነው። መመሪያው የሚፈጥራቸው አብዛኞቹ ግዴታዎች ካሽ ሬጅስተሩን በሠራው ላይ እንጂ ሽያጭ በሚመዘግበው ንግድ ላይ አይደሉም። በንግዱ ላይ የሚወድቀው ጠባብና ተግባራዊ ነው።',
            ],
          },
          { h: 'በማን ላይ ተፈጻሚ ነው' },
          {
            p: [
              'አንቀጽ 26 በታክስ ሕጉ መሠረት የሂሳብ መዝገብ በሚይዝ በእያንዳንዱ ታክስ ከፋይ ላይ ተስማሚ የኤሌክትሮኒክ ሽያጭ መመዝገቢያ መጠቀምን አስገዳጅ ያደርጋል። መስፈርቱ ይህ ነው፤ የሽያጭ መጠን ወይም ዘርፍ አይደለም። የሂሳብ መዝገብ ከመያዝ ደረጃ በታች ያለ ታክስ ከፋይ ከግዴታው ውጭ ነው፤ ሆኖም በፈቃደኝነት መጠቀም ይችላል፤ ይህንም ተመሳሳዩ አንቀጽ በግልጽ ይፈቅዳል።',
              'አባሪ ሁለት ባለስልጣኑ የሚመለከታቸውን ዘርፎች ይዘረዝራል። ምግብ ቤትና የመጠጥ አገልግሎት ሁለቱም በዝርዝሩ ውስጥ አሉ።',
            ],
          },
          { h: 'መቼ ይጀምራል' },
          {
            p: [
              'ይህ እያንዳንዱ ባለቤት የሚጠይቀው ጥያቄ ነው፤ ትክክለኛው መልስም መመሪያው ቀን አልያዘም የሚል ነው። አንቀጽ 29 ትግበራው "ባለስልጣኑ በሚያወጣው መርሐ ግብር መሠረት" እንደሚሆን ይናገራል፤ ያ መርሐ ግብር ደግሞ ለዚህ ዘርፍ ገና አልወጣም።',
              'ስለዚህ መመሪያው በሥራ ላይ ነው፤ ግዴታው ግን ለካፌና ለምግብ ቤት ገና አልበራም። ዛሬ ለዘርፉ የተወሰነ የመጀመሪያ ቀን የሚጠቅስ ማንኛውም ሰው ያልታተመ ነገር እየጠቀሰ ነው።',
            ],
          },
          { h: 'ተስማሚ ደረሰኝ ምን መያዝ አለበት' },
          {
            p: [
              'በአንቀጽ 4 ያሉት የተስማሚነት ሁኔታዎች ምግብ ቤት በየቀኑ የሚያሟላቸው ክፍል ናቸው። በተግባር ታክስ ከፋዩን በአግባቡ የሚለይ ደረሰኝና ያደረገውን ማረጋገጥ የሚችል ሥርዓት ማለት ነው፦',
            ],
          },
          {
            list: [
              'የታክስ ከፋዩ የራሱ መለያዎች በሰነዱ ላይ፦ ቲን፣ የተእታ ምዝገባ (የተመዘገበ ከሆነ)፣ የደረሰኝ ቁጥርና የማሽን ምዝገባ ኮድ።',
              'የተከናወኑ ሥራዎችና ያከናወናቸው ሰው የሚመዘገብበት ኦዲት ሎግ፤ ለምርመራ መውጣት የሚችል።',
              'በሚና ላይ የተመሠረተ መዳረሻ፤ አስተናጋጅና ካሸር አንድ አካውንት እንዳይሆኑ።',
              'የተመሰጠረ ግንኙነትና በሚተላለፈው ላይ ዲጂታል ፊርማ።',
              'የሽያጭ ነጥቡ ተንቀሳቃሽ ሲሆን ጂኦ-ፌንሲንግ።',
            ],
          },
          {
            p: [
              'ተእታ የተለየ ሕግ ነው፤ በዚህ መመሪያ አልተለወጠም። አሥራ አምስት በመቶ በተእታ አዋጅ የተወሰነ ነው፤ በተእታ ለተመዘገቡ ንግዶች ብቻ ተፈጻሚ ነው፤ ከዚህ መመሪያ በፊትም ተፈጻሚ ነበር፣ አሁንም ነው።',
            ],
          },
          { h: 'መስመሩ ሲቋረጥ ምን ይሆናል' },
          {
            p: [
              'አንቀጽ 22 ሁለት ጊዜ ሊነበብ የሚገባው ነው፤ ምግብ ቤት ሳያውቀው ከተገዢነት የሚወጣበት ቦታ ነው። ምዝገባ በማይቻልበት ጊዜ ካሽ ሬጅስተሩ ወደ በእጅ ደረሰኝ መመለስ ይችላል። ከዚያም እያንዳንዱ ደረሰኝ ግንኙነቱ ከተመለሰ በኋላ በ72 ሰዓት ውስጥ በራሱ ቁጥር ተጠቅሶ ለባለስልጣኑ መመዝገብ አለበት።',
              'ሰባ ሁለት ሰዓት አጭር ነው፤ የሚቆጠረውም ደረሰኙ ከተጻፈበት ሳይሆን ካሽ ሬጅስተሩ እንደገና መመዝገብ ከቻለበት ጊዜ ጀምሮ ነው፤ ራሱን በራሱ የሚሠራም አይደለም። በአንድ መቋረጥ ሃያ የወረቀት ደረሰኝ የጻፈ ምግብ ቤት ሃያ ምዝገባ አለበት፤ የሁሉም ሰዓት አንድ ላይ ይጀምራል።',
            ],
          },
          { h: 'አሁን ምን ማድረግ ይገባል' },
          {
            p: [
              'የመጀመሪያው ቀን በምግብ ቤት ቁጥጥር ሥር አይደለም፤ ባለስልጣኑ ከመሰየሙ በፊት መቸኮልም ጥቅም የለውም። የሚጠቅመው ጊዜ የሚወስደው ክፍል ነው፦ አራቱን መለያዎችዎን ማወቅና በትክክል ማስመዝገብ፣ መመሪያው እንዲያቀርቡ የሚጠብቀውን መዝገብ መያዝ፣ እና ካሽ ሬጅስተርዎን የሚያቀርበው አካል ቀኑ ሲደርስ እውቅና እንደሚኖረው ማረጋገጥ። እውቅና የሌለው ሥርዓት በሕጋዊ መንገድ የሚሸጡበት አይደለም፤ ይህም የእርስዎ ጉዳይ ከመሆኑ በፊት የአቅራቢው መፍታት ያለበት ነው።',
              'ይህ ለምግብ ቤት ባለቤቶች የተጻፈ ማጠቃለያ ነው እንጂ የሕግ ምክር አይደለም። ስለ ራሱ ሥልጣን ያለው መመሪያው ራሱ ነው፤ በንግድዎ ላይ እንዴት ተፈጻሚ እንደሚሆን ደግሞ የሂሳብ ባለሙያዎ ወይም የገቢዎች ሚኒስቴር ነው።',
            ],
          },
        ],
      },
    },
  },

  /**
   * Written next. Both are questions this business can answer from the instrument and from having
   * built to it, which is the only durable reason to outrank a competitor on them.
   */
  {
    slug: 'manual-invoices-72-hours',
    published: false,
    updated: '2026-09-09',
    text: {
      en: {
        title: 'Paper invoices during an outage, and the 72 hours after',
        description:
          'What Article 22 allows when a till cannot register a sale, what has to happen within 72 hours of the connection returning, and how to keep the count straight.',
        standfirst: '',
        blocks: [],
      },
      am: {
        title: 'በመቋረጥ ጊዜ የወረቀት ደረሰኝ፣ እና ከዚያ በኋላ ያሉት 72 ሰዓታት',
        description:
          'ካሽ ሬጅስተሩ ሽያጭ መመዝገብ በማይችልበት ጊዜ አንቀጽ 22 ምን ይፈቅዳል፣ ግንኙነቱ ከተመለሰ በ72 ሰዓት ውስጥ ምን መሆን አለበት።',
        standfirst: '',
        blocks: [],
      },
    },
  },
];

/** The ones that ship. Everything that builds, links or lists a guide goes through this. */
export const publishedGuides = (): Guide[] => GUIDES.filter((g) => g.published);

export const guideBySlug = (slug: string): Guide | undefined =>
  publishedGuides().find((g) => g.slug === slug);
