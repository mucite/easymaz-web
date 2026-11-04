import type { Lang } from '../i18n/lang';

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
  | { list: string[] }
  /**
   * Where the reader can check what the guide says.
   *
   * <p>Google's reviews guidance asks for links to other useful resources, our own or other
   * sites'. A guide that cites an article number and never names the body that published it asks
   * to be taken on trust, and a guide written by a vendor is the one that should not.
   */
  | { links: { label: string; href: string }[] };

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
  /**
   * What the Article schema says the guide is about.
   *
   * <p>It was one string for every guide — the directive — which told a search engine that the
   * price guide was a page about tax law. A page competing for "cash register machine price" has
   * to say that is what it is about, in the schema as well as in the title.
   */
  about: string;
  text: Record<Lang, GuideText>;
};

export const GUIDES: Guide[] = [
  {
    /**
     * The query Search Console shows arriving — "cash register machine price in ethiopia" — and the
     * one the price page can only half answer, because it is one vendor's list.
     *
     * <p>This is not the market survey the price page's notes describe. That needs competitors'
     * prices somebody has verified, and a guide that guesses them is a guide that is wrong in a way
     * a competitor can point at. So it answers the question underneath the query instead: why three
     * quotes do not compare, what each one has to name, and how to add them up over three years.
     * Then it does that arithmetic on our own price, support included, so the figure it arrives at
     * is the unflattering one.
     */
    slug: 'cash-register-price-ethiopia',
    published: true,
    updated: '2026-10-22',
    about: 'Sales register prices in Ethiopia',
    text: {
      en: {
        /*
         * "machine" and the year, because that is how the query arrives: Search Console shows
         * "cash register machine price in ethiopia" as the page's top query, and a title that
         * drops a word the searcher typed is a result that looks like it answers something else.
         */
        // The searched phrase, as typed; "sales register" carries the rest of the page.
        title: 'Cash register machine price in Ethiopia (2026)',
        description:
          'Cash register machine price in Ethiopia, 2026: a machine, a rented system and a bought one, costed over three years. Easymaz Core is {$core}, with no VAT added.',
        standfirst:
          'Ask three suppliers in Addis what a sales register costs and you will get three numbers that do not describe the same thing. One is a machine, one is a monthly fee, one is a licence with the hardware quoted separately. The price that matters is what the restaurant has paid by the end of its third year, and a quote only tells you that if it names every charge.',
        blocks: [
          /* The answer first. A reader who searched for a price and has to scroll past three
             paragraphs to find one goes back to the results, and the result that wins the
             snippet is the one that states the figure in a sentence of its own. */
          { h: 'The short answer' },
          {
            p: [
              'A complete sales register for an Ethiopian restaurant is a six-figure purchase in birr: the software, the computer it runs on, a receipt printer, a cash drawer and backup power. Easymaz is a different purchase, and a smaller one: it takes the orders, runs the kitchen and keeps the table’s bill, while your own register goes on issuing the receipts. Easymaz Core is {$core}, paid once and with no VAT added, for the licence and the mini PC; you bring the screen, the printer, the drawer and the UPS. Turnkey brings everything, installed, with the equipment quoted after a visit. Support is optional, at {$professional} a month.',
              'What any other quote is worth depends on which of the five charges below it includes. That is the rest of this guide.',
            ],
          },
          /* Straight after the answer, because most people searching "machine price" want a
             stand-alone fiscal machine, and the first thing to settle is whether that is enough. */
          { h: 'A machine or a system: which suits your restaurant' },
          {
            p: [
              'Decide this before you compare prices. A machine and a system are different purchases, and the cheaper one is only cheaper if it does what the restaurant needs.',
            ],
          },
          {
            list: [
              'One counter, no waiters, no kitchen tickets: a stand-alone fiscal machine may be all the law and the business need. A full system is more than this restaurant will use.',
              'Unsure the restaurant will trade for three years, or short of cash this month: renting asks less on the first day, and that can matter more than what it costs by the third year.',
              'Waiters, a kitchen, and a plan to stay: a bought system pays for itself against a monthly fee, and it is the one that records who took which order and which payment.',
            ],
          },
          { h: 'Why the numbers do not compare' },
          {
            p: [
              'A sales register in Ethiopia is sold in one of three shapes. A stand-alone machine is bought once and does the one job of printing a fiscal receipt. A rented system costs little on the first day and a fee every month for as long as the restaurant trades, usually with the hardware on top. A bought system charges for the licence and the equipment once, and makes support a separate choice.',
              'Any of those can be the right answer. What they cannot be is compared on the first number in the quote, because that number is a different share of the total in each case.',
            ],
          },
          { h: 'The five charges a quote should name' },
          {
            list: [
              'The equipment: the computer or terminal, the receipt printer, the cash drawer, and whatever keeps it running through a power cut. Ask which of these are in the price and which you buy yourself.',
              'The software: a one-off licence, or a fee by the month or the year. If it is a fee, ask what stops working when you stop paying it.',
              'Installation: whether somebody comes to the restaurant, sets it up and tests it with you, or whether the box is delivered.',
              'Support: what it costs, how it is billed, and whether it is optional.',
              'VAT: whether the figures include it. A supplier registered for VAT must add it, and one that is not may not, so two quotes can differ by 15% before anything else is compared. Easymaz is not registered for VAT, so its figures carry none.',
            ],
          },
          {
            p: [
              'A charge the quote does not name is a charge you learn about later. The usual ones are the POS terminal or screen the cashier works on, and somebody entering the menu.',
            ],
          },
          { h: 'Compare over three years, not on the first day' },
          {
            p: [
              'Add every one-off charge to thirty-six months of every monthly one. For a rented system that is the fee times thirty-six, plus the hardware. For a bought one it is the licence and the equipment, plus whatever support you choose to take. Three years is long enough for a monthly fee to show what it adds up to, and short enough that the hardware is still the hardware you bought.',
              'Then ask the question the arithmetic cannot answer: what you own at the end of it. A licence you have paid for keeps working. A subscription you stop paying does not, and the sales records may go with it.',
            ],
          },
          /* The arithmetic done, in birr, on the one price this guide can vouch for. The reviews
             guidance asks for measurements rather than adjectives, and a three-year total is the
             measurement this whole guide argues for. */
          { h: 'The three-year arithmetic, worked' },
          {
            p: ['Easymaz Core over thirty-six months, with no VAT added:'],
          },
          {
            list: [
              'Without support: {$core}, paid once. Nothing more falls due.',
              'With support for all three years: {$coreFigure} + ({$professionalFigure} × 36) = {$core36}.',
              'Either way, plus the POS terminal, printer, cash drawer and UPS you buy yourself.',
            ],
          },
          {
            p: [
              'For a rented system, do the same sum: the monthly fee times thirty-six, plus any setup fee, plus the hardware. To take a round number that is nobody’s actual price, a fee of 10,000 ETB a month is 360,000 ETB before the hardware, and nothing is yours at the end. Put each quote you receive through the same lines and the totals compare.',
            ],
          },
          { h: 'The cheapest register is the one you buy once' },
          {
            p: [
              'Directive 1142/2026 approves sales register systems and the suppliers behind them, and Article 19(1) puts the duty to issue a valid invoice on the restaurant rather than on the company that sold it the machine. A register that cannot be accredited is not a saving. It is a second purchase, with the menu entered again and the staff retrained.',
              'Article 29 leaves the start date to a schedule the Authority has not yet published for restaurants, so nobody is late today. That is an argument for choosing carefully, not for choosing cheaply. Our guide to checking a supplier’s accreditation lists the six questions to put to anyone quoting you.',
            ],
          },
          { h: 'What Easymaz costs' },
          {
            p: ['Our own price, laid out the way this guide says every quote should be.'],
          },
          {
            list: [
              'Core: the licence, {$licence}, and a mini PC with Easymaz installed, {$miniPc}. {$core} in all, paid in full at signing. You bring the POS terminal, an 80 mm ESC/POS printer on USB or Ethernet, a cash drawer that opens through it, and a UPS.',
              'Turnkey: the same licence, {$licence}, paid in full at signing. All the equipment, a 15-inch POS terminal included, surveyed, installed and tested, quoted on the day.',
              'Equipment is paid in full before it is ordered.',
              'Support: {$professional} a month and optional, bought three, six or twelve months at a time. Over three years it adds {$professional36}. The register keeps selling without it.',
              'Every figure includes VAT.',
            ],
          },
          /* The drawbacks, said by the seller. A guide that lists only the merits of the product
             it ends on is an advertisement, and the reviews system is built to tell the two apart. */
          { h: 'Where Easymaz is not the right answer' },
          {
            list: [
              'It is paid in full at signing. There are no instalments, so a restaurant that needs to spread the cost should rent, or wait.',
              'Core leaves the equipment to you. If nobody at the restaurant can buy a printer and a drawer that work together, Turnkey or another supplier will cost less trouble.',
              'Support over three years adds {$professional36}; the licence and the mini PC are {$core}. It is optional, but if you expect to call often, count it.',
              'We survey, install and support in Addis Ababa. Outside the city, ask us before you plan on it.',
              'Registration under Directive 1142/2026 switches on when the Ministry of Revenues publishes its technical specification. Until then, nobody’s register is registered under it, ours included.',
            ],
          },
          // Two questions people search for alongside the price: the MRC, and who sells these here.
          { h: 'The MRC on a receipt, and how to check it' },
          {
            p: [
              'MRC is the machine registration code: the number that ties a receipt to the registered sales register that printed it. It sits on every fiscal receipt beside the TIN, the VAT number and the FS number.',
              'To check a register before you buy it, ask the supplier for a printed sample receipt and look for all four. A quote for a machine that cannot print them is a quote for something you cannot use.',
            ],
          },
          { h: 'Sales register suppliers in Ethiopia' },
          {
            p: [
              'Most suppliers are in Addis Ababa, and each sells one of the three shapes above. Whoever you ask, get the five charges in writing, and ask about accreditation under Directive 1142/2026 before you sign. The six questions below cover it.',
            ],
          },
          {
            p: [
              'Prices are Easymaz’s as of October 2026. This guide is written by Easymaz, which sells and installs the register it prices, so weigh it accordingly. It is for restaurant owners comparing quotes, not legal or tax advice; your accountant or the Ministry of Revenues is the authority on how the directive applies to your business.',
            ],
          },
          { h: 'Check it yourself' },
          {
            links: [
              { label: 'Ministry of Revenues, Ethiopia', href: 'https://www.mor.gov.et/' },
              { label: 'Our guide to Directive 1142/2026', href: '/guides/directive-1142-2026/' },
              {
                label: 'Six questions to ask any supplier about accreditation',
                href: '/guides/accredited-sales-register-supplier/',
              },
              { label: 'The Easymaz price page, line by line', href: '/pricing/' },
              { label: 'How to check the MRC on a receipt', href: '/guides/check-cash-register-mrc/' },
              { label: 'The Easymaz price list, as a PDF', href: '/pricing/price-list/' },
            ],
          },
        ],
      },
      am: {
        title: 'የካሽ ሬጅስተር ማሽን ዋጋ በኢትዮጵያ (2026)',
        description:
          'የካሽ ሬጅስተር ማሽን ዋጋ በኢትዮጵያ፣ 2026፦ ማሽን፣ ኪራይና ግዢ በሦስት ዓመት ሲሰሉ። ኢዚማዝ መሠረታዊ {$core} ተ.እ.ታ.ን ጨምሮ።',
        standfirst:
          'በአዲስ አበባ ሦስት አቅራቢዎችን ካሽ ሬጅስተር ስንት ነው ብለው ቢጠይቁ አንድ ዓይነት ነገር የማይገልጹ ሦስት ቁጥሮች ያገኛሉ። አንዱ ማሽን ነው፣ አንዱ ወርሃዊ ክፍያ ነው፣ አንዱ ደግሞ መሣሪያው ለብቻው የተጠቀሰበት ፈቃድ ነው። የሚያስፈልገው ዋጋ ምግብ ቤቱ በሦስተኛው ዓመት መጨረሻ የከፈለው ጠቅላላ ገንዘብ ነው፤ ዋጋ ማቅረቢያ ይህን የሚነግርዎት ሁሉንም ክፍያ ከጠቀሰ ብቻ ነው።',
        blocks: [
          { h: 'አጭሩ መልስ' },
          {
            p: [
              'ለኢትዮጵያ ምግብ ቤት የተሟላ ካሽ ሬጅስተር ማሽን በብር ባለ ስድስት አሃዝ ግዢ ነው፦ ሶፍትዌሩ፣ የሚሠራበት ኮምፒውተር፣ የደረሰኝ ማተሚያ፣ የገንዘብ ሳጥንና የመጠባበቂያ ኃይል። ኢዚማዝ መሠረታዊ ለፈቃዱና ለሚኒ ፒሲው {$core} ነው፤ አንድ ጊዜ ይከፈላል፤ ተ.እ.ታ. አይጨመርም፤ ስክሪኑን፣ ማተሚያውን፣ የገንዘብ ሳጥኑንና ዩፒኤሱን እርስዎ ያመጣሉ። ሙሉ ተከላ ሁሉንም ተክሎ ያመጣል፤ የመሣሪያው ዋጋ ከጉብኝት በኋላ ይሰጣል። ድጋፍ በምርጫ ነው፣ በወር {$professional}።',
              'የሌላ ማንኛውም ዋጋ ማቅረቢያ ዋጋ ከታች ካሉት አምስት ክፍያዎች የትኞቹን እንደሚያካትት ይወሰናል። የቀረው ማብራሪያ ስለዚያ ነው።',
            ],
          },
          { h: 'ማሽን ወይስ ሥርዓት፦ ለምግብ ቤትዎ የሚስማማው የትኛው ነው' },
          {
            p: [
              'ዋጋ ከማወዳደርዎ በፊት ይህን ይወስኑ። ማሽንና ሥርዓት የተለያዩ ግዢዎች ናቸው፤ ርካሹ ርካሽ የሚሆነው ምግብ ቤቱ የሚፈልገውን ከሠራ ብቻ ነው።',
            ],
          },
          {
            list: [
              'አንድ ካውንተር፣ አስተናጋጅ የሌለው፣ ወደ ኩሽና ትእዛዝ የማይላክበት፦ ለብቻው የሚቆም የታክስ ማሽን ሕጉና ንግዱ የሚፈልጉት ሁሉ ሊሆን ይችላል። ሙሉ ሥርዓት ይህ ምግብ ቤት ከሚጠቀመው በላይ ነው።',
              'ምግብ ቤቱ ለሦስት ዓመት እንደሚሠራ እርግጠኛ ካልሆኑ፣ ወይም በዚህ ወር ገንዘብ ካጠረዎት፦ መከራየት በመጀመሪያው ቀን ያነሰ ይጠይቃል፤ ይህም በሦስተኛው ዓመት ከሚያስከፍለው በላይ ሊያስፈልግ ይችላል።',
              'አስተናጋጆች፣ ኩሽና፣ እና የመቆየት ዕቅድ ካለ፦ የሚገዛ ሥርዓት ከወርሃዊ ክፍያ አንጻር ራሱን ይከፍላል፤ የትኛውን ትእዛዝና የትኛውን ክፍያ ማን እንደወሰደ የሚመዘግበውም እሱ ነው።',
            ],
          },
          { h: 'ቁጥሮቹ ለምን አይወዳደሩም' },
          {
            p: [
              'በኢትዮጵያ ካሽ ሬጅስተር ከሦስት መንገዶች በአንዱ ይሸጣል። ለብቻው የሚቆም ማሽን አንድ ጊዜ ይገዛል፤ ሥራውም የታክስ ደረሰኝ ማተም ብቻ ነው። የሚከራይ ሥርዓት በመጀመሪያው ቀን ትንሽ ያስከፍላል፤ ምግብ ቤቱ እስከሠራ ድረስ ግን በየወሩ ክፍያ አለው፤ ብዙውን ጊዜ መሣሪያው ተጨማሪ ነው። የሚገዛ ሥርዓት ለፈቃዱና ለመሣሪያው አንድ ጊዜ ያስከፍላል፤ ድጋፍን ደግሞ የተለየ ምርጫ ያደርገዋል።',
              'ከእነዚህ ማንኛውም ትክክለኛ መልስ ሊሆን ይችላል። ሊሆን የማይችለው በዋጋ ማቅረቢያው ላይ ባለው የመጀመሪያ ቁጥር ማወዳደር ነው፤ ምክንያቱም ያ ቁጥር በእያንዳንዱ ላይ ከጠቅላላው የተለየ ድርሻ ነው።',
            ],
          },
          { h: 'ዋጋ ማቅረቢያ መጥቀስ ያለባቸው አምስት ክፍያዎች' },
          {
            list: [
              'መሣሪያው፦ ኮምፒውተሩ ወይም ተርሚናሉ፣ የደረሰኝ ማተሚያው፣ የገንዘብ ሳጥኑ፣ እና መብራት ሲጠፋ እንዲሠራ የሚያደርገው ማንኛውም ነገር። ከእነዚህ የትኞቹ በዋጋው ውስጥ እንዳሉ፣ የትኞቹን ራስዎ እንደሚገዙ ይጠይቁ።',
              'ሶፍትዌሩ፦ የአንድ ጊዜ ፈቃድ፣ ወይም በወር ወይም በዓመት የሚከፈል ክፍያ። ክፍያ ከሆነ፣ መክፈል ሲያቆሙ ምን መሥራት እንደሚያቆም ይጠይቁ።',
              'ተከላው፦ ሰው ወደ ምግብ ቤቱ መጥቶ ይተክለዋል፣ ከእርስዎ ጋርም ይፈትነዋል፤ ወይስ ማሽኑ ብቻ ይላካል።',
              'ድጋፉ፦ ስንት እንደሚያስከፍል፣ እንዴት እንደሚከፈል፣ እና በምርጫ መሆኑን።',
              'ተ.እ.ታ.፦ ቁጥሮቹ ታክሱን ያካትቱ እንደሆነ። ተ.እ.ታ. ያለውና የሌለው ዋጋ ማቅረቢያ በ{$vatRate} ይለያያሉ።',
            ],
          },
          {
            p: [
              'ዋጋ ማቅረቢያው ያልጠቀሰው ክፍያ በኋላ የሚያውቁት ክፍያ ነው። የተለመዱት ካሸሩ የሚሠራበት የPOS ተርሚናል ወይም ስክሪን፣ እና ሜኑውን የሚያስገባ ሰው ናቸው።',
            ],
          },
          { h: 'በመጀመሪያው ቀን ሳይሆን በሦስት ዓመት ያወዳድሩ' },
          {
            p: [
              'የአንድ ጊዜ ክፍያዎችን ሁሉ ከወርሃዊ ክፍያዎች የሠላሳ ስድስት ወር ድምር ጋር ይደምሩ። ለሚከራይ ሥርዓት ይህ ወርሃዊ ክፍያው በሠላሳ ስድስት ተባዝቶ ከመሣሪያው ጋር ነው። ለሚገዛ ሥርዓት ፈቃዱና መሣሪያው፣ ከሚመርጡት ድጋፍ ጋር ነው። ሦስት ዓመት ወርሃዊ ክፍያ ምን ያህል እንደሚደርስ ለማሳየት በቂ ነው፤ መሣሪያውም አሁንም የገዙት መሣሪያ ነው።',
              'ከዚያም ሂሳቡ የማይመልሰውን ጥያቄ ይጠይቁ፦ በመጨረሻ የእርስዎ የሆነው ምንድን ነው? የከፈሉበት ፈቃድ መሥራቱን ይቀጥላል። መክፈል ያቆሙት ደንበኝነት ግን አይቀጥልም፤ የሽያጭ መዝገቦቹም አብረው ሊሄዱ ይችላሉ።',
            ],
          },
          { h: 'የሦስት ዓመቱ ሂሳብ፣ ተሠርቶ' },
          {
            p: ['ኢዚማዝ መሠረታዊ በሠላሳ ስድስት ወር፣ ሁሉም ቁጥር ተ.እ.ታ.ን ጨምሮ፦'],
          },
          {
            list: [
              'ያለ ድጋፍ፦ {$core}፣ አንድ ጊዜ። ሌላ የሚከፈል የለም።',
              'ለሦስቱም ዓመት ከድጋፍ ጋር፦ {$coreFigure} + ({$professionalFigure} × 36) = {$core36}።',
              'በሁለቱም፣ ራስዎ የሚገዙት የPOS ተርሚናል፣ ማተሚያ፣ የገንዘብ ሳጥንና ዩፒኤስ ተጨማሪ ናቸው።',
            ],
          },
          {
            p: [
              'ለሚከራይ ሥርዓትም ያንኑ ሂሳብ ይሥሩ፦ ወርሃዊ ክፍያው በሠላሳ ስድስት ተባዝቶ፣ ከማስጀመሪያ ክፍያና ከመሣሪያው ጋር። የማንም ትክክለኛ ዋጋ ያልሆነ ክብ ቁጥር ብንወስድ፣ በወር 10,000 ብር የሆነ ክፍያ ከመሣሪያው በፊት 360,000 ብር ይሆናል፤ በመጨረሻም የእርስዎ የሆነ ነገር የለም። የሚቀርብልዎትን እያንዳንዱን ዋጋ በእነዚሁ መስመሮች ያስሉ፤ ድምሮቹ ይወዳደራሉ።',
            ],
          },
          { h: 'ርካሹ ካሽ ሬጅስተር አንድ ጊዜ የሚገዙት ነው' },
          {
            p: [
              'መመሪያ 1142/2026 የሽያጭ መመዝገቢያ ሥርዓቶችንና ከኋላቸው ያሉትን አቅራቢዎች ያጸድቃል፤ አንቀጽ 19(1) ደግሞ ተስማሚ ደረሰኝ የመስጠትን ግዴታ ማሽኑን በሸጠው ኩባንያ ላይ ሳይሆን በምግብ ቤቱ ላይ ይጥላል። እውቅና ሊያገኝ የማይችል ካሽ ሬጅስተር ቁጠባ አይደለም። ሁለተኛ ግዢ ነው፤ ሜኑው እንደገና ይገባል፣ ሠራተኛውም እንደገና ይሠለጥናል።',
              'አንቀጽ 29 መጀመሪያውን ባለስልጣኑ ለምግብ ቤቶች ገና ላላወጣው መርሐ ግብር ይተዋል፤ ስለዚህ ዛሬ ማንም አልዘገየም። ይህ በጥንቃቄ ለመምረጥ ምክንያት ነው እንጂ በርካሽ ለመምረጥ አይደለም። የአቅራቢን እውቅና ስለማረጋገጥ ያዘጋጀነው ማብራሪያ ዋጋ ለሚሰጥዎት ማንኛውም ሰው የሚጠይቋቸውን ስድስት ጥያቄዎች ይዘረዝራል።',
            ],
          },
          { h: 'ኢዚማዝ ስንት ያስከፍላል' },
          {
            p: ['የራሳችን ዋጋ፣ ይህ ማብራሪያ ማንኛውም ዋጋ ማቅረቢያ መሆን አለበት በሚለው መልኩ።'],
          },
          {
            list: [
              'መሠረታዊ፦ ፈቃዱ {$licence} እና ኢዚማዝ የተጫነበት ሚኒ ፒሲ {$miniPc}። በአጠቃላይ {$core}፣ ሲፈረም ሙሉ በሙሉ። የPOS ተርሚናል፣ በUSB ወይም በEthernet የሚገናኝ 80 ሚሜ ESC/POS ማተሚያ፣ በማተሚያው የሚከፈት የገንዘብ ሳጥንና ዩፒኤስ የእርስዎ ናቸው።',
              'ሙሉ ተከላ፦ ያው ፈቃድ {$licence}፣ ሲፈረም ሙሉ በሙሉ። 15 ኢንች የPOS ተርሚናልን ጨምሮ ሁሉም መሣሪያ ተለክቶ፣ ተተክሎና ተፈትኖ፤ ዋጋው በዕለቱ ይሰጣል።',
              'መሣሪያ ከመታዘዙ በፊት ሙሉ በሙሉ ይከፈላል።',
              'ድጋፍ፦ በወር {$professional}፣ በምርጫ፤ ለሦስት፣ ለስድስት ወይም ለአሥራ ሁለት ወር በአንድ ጊዜ ይገዛል። በሦስት ዓመት {$professional36} ይጨምራል። ኢዚማዝ ያለ ድጋፍም መሥራቱን ይቀጥላል።',
              'ኢዚማዝ ለተ.እ.ታ. ስላልተመዘገበ በእነዚህ ዋጋዎች ላይ ተ.እ.ታ. አይጨመርም።',
            ],
          },
          { h: 'ኢዚማዝ ትክክለኛው ምርጫ የማይሆንበት' },
          {
            list: [
              'ሲፈረም ሙሉ በሙሉ ይከፈላል። ክፍያን በጊዜ መከፋፈል የለም፤ ስለዚህ ወጪውን ማከፋፈል የሚያስፈልገው ምግብ ቤት ቢከራይ ወይም ቢጠብቅ ይሻላል።',
              'መሠረታዊ መሣሪያውን ለእርስዎ ይተዋል። በምግብ ቤቱ ውስጥ አብረው የሚሠሩ ማተሚያና የገንዘብ ሳጥን መግዛት የሚችል ሰው ከሌለ፣ ሙሉ ተከላ ወይም ሌላ አቅራቢ ችግሩን ይቀንሳል።',
              'የሦስት ዓመት ድጋፍ {$professional36} ይጨምራል፤ ፈቃዱና ሚኒ ፒሲው {$core} ናቸው። በምርጫ ነው፤ ግን ብዙ ጊዜ እንደሚደውሉ ካሰቡ ይቁጠሩት።',
              'ቅኝት፣ ተከላና ድጋፍ የምንሰጠው በአዲስ አበባ ነው። ከከተማው ውጭ ከሆኑ ከማቀድዎ በፊት ይጠይቁን።',
              'በመመሪያ 1142/2026 መሠረት ምዝገባ የሚጀምረው የገቢዎች ሚኒስቴር ቴክኒካዊ መግለጫውን ሲያወጣ ነው። እስከዚያ የማንም ካሽ ሬጅስተር በእሱ አልተመዘገበም፤ የእኛም ጭምር።',
            ],
          },
          { h: 'በደረሰኝ ላይ ያለው MRC እና እንዴት እንደሚያረጋግጡት' },
          {
            p: [
              'MRC የማሽን መመዝገቢያ ኮድ ነው፦ ደረሰኙን ካተመው የተመዘገበ ካሽ ሬጅስተር ጋር የሚያገናኘው ቁጥር። በእያንዳንዱ ደረሰኝ ላይ ከቲን፣ ከተእታ ቁጥርና ከFS ቁጥር ጋር ይታተማል።',
              'ከመግዛትዎ በፊት አቅራቢውን የታተመ የናሙና ደረሰኝ ይጠይቁና አራቱንም ይፈልጉ። እነዚህን ማተም የማይችል ማሽን ዋጋ፣ መጠቀም የማይችሉት ነገር ዋጋ ነው።',
            ],
          },
          { h: 'በኢትዮጵያ የካሽ ሬጅስተር አቅራቢዎች' },
          {
            p: [
              'አብዛኞቹ አቅራቢዎች በአዲስ አበባ ናቸው፤ እያንዳንዱም ከላይ ካሉት ሦስት ዓይነቶች አንዱን ይሸጣል። ማንንም ቢጠይቁ አምስቱን ክፍያዎች በጽሑፍ ይቀበሉ፤ ከመፈረምዎም በፊት በመመሪያ 1142/2026 ስለ እውቅና ይጠይቁ። ከታች ያሉት ስድስት ጥያቄዎች ይሸፍኑታል።',
            ],
          },
          {
            p: [
              'ዋጋዎቹ የኢዚማዝ የኦክቶበር 2026 ዋጋዎች ናቸው። ይህን ማብራሪያ የጻፈው ዋጋውን የሚሰጠውን ካሽ ሬጅስተር የሚሸጠውና የሚተክለው ኢዚማዝ ነው፤ ይህንን አስበው ያንብቡት። ይህ ዋጋ ለሚያወዳድሩ ምግብ ቤት ባለቤቶች የተጻፈ ማብራሪያ ነው እንጂ የሕግ ወይም የታክስ ምክር አይደለም፤ መመሪያው በንግድዎ ላይ እንዴት ተፈጻሚ እንደሚሆን የሂሳብ ባለሙያዎ ወይም የገቢዎች ሚኒስቴር ነው የሚያውቀው።',
            ],
          },
          { h: 'ራስዎ ያረጋግጡ' },
          {
            links: [
              { label: 'የገቢዎች ሚኒስቴር፣ ኢትዮጵያ', href: 'https://www.mor.gov.et/' },
              { label: 'ስለ መመሪያ 1142/2026 ያዘጋጀነው ማብራሪያ', href: '/am/guides/directive-1142-2026/' },
              {
                label: 'ስለ እውቅና ለማንኛውም አቅራቢ የሚጠየቁ ስድስት ጥያቄዎች',
                href: '/am/guides/accredited-sales-register-supplier/',
              },
              { label: 'የኢዚማዝ ዋጋ ገጽ፣ መስመር በመስመር', href: '/am/pricing/' },
              { label: 'በደረሰኝ ላይ ያለውን MRC እንዴት እንደሚያረጋግጡ', href: '/am/guides/check-cash-register-mrc/' },
              { label: 'የኢዚማዝ የዋጋ ዝርዝር፣ በPDF', href: '/am/pricing/price-list/' },
            ],
          },
        ],
      },
    },
  },
  {
    /**
     * "check cash register machine mrc" ranks at about 7 against a two-paragraph section buried in
     * the price guide, and gets no clicks: the result answers a price question for somebody asking
     * how to read a receipt. This is that answer on a page of its own.
     *
     * <p>It says what the four numbers are and how to read them off paper. It does not point at an
     * online MRC lookup, because the Ministry has not published one we can link to, and a guide that
     * sends a reader to a checker that does not exist is a guide they stop trusting.
     */
    slug: 'check-cash-register-mrc',
    published: true,
    updated: '2026-10-22',
    about: 'The machine registration code (MRC) on Ethiopian fiscal receipts',
    text: {
      en: {
        title: 'How to check a cash register MRC on a receipt',
        description:
          'What the MRC on an Ethiopian receipt is, how to read it beside the TIN, VAT and FS numbers, and what to check on a sample receipt before you buy.',
        standfirst:
          'Every fiscal receipt printed in Ethiopia carries four numbers that say who sold, on which machine, and which receipt this is. The MRC is the one that names the machine. Reading it takes a minute, and it is the quickest test of whether a sales register is what its supplier says it is.',
        blocks: [
          { h: 'The short answer' },
          {
            p: [
              'MRC is the machine registration code: the number that ties a receipt to the registered sales register that printed it. Look for it near the top or the foot of the receipt, beside the TIN and the FS number. Every receipt from the same register carries the same MRC; a receipt with no MRC did not come from a registered machine.',
            ],
          },
          { h: 'The four numbers on a fiscal receipt' },
          {
            list: [
              'TIN: the seller’s taxpayer identification number. It names the business.',
              'VAT number: printed when the business is registered for VAT. A business that is not registered has none, and its receipt charges no VAT.',
              'FS number: the receipt’s own number in the register’s sequence. Each receipt is one higher than the last.',
              'MRC: the machine registration code. It names the register, and it does not change from one receipt to the next.',
            ],
          },
          { h: 'How to check a receipt' },
          {
            list: [
              'All four are printed where they apply, legibly, on the paper itself.',
              'The TIN is the business you paid, not another one.',
              'Two receipts from the same counter carry the same MRC, and their FS numbers run in order.',
              'For an owner: the MRC on your receipts matches the one on your register’s registration papers. If it does not, ask the supplier and your tax office before the register prints another receipt.',
            ],
          },
          { h: 'Before you buy a register' },
          {
            p: [
              'Ask the supplier for a printed sample receipt and look for all four numbers. A machine that cannot print them is not one you can sell through. Then ask who registers the machine with the Ministry of Revenues and how long it takes, because the MRC is issued by that registration, not by the supplier.',
            ],
          },
          { h: 'What Directive 1142/2026 adds' },
          {
            p: [
              'The directive approves sales register systems and the suppliers behind them, not only the machine, and Article 19(1) puts the duty to issue a valid invoice on the business that made the sale. Registration under it switches on when the Ministry of Revenues publishes its technical specification. Until then, ask any supplier how its system will be accredited; our six questions cover it.',
            ],
          },
          {
            p: [
              'This guide is written by Easymaz, which supplies an order, kitchen and table system for restaurants. Easymaz is not an accredited sales register and issues no receipts: the restaurant keeps issuing them on the machine it already has. This is for restaurant owners, not legal or tax advice; your accountant or the Ministry of Revenues is the authority on your registration.',
            ],
          },
          { h: 'Check it yourself' },
          {
            links: [
              { label: 'Ministry of Revenues, Ethiopia', href: 'https://www.mor.gov.et/' },
              { label: 'Our guide to Directive 1142/2026', href: '/guides/directive-1142-2026/' },
              {
                label: 'Six questions to ask any supplier about accreditation',
                href: '/guides/accredited-sales-register-supplier/',
              },
              { label: 'Cash register machine price in Ethiopia', href: '/guides/cash-register-price-ethiopia/' },
            ],
          },
        ],
      },
      am: {
        title: 'የካሽ ሬጅስተር MRC በደረሰኝ ላይ እንዴት እንደሚረጋገጥ',
        description:
          'በኢትዮጵያ ደረሰኝ ላይ ያለው MRC ምንድን ነው፣ ከቲን፣ ከተእታ ቁጥርና ከFS ቁጥር ጋር እንዴት እንደሚነበብ፣ እና ከመግዛትዎ በፊት በናሙና ደረሰኝ ላይ ምን እንደሚያረጋግጡ።',
        standfirst:
          'በኢትዮጵያ የሚታተም እያንዳንዱ የታክስ ደረሰኝ ማን እንደሸጠ፣ በየትኛው ማሽን እንደሆነና ይህ የትኛው ደረሰኝ እንደሆነ የሚናገሩ አራት ቁጥሮችን ይይዛል። ማሽኑን የሚለየው MRC ነው። ማንበቡ አንድ ደቂቃ ይወስዳል፤ ካሽ ሬጅስተሩ አቅራቢው የሚለው መሆኑን ለማወቅም ፈጣኑ ፈተና ነው።',
        blocks: [
          { h: 'አጭሩ መልስ' },
          {
            p: [
              'MRC የማሽን መመዝገቢያ ኮድ ነው፦ ደረሰኙን ካተመው የተመዘገበ ካሽ ሬጅስተር ጋር የሚያገናኘው ቁጥር። በደረሰኙ ላይኛው ወይም ታችኛው ክፍል፣ ከቲንና ከFS ቁጥር አጠገብ ይፈልጉት። ከአንድ ካሽ ሬጅስተር የሚወጡ ደረሰኞች ሁሉ አንድ ዓይነት MRC አላቸው፤ MRC የሌለው ደረሰኝ ከተመዘገበ ማሽን አልወጣም።',
            ],
          },
          { h: 'በታክስ ደረሰኝ ላይ ያሉት አራት ቁጥሮች' },
          {
            list: [
              'ቲን፦ የሻጩ የግብር ከፋይ መለያ ቁጥር። ንግዱን ይለያል።',
              'የተእታ ቁጥር፦ ንግዱ ለተእታ ከተመዘገበ ይታተማል። ያልተመዘገበ ንግድ የለውም፤ ደረሰኙም ተእታ አያስከፍልም።',
              'FS ቁጥር፦ የደረሰኙ የራሱ ተከታታይ ቁጥር። እያንዳንዱ ደረሰኝ ከቀዳሚው በአንድ ይበልጣል።',
              'MRC፦ የማሽን መመዝገቢያ ኮድ። ካሽ ሬጅስተሩን ይለያል፤ ከደረሰኝ ወደ ደረሰኝ አይቀየርም።',
            ],
          },
          { h: 'ደረሰኝን እንዴት እንደሚያረጋግጡ' },
          {
            list: [
              'አራቱም በሚመለከታቸው ቦታ በግልጽ በወረቀቱ ላይ ታትመዋል።',
              'ቲኑ የከፈሉት ንግድ ነው፤ የሌላ አይደለም።',
              'ከአንድ ካውንተር የወጡ ሁለት ደረሰኞች አንድ ዓይነት MRC አላቸው፤ የFS ቁጥሮቻቸውም በቅደም ተከተል ናቸው።',
              'ለባለቤቱ፦ በደረሰኞችዎ ላይ ያለው MRC በካሽ ሬጅስተሩ የምዝገባ ሰነድ ላይ ካለው ጋር ይመሳሰላል። ካልተመሳሰለ፣ ካሽ ሬጅስተሩ ሌላ ደረሰኝ ከማተሙ በፊት አቅራቢውንና የግብር ቢሮዎን ይጠይቁ።',
            ],
          },
          { h: 'ካሽ ሬጅስተር ከመግዛትዎ በፊት' },
          {
            p: [
              'አቅራቢውን የታተመ የናሙና ደረሰኝ ይጠይቁና አራቱንም ቁጥሮች ይፈልጉ። እነዚህን ማተም የማይችል ማሽን የሚሸጡበት አይደለም። ከዚያ ማሽኑን በገቢዎች ሚኒስቴር ማን እንደሚያስመዘግበውና ምን ያህል ጊዜ እንደሚወስድ ይጠይቁ፤ MRC የሚሰጠው በዚያ ምዝገባ ነው እንጂ በአቅራቢው አይደለም።',
            ],
          },
          { h: 'መመሪያ 1142/2026 የሚጨምረው' },
          {
            p: [
              'መመሪያው ማሽኑን ብቻ ሳይሆን የካሽ ሬጅስተር ሥርዓቶችንና ከጀርባቸው ያሉ አቅራቢዎችን ያጸድቃል፤ አንቀጽ 19(1) ትክክለኛ ደረሰኝ የመስጠትን ግዴታ ሽያጩን ባደረገው ንግድ ላይ ያደርጋል። በእሱ መሠረት ምዝገባ የሚጀምረው የገቢዎች ሚኒስቴር ቴክኒካዊ መግለጫውን ሲያወጣ ነው። እስከዚያ ማንኛውንም አቅራቢ ሥርዓቱ እንዴት እውቅና እንደሚያገኝ ይጠይቁ፤ ስድስቱ ጥያቄዎቻችን ይሸፍኑታል።',
            ],
          },
          {
            p: [
              'ይህን ማብራሪያ የጻፈው አራቱንም ቁጥሮች የሚያትም ካሽ ሬጅስተር የሚሸጠው ኢዚማዝ ነው። ለምግብ ቤት ባለቤቶች የተጻፈ ነው እንጂ የሕግ ወይም የታክስ ምክር አይደለም፤ ስለ ምዝገባዎ የሂሳብ ባለሙያዎ ወይም የገቢዎች ሚኒስቴር ነው የሚያውቀው።',
            ],
          },
          { h: 'ራስዎ ያረጋግጡ' },
          {
            links: [
              { label: 'የገቢዎች ሚኒስቴር፣ ኢትዮጵያ', href: 'https://www.mor.gov.et/' },
              { label: 'ስለ መመሪያ 1142/2026 ያዘጋጀነው ማብራሪያ', href: '/am/guides/directive-1142-2026/' },
              {
                label: 'ስለ እውቅና ለማንኛውም አቅራቢ የሚጠየቁ ስድስት ጥያቄዎች',
                href: '/am/guides/accredited-sales-register-supplier/',
              },
              { label: 'የካሽ ሬጅስተር ማሽን ዋጋ በኢትዮጵያ', href: '/am/guides/cash-register-price-ethiopia/' },
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'directive-1142-2026',
    published: true,
    updated: '2026-09-09',
    about: 'Electronic Invoicing System Administration Directive No. 1142/2026 (Ethiopia)',
    text: {
      en: {
        /*
         * At position five on 29 impressions with no click, the result was being seen and passed
         * over. The number alone does not say what the directive is to someone who has only heard
         * it named; "e-invoicing" and "Ethiopia" do, and they are what the rest of the query is.
         */
        title: 'Directive 1142/2026: Ethiopia’s e-invoicing rules, explained',
        description:
          'Ethiopia’s e-invoicing Directive 1142/2026 in plain words: what a café or restaurant must do, which parts are in force, and what still waits on a date.',
        standfirst:
          'The Ministry of Revenues issued Electronic Invoicing System Administration Directive No. 1142/2026 in June 2026. It is in force. What it does not yet carry is a date for cafés and restaurants, and that distinction is the whole of what an owner needs to understand right now.',
        blocks: [
          { h: 'What the directive is' },
          {
            p: [
              'The directive governs two things at once: how an electronic invoice is issued, registered and corrected, and who is allowed to sell the software that does it. Most of its length is about the second. A sales register system has to be accredited before a taxpayer may lawfully use it, and the conditions on the supplier run to security clearance, a performance guarantee and a checksum proving the code has not changed since it was approved.',
              'For a restaurant, that division matters. Most of the obligations the directive creates fall on whoever built the system, not on the business ringing sales into it. What falls on the business is narrower and more practical.',
            ],
          },
          { h: 'Who it applies to' },
          {
            p: [
              'Article 19(1) makes a compliant electronic sales register mandatory for every taxpayer who keeps books of accounts under the tax law. That is the test, and it is worth being precise about: it is not turnover, and it is not sector. A taxpayer below the books-of-accounts threshold is outside the mandate and may still adopt one voluntarily, which the same article permits in as many words.',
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
          { h: 'What a compliant system has to do' },
          {
            p: [
              'Article 4 sets the conditions a sales register system is licensed against. They bind the system rather than the restaurant, but they are worth knowing, because they are what a restaurant is buying when it buys a system that can be used lawfully:',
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
              'Article 22 is the one to read twice, because it is where a restaurant is most likely to fall out of compliance without noticing. The system may fall back to manual invoices while registration is unavailable. Every one of those invoices then has to be registered with the Authority within 72 hours of the connection returning, quoting its own number.',
              'Seventy-two hours is short, it runs from the moment the system can register again rather than from when the invoice was written, and nothing about it is automatic. A restaurant that writes twenty paper invoices during an outage owes twenty registrations, and the clock on all of them starts together.',
            ],
          },
          { h: 'What to do about it now' },
          {
            p: [
              'Nothing about the commencement date is in a restaurant’s control, and there is no advantage in acting before the Authority names one. What is worth doing is the part that takes time regardless: knowing your four identifiers and having them recorded correctly, keeping the records the directive expects you to be able to produce, and satisfying yourself that whoever supplies your sales register is going to be accredited when the day comes. A system that is not accredited is not one you may lawfully sell through, and that is the supplier’s problem to solve before it becomes yours.',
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
              'አንቀጽ 19(1) በታክስ ሕጉ መሠረት የሂሳብ መዝገብ በሚይዝ በእያንዳንዱ ታክስ ከፋይ ላይ ተስማሚ የኤሌክትሮኒክ ሽያጭ መመዝገቢያ መጠቀምን አስገዳጅ ያደርጋል። መስፈርቱ ይህ ነው፤ የሽያጭ መጠን ወይም ዘርፍ አይደለም። የሂሳብ መዝገብ ከመያዝ ደረጃ በታች ያለ ታክስ ከፋይ ከግዴታው ውጭ ነው፤ ሆኖም በፈቃደኝነት መጠቀም ይችላል፤ ይህንም ተመሳሳዩ አንቀጽ በግልጽ ይፈቅዳል።',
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
          { h: 'ተስማሚ ሥርዓት ምን ማድረግ አለበት' },
          {
            p: [
              'አንቀጽ 4 የሽያጭ መመዝገቢያ ሥርዓት ፈቃድ የሚሰጥበትን ሁኔታዎች ያስቀምጣል። እነዚህ በሥርዓቱ ላይ እንጂ በምግብ ቤቱ ላይ የሚጣሉ አይደሉም፤ ሆኖም ማወቁ ይጠቅማል፤ ምክንያቱም ምግብ ቤት በሕጋዊ መንገድ መጠቀም የሚችለውን ካሽ ሬጅስተር ሲገዛ የሚገዛው ይህንን ነው፦',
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
    slug: 'qr-menu-is-not-a-sales-register',
    published: true,
    updated: '2026-09-09',
    about: 'QR menus and sales registers under Directive No. 1142/2026 (Ethiopia)',
    text: {
      en: {
        title: 'A QR menu is not a sales register',
        description:
          'What a digital menu does for a restaurant in Ethiopia, what it cannot do, and which of the two the Revenue Authority is asking about.',
        standfirst:
          'Ethiopia has a dozen QR menu products and several are free. They are worth what they cost and often more. They are also not the thing a tax authority means by a sales register, and a restaurant that has confused the two finds out at the worst moment.',
        blocks: [
          { h: 'What a menu app does well' },
          {
            p: [
              'A diner scans a code, reads the menu on their own phone, and sends an order to the kitchen without waiting for anyone. Prices change without reprinting anything. Photographs of the food do more than a description ever did. Restaurants adopt these products because they work, and none of what follows is an argument that they do not.',
              'What they are is a better way to take an order. The question is what happens to the money afterwards.',
            ],
          },
          { h: 'The money is cash' },
          {
            p: [
              'Most restaurant revenue in Ethiopia arrives as notes. A menu app has no drawer to open, no change to calculate, and no way to know what is in the drawer at closing time. Somebody counts, somebody remembers, and the difference between what was sold and what is in the box is a conversation rather than a number.',
              'A register exists for exactly that: it knows what the cash sales come to, so counting the drawer produces a variance instead of an argument.',
            ],
          },
          { h: 'Somebody took the order' },
          {
            p: [
              'An order that arrives from a phone belongs to a table, not to a person. When a sale is voided, a bill discounted, or a payment marked as taken and never reaches the register, the question an owner asks is who. A menu app has no answer, because it was never asked to have one.',
              'This is the loss owners describe when they describe losses. Not theft in the dramatic sense: a fortnight of small corrections that nobody can attribute.',
            ],
          },
          { h: 'The line will drop' },
          {
            p: [
              'A menu app is a URL. When the connection goes, the menu goes, the ordering goes, and service continues on paper with nothing recording it. A register that runs on a machine in the building keeps taking orders and printing receipts through the outage, because the sale is recorded where it happens.',
              'That is also what the law expects. Directive 1142/2026 permits manual invoices while registration is unavailable and requires every one of them to be registered within 72 hours of the connection returning. A restaurant needs a system that can produce that list. A menu app has no idea an outage occurred.',
            ],
          },
          { h: 'What the Authority is asking about' },
          {
            p: [
              'The directive regulates sales register systems: what a receipt must carry, what must be logged, and who may supply the software at all. A supplier has to be accredited before a taxpayer may lawfully use its system, and the conditions run to security clearance and a checksum proving the code has not changed.',
              'No QR menu product claims to be an accredited sales register, and none of them should: it is a different category with a different obligation attached. The distinction matters because a restaurant that has digitised its menu has not, by doing so, done anything about the directive.',
            ],
          },
          { h: 'You can have both' },
          {
            p: [
              'This is not an argument for throwing away something that works. If a menu product is earning its keep, keep it. What a restaurant also needs is a system of record: the thing that takes the money, names who took it, prints the receipt the law asks for, and can still do all three with the internet down.',
              'Easymaz includes a QR menu because a register that could not take an order from a phone would be missing an obvious feature. But the menu is one of five screens, and it is the least of them.',
            ],
          },
          {
            p: [
              'This is a summary written for restaurant owners, not legal advice. Directive 1142/2026 is the authority on itself, and your accountant or the Ministry of Revenues is the authority on how it applies to your business.',
            ],
          },
        ],
      },
      am: {
        title: 'የQR ሜኑ የሽያጭ መመዝገቢያ አይደለም',
        description:
          'በኢትዮጵያ ዲጂታል ሜኑ ለምግብ ቤት ምን ይሠራል፣ ምን አይሠራም፣ እና ከሁለቱ የትኛውን ነው የገቢዎች ባለስልጣን የሚጠይቀው።',
        standfirst:
          'በኢትዮጵያ ውስጥ አሥር ያህል የQR ሜኑ ምርቶች አሉ፤ አንዳንዶቹም ነጻ ናቸው። ከዋጋቸው በላይ ይጠቅማሉ። ሆኖም ታክስ ባለስልጣን «የሽያጭ መመዝገቢያ» ሲል የሚያመለክተው እነሱን አይደለም፤ ሁለቱን ያምታታ ምግብ ቤትም የሚያውቀው በጣም በማይመችበት ሰዓት ነው።',
        blocks: [
          { h: 'ሜኑ አፕ በደንብ የሚሠራው' },
          {
            p: [
              'ደንበኛ ኮድ ይቃኛል፤ ሜኑውን በራሱ ስልክ ያነባል፤ ማንንም ሳይጠብቅ ኦርደር ወደ ኩሽና ይልካል። ዋጋ ሲቀየር ምንም አይታተምም። የምግብ ፎቶ ከማንኛውም መግለጫ በላይ ይሠራል። ምግብ ቤቶች እነዚህን ምርቶች የሚወስዱት ስለሚሠሩ ነው፤ ከዚህ በታች ያለውም ሁሉ አይሠሩም የሚል ክርክር አይደለም።',
              'እነሱ ኦርደር የመቀበያ የተሻለ መንገድ ናቸው። ጥያቄው ከዚያ በኋላ ገንዘቡ ምን ይሆናል የሚለው ነው።',
            ],
          },
          { h: 'ገንዘቡ ጥሬ ነው' },
          {
            p: [
              'በኢትዮጵያ አብዛኛው የምግብ ቤት ገቢ በኖት ይመጣል። ሜኑ አፕ የሚከፈት ሳጥን የለውም፤ ተመላሽ አያሰላም፤ በመዝጊያ ሰዓት በካሽ ሬጅስተሩ ውስጥ ምን እንዳለ አያውቅም። አንድ ሰው ይቆጥራል፣ ሌላው ያስታውሳል፤ የተሸጠውና በሳጥኑ ውስጥ ያለው ልዩነትም ቁጥር ሳይሆን ክርክር ይሆናል።',
              'ካሽ ሬጅስተር የሚኖረው ለዚህ ነው፦ የጥሬ ገንዘብ ሽያጩን ስለሚያውቅ ሳጥኑን መቁጠር ክርክር ሳይሆን ልዩነት ያስገኛል።',
            ],
          },
          { h: 'ኦርደሩን የያዘ ሰው አለ' },
          {
            p: [
              'ከስልክ የመጣ ኦርደር የጠረጴዛ እንጂ የሰው አይደለም። ሽያጭ ሲሰረዝ፣ ሂሳብ ሲቀነስ፣ ወይም ክፍያ ተቀብሏል ተብሎ ወደ ካሽ ሬጅስተሩ ሳይደርስ ሲቀር ባለቤቱ የሚጠይቀው «ማን?» ብሎ ነው፤ ሜኑ አፕ ደግሞ መልስ የለውም፤ እንዲኖረው ተጠይቆ አያውቅምና።',
              'ባለቤቶች ኪሳራ ሲሉ የሚገልጹት ይህንን ነው። በአስደናቂ መልኩ ስርቆት ሳይሆን፦ ማንም ሊያመላክተው የማይችል የሁለት ሳምንት ትንንሽ እርማቶች።',
            ],
          },
          { h: 'መስመሩ ይቋረጣል' },
          {
            p: [
              'ሜኑ አፕ ማለት አንድ አድራሻ ነው። ግንኙነቱ ሲቋረጥ ሜኑውም ኦርደሩም አብረው ይሄዳሉ፤ አገልግሎቱ በወረቀት ይቀጥላል፤ የሚመዘግበው ግን የለም። በሕንጻው ውስጥ ባለ ማሽን ላይ የሚሠራ ካሽ ሬጅስተር ግን በመቋረጡ ውስጥም ኦርደር ይቀበላል፣ ደረሰኝም ያትማል፤ ሽያጩ የሚመዘገበው በተከናወነበት ቦታ ስለሆነ።',
              'ሕጉም የሚጠብቀው ይህንኑ ነው። መመሪያ 1142/2026 ምዝገባ በማይቻልበት ጊዜ በእጅ ደረሰኝ ይፈቅዳል፤ ግንኙነቱ ከተመለሰም በ72 ሰዓት ውስጥ እያንዳንዱ እንዲመዘገብ ይጠይቃል። ምግብ ቤት ያንን ዝርዝር ማውጣት የሚችል ሥርዓት ያስፈልገዋል። ሜኑ አፕ መቋረጥ መከሰቱን እንኳ አያውቅም።',
            ],
          },
          { h: 'ባለስልጣኑ የሚጠይቀው ምንድን ነው' },
          {
            p: [
              'መመሪያው የሚመራው የሽያጭ መመዝገቢያ ሥርዓቶችን ነው፦ ደረሰኝ ምን መያዝ እንዳለበት፣ ምን መመዝገብ እንዳለበት፣ እና ሶፍትዌሩን ማን ማቅረብ እንደሚችል። አቅራቢ ታክስ ከፋይ በሕጋዊ መንገድ ከመጠቀሙ በፊት እውቅና ማግኘት አለበት፤ ሁኔታዎቹም የደኅንነት ማረጋገጫና ኮዱ አለመቀየሩን የሚያሳይ ቼክሰም ያካትታሉ።',
              'ማንኛውም የQR ሜኑ ምርት እውቅና ያለው የሽያጭ መመዝገቢያ ነኝ አይልም፤ ማለትም የለበትም፤ የተለየ ምድብ ከተለየ ግዴታ ጋር ነው። ልዩነቱ የሚያስፈልገው ሜኑውን ዲጂታል ያደረገ ምግብ ቤት በዚያው ምክንያት ስለ መመሪያው ምንም እንዳላደረገ ስለሆነ ነው።',
            ],
          },
          { h: 'ሁለቱንም መያዝ ይቻላል' },
          {
            p: [
              'ይህ የሚሠራን ነገር ጣሉት የሚል ክርክር አይደለም። የሜኑ ምርትዎ ዋጋውን እያወጣ ከሆነ ይያዙት። ምግብ ቤት ተጨማሪ የሚያስፈልገው የመዝገብ ሥርዓት ነው፦ ገንዘቡን የሚቀበል፣ የተቀበለውን ሰው የሚሰይም፣ ሕጉ የሚጠይቀውን ደረሰኝ የሚያትም፣ እና ኢንተርኔት ሲጠፋም ሦስቱንም መሥራት የሚችል።',
              'ኢዚማዝ የQR ሜኑ አለው፤ ከስልክ ኦርደር መቀበል የማይችል ካሽ ሬጅስተር ግልጽ የሆነ ነገር ይጎድለዋልና። ሆኖም ሜኑው ከአምስቱ ስክሪኖች አንዱ ነው፤ ከሁሉም ያንሳል።',
            ],
          },
          {
            p: [
              'ይህ ለምግብ ቤት ባለቤቶች የተጻፈ ማጠቃለያ ነው እንጂ የሕግ ምክር አይደለም። ስለ ራሱ ሥልጣን ያለው መመሪያ 1142/2026 ራሱ ነው፤ በንግድዎ ላይ እንዴት ተፈጻሚ እንደሚሆን ደግሞ የሂሳብ ባለሙያዎ ወይም የገቢዎች ሚኒስቴር ነው።',
            ],
          },
        ],
      },
    },
  },
  {
    /*
     * The commercial guide of the four, and the one that answers a buying question rather than a
     * legal one: a restaurant comparing quotes wants to know what separates a register it may
     * lawfully use from one it may not, and the answer is a word — accredited — that no vendor's
     * price list explains.
     *
     * <p>What it may not say: that Easymaz is accredited. Nothing else on this site claims it and
     * this page will not be the first, because a claim about a register's legal standing is the
     * one a buyer checks and the one a competitor reports. What it says instead is what Easymaz
     * answers to the six questions, which is checkable, and leaves the status to a conversation.
     */
    slug: 'accredited-sales-register-supplier',
    published: true,
    updated: '2026-09-13',
    about: 'Sales register supplier accreditation under Directive No. 1142/2026 (Ethiopia)',
    text: {
      en: {
        title: 'How to check a sales register supplier is accredited',
        description:
          'Directive 1142/2026 approves the system and the supplier behind it. What that means when comparing quotes, and six questions to ask before buying.',
        standfirst:
          'Most of Directive 1142/2026 is not about restaurants. It is about who may sell a restaurant the machine, and it sets conditions a supplier has to meet before a taxpayer may lawfully register a sale through its system. That is a vendor problem until the day you have paid for the wrong one.',
        blocks: [
          { h: 'Two approvals, not one' },
          {
            p: [
              'Article 4 sets the conditions a sales register system is licensed against: the taxpayer’s own identifiers on the document, an audit log that records what was done and by whom and can be exported for an inspection, access that distinguishes a waiter from a cashier, encrypted transmission with a digital signature on what is sent, and geo-fencing where the point of sale moves.',
              'The supplier is held to conditions of its own. Those run to security clearance, a performance guarantee, and a checksum proving the code has not changed since it was approved. A restaurant buying a register is buying both approvals at once, and only one of them is visible in a demonstration.',
            ],
          },
          { h: 'Why this is the restaurant’s problem' },
          {
            p: [
              'Article 19(1) puts the obligation on the taxpayer who keeps books of accounts, not on the company that wrote the software. The supplier’s accreditation is the supplier’s to obtain; the duty to issue a valid invoice is yours, and a system that is not accredited is not one you may lawfully sell through.',
              'So the cost of a system that cannot be accredited is not the refund. It is the second purchase, the menu typed in again, the staff retrained, and the stretch in between where the receipts you are handing out are not the ones the law asks for.',
            ],
          },
          { h: 'Six questions to ask any supplier' },
          {
            list: [
              'Under what accreditation is the system registered, and in whose name?',
              'Has it been submitted for inspection, and what stage is that at today?',
              'Does the receipt carry all four identifiers (TIN, VAT registration, FS number and machine registration code) on the printed slip and on the customer’s phone?',
              'Does the audit log export in a form an inspector can read, and can I get at it without asking you?',
              'What happens to my records if your accreditation is refused or withdrawn?',
              'Can the register keep selling with the line down, and does it track the 72 hours the law then gives me?',
            ],
          },
          {
            p: [
              'The fifth is the one that separates the answers. A system that keeps its records on a supplier’s server, under a subscription, has an answer to it that involves trusting the supplier. A system that keeps them in the restaurant has an answer that does not.',
            ],
          },
          { h: 'Nothing has a date yet, and that is not a reason to buy badly' },
          {
            p: [
              'Article 29 leaves commencement to a schedule the Authority has not published for this sector, so no café in Addis is late for anything today. What that buys is the chance to make the decision once. A register bought this year on price alone is a register bought again when the schedule arrives.',
            ],
          },
          { h: 'What Easymaz answers' },
          {
            p: [
              'Easymaz is built to the directive rather than adapted to it, which is the whole of the difference the six questions are asking about. It is not yet accredited, and it does not yet register receipts with the Authority: that switches on when the Authority publishes its transmission specification. Receipts carry the four identifiers, on the slip and on the phone, dated in the Ethiopian calendar. Every receipt, cancellation and refund goes into an audit log that exports. Sales are recorded on the register in the restaurant, so the answer to the fifth question is that the records are already where they would have to be sent. It keeps selling through a power cut and an outage, and it times the 72 hours afterwards.',
              'Put the six questions to us the way you would put them to anybody else quoting you. The ones about the system have answers you can check on a machine in your own dining room.',
              'This is a summary written for restaurant owners, not legal advice. Directive 1142/2026 is the authority on itself, and your accountant or the Ministry of Revenues is the authority on how it applies to your business.',
            ],
          },
        ],
      },
      am: {
        title: 'የሽያጭ መመዝገቢያ አቅራቢ እውቅና እንዳለው እንዴት ማረጋገጥ ይቻላል',
        description:
          'መመሪያ 1142/2026 ሥርዓቱንም ከኋላው ያለውን አቅራቢም ያጸድቃል። ይህ ዋጋ ለሚያወዳድር ካፌና ምግብ ቤት ምን ማለት ነው፣ ከመግዛትዎ በፊትም መጠየቅ ያለብዎት ስድስት ጥያቄዎች።',
        standfirst:
          'የመመሪያ 1142/2026 አብዛኛው ክፍል ስለ ምግብ ቤቶች አይደለም። ማሽኑን ለምግብ ቤት መሸጥ ስለሚችለው ነው፤ ታክስ ከፋይ በሥርዓቱ በኩል ሽያጭ በሕጋዊ መንገድ ከመመዝገቡ በፊት አቅራቢው ማሟላት ያለበትን ሁኔታዎችም ያስቀምጣል። ይህ የተሳሳተውን ሥርዓት እስኪከፍሉ ድረስ የአቅራቢው ጉዳይ ነው።',
        blocks: [
          { h: 'ሁለት ማጽደቅ እንጂ አንድ አይደለም' },
          {
            p: [
              'አንቀጽ 4 የሽያጭ መመዝገቢያ ሥርዓት ፈቃድ የሚያገኝበትን ሁኔታዎች ያስቀምጣል፦ የታክስ ከፋዩ መለያዎች በሰነዱ ላይ፣ የተከናወነውንና ያከናወነውን ሰው የሚመዘግብና ለምርመራ መውጣት የሚችል ኦዲት ሎግ፣ አስተናጋጅንና ካሸርን የሚለይ መዳረሻ፣ የተመሰጠረ ግንኙነትና በሚተላለፈው ላይ ዲጂታል ፊርማ፣ እንዲሁም የሽያጭ ነጥቡ ተንቀሳቃሽ ሲሆን ጂኦ-ፌንሲንግ።',
              'በአቅራቢው ላይም የራሱ ሁኔታዎች ይጣላሉ። እነሱም የደኅንነት ማረጋገጫ፣ የመልካም አፈጻጸም ዋስትና፣ እና ኮዱ ከጸደቀ በኋላ አለመለወጡን የሚያረጋግጥ ቼክሰም ናቸው። ካሽ ሬጅስተር የሚገዛ ምግብ ቤት ሁለቱንም ማጽደቅ በአንድ ላይ እየገዛ ነው፤ ከሁለቱ የሚታየው ግን በማሳያ ላይ አንዱ ብቻ ነው።',
            ],
          },
          { h: 'ይህ ለምን የምግብ ቤቱ ጉዳይ ሆነ' },
          {
            p: [
              'አንቀጽ 19(1) ግዴታውን የሚጥለው የሂሳብ መዝገብ በሚይዘው ታክስ ከፋይ ላይ እንጂ ሶፍትዌሩን በጻፈው ኩባንያ ላይ አይደለም። የአቅራቢው እውቅና የአቅራቢው ሥራ ነው፤ ተስማሚ ደረሰኝ የመስጠት ግዴታው ግን የእርስዎ ነው፤ እውቅና የሌለው ሥርዓት ደግሞ በሕጋዊ መንገድ ሊሸጡበት የሚችሉት አይደለም።',
              'ስለዚህ እውቅና ሊያገኝ የማይችል ሥርዓት የሚያስከፍለው ተመላሽ ገንዘቡን አይደለም። ሁለተኛውን ግዢ፣ ሜኑውን እንደገና መተየብን፣ ሠራተኛውን እንደገና ማሠልጠንን፣ እና በመሃል ላይ የሚሰጡት ደረሰኝ ሕጉ የሚጠይቀው ያልሆነበትን ጊዜ ነው።',
            ],
          },
          { h: 'ማንኛውንም አቅራቢ የሚጠይቋቸው ስድስት ጥያቄዎች' },
          {
            list: [
              'ሥርዓቱ በምን እውቅና፣ በማን ስም ተመዝግቧል?',
              'ለምርመራ ቀርቧል? ዛሬ በምን ደረጃ ላይ ነው?',
              'ደረሰኙ አራቱንም መለያዎች (ቲን፣ የተእታ ምዝገባ፣ የደረሰኝ ቁጥርና የማሽን ምዝገባ ኮድ) በታተመው ወረቀትም በደንበኛው ስልክም ላይ ይይዛል?',
              'ኦዲት ሎጉ መርማሪ ሊያነበው በሚችል መልኩ ይወጣል? እናንተን ሳልጠይቅ ማግኘት እችላለሁ?',
              'እውቅናችሁ ከተከለከለ ወይም ከተነሳ የእኔ መዝገቦች ምን ይሆናሉ?',
              'መስመሩ ሲቋረጥ መመዝገቢያው መሸጥ ይቀጥላል? ከዚያም ሕጉ የሚሰጠኝን 72 ሰዓት ይቆጥራል?',
            ],
          },
          {
            p: [
              'መልሶቹን የሚለየው አምስተኛው ነው። መዝገቦቹን በደንበኝነት ምዝገባ በአቅራቢው ሰርቨር ላይ የሚያስቀምጥ ሥርዓት የሚሰጠው መልስ አቅራቢውን ማመንን ይጠይቃል። በምግብ ቤቱ ውስጥ የሚያስቀምጥ ሥርዓት የሚሰጠው መልስ ግን አይጠይቅም።',
            ],
          },
          { h: 'ገና ቀን የለውም፤ ይህ ግን መጥፎ ግዢ ለመግዛት ምክንያት አይደለም' },
          {
            p: [
              'አንቀጽ 29 መጀመሪያውን ባለስልጣኑ ለሚያወጣው መርሐ ግብር ይተዋል፤ ለዚህ ዘርፍ ደግሞ ገና አልወጣም። ስለዚህ ዛሬ በአዲስ አበባ ያለ ካፌ ለምንም አልዘገየም። ይህ የሚሰጠው ዕድል ውሳኔውን አንድ ጊዜ የማድረግ ነው። ዘንድሮ በዋጋ ብቻ የተገዛ መመዝገቢያ መርሐ ግብሩ ሲመጣ እንደገና የሚገዛ መመዝገቢያ ነው።',
            ],
          },
          { h: 'ኢዚማዝ የሚመልሰው' },
          {
            p: [
              'ኢዚማዝ ለመመሪያው ተስተካክሎ ሳይሆን ለመመሪያው ተብሎ የተሠራ ነው፤ ስድስቱ ጥያቄዎች የሚጠይቁትም ልዩነት ይኸው ነው። ገና እውቅና አላገኘም፤ ደረሰኞችንም ገና ለባለሥልጣኑ አያስመዘግብም፤ ይህ ባለሥልጣኑ የማስተላለፊያ ዝርዝሩን ሲያወጣ ይጀምራል። ደረሰኞች አራቱን መለያዎች በወረቀቱም በስልኩም ላይ ይይዛሉ፤ በኢትዮጵያ ዘመን አቆጣጠርም ተጻፈው። እያንዳንዱ ደረሰኝ፣ ስረዛና ተመላሽ ወደ ሚወጣ ኦዲት ሎግ ይገባል። ሽያጭ የሚመዘገበው በምግብ ቤቱ ውስጥ ባለው መመዝገቢያ ላይ ነው፤ ስለዚህ የአምስተኛው ጥያቄ መልስ መዝገቦቹ መሄድ ወደሚገባቸው ቦታ አስቀድመው መድረሳቸው ነው። መብራትና መስመር ሲቋረጡ መሸጡን ይቀጥላል፤ ከዚያም 72 ሰዓቱን ይቆጥራል።',
              'ስድስቱን ጥያቄዎች ዋጋ ለሚሰጥዎት ለማንኛውም ሰው እንደሚጠይቁት ሁሉ ለእኛም ይጠይቁን። ስለ ሥርዓቱ ያሉት መልሶች በራስዎ ምግብ ቤት ውስጥ ባለ ማሽን ላይ የሚረጋገጡ ናቸው።',
              'ይህ ለምግብ ቤት ባለቤቶች የተጻፈ ማጠቃለያ ነው እንጂ የሕግ ምክር አይደለም። ስለ ራሱ ሥልጣን ያለው መመሪያ 1142/2026 ራሱ ነው፤ በንግድዎ ላይ እንዴት ተፈጻሚ እንደሚሆን ደግሞ የሂሳብ ባለሙያዎ ወይም የገቢዎች ሚኒስቴር ነው።',
            ],
          },
        ],
      },
    },
  },
  {
    slug: 'manual-invoices-72-hours',
    published: true,
    updated: '2026-09-09',
    about: 'Manual invoices under Article 22 of Directive No. 1142/2026 (Ethiopia)',
    text: {
      en: {
        title: 'Paper invoices during an outage, and the 72 hours after',
        description:
          'When Article 22 allows manual QR invoices in an outage, what must happen within 72 hours of the line returning, and how to keep the count straight.',
        standfirst:
          'Every sales register loses its connection eventually. Directive 1142/2026 expects that and permits paper, under conditions, but it attaches a duty to each invoice written that way and a clock that starts when the line comes back. The clock is the part restaurants miss.',
        blocks: [
          { h: 'When paper is allowed' },
          {
            p: [
              'Article 22 permits manual invoices carrying a QR code, and it is specific about when. It is not a convenience for a busy service or a broken printer. The conditions it lists are:',
            ],
          },
          {
            list: [
              'The Electronic Invoice Registration System is not functioning.',
              'The Authority has notified taxpayers, through public media, that the system is down for a known reason or through force majeure.',
              'The sales register software runs offline and its stock of registered backup invoices is exhausted, with no more obtainable.',
              'The nature of the business is such that not issuing an invoice during the interruption would mean losing the sale.',
            ],
          },
          {
            p: [
              'The last of those is the one a restaurant relies on. A diner who has finished a meal is not going to wait at the door while a line comes back, and the directive accepts that rather than pretending otherwise.',
            ],
          },
          { h: 'The 72 hours' },
          {
            p: [
              'This is the duty attached to the paper. Within 72 hours after the problem is resolved and the connection to the Authority’s Electronic Invoice Registration System is restored, every transaction executed on a manual QR invoice has to be registered in that system, quoting the invoice number.',
              'Three details in that sentence decide whether a restaurant complies. The clock starts when the connection returns, not when the invoice was written, so a three-day outage does not consume any of it. Every invoice is registered individually and against its own number, so twenty paper invoices are twenty registrations. And the whole batch shares one deadline, which is what makes a long outage dangerous: the work grows while the time to do it stays at 72 hours.',
            ],
          },
          { h: 'What that means on a Saturday night' },
          {
            p: [
              'The failure mode is not the outage. It is the Monday after one. Service continues on paper, the line comes back at some point that nobody notices precisely, and the stack of invoices sits by the register until somebody has an afternoon. By then the 72 hours may have run, and nothing in the building has said so.',
              'What prevents that is unglamorous: write down each invoice as it is issued rather than reconstructing the stack afterwards, know the moment registration became possible again, and count what is still outstanding against that moment rather than against a feeling of how long ago it was.',
            ],
          },
          { h: 'Who has to do it' },
          {
            p: [
              'The duty is the taxpayer’s. A supplier can build a system that records each paper invoice, times the deadline and files them when the specification for filing exists, but the obligation to register sits with the business that made the sale, and it is the business that answers for a missed one.',
              'Filing itself is done in the Authority’s own Electronic Invoice Registration System, and the reference it returns is the proof the invoice was registered. Keep those references with the invoices they belong to. A registration nobody can evidence is, on an inspection, a registration that did not happen.',
            ],
          },
          { h: 'A working practice' },
          {
            list: [
              'Record every paper invoice as it is written: its number, the total, the tax on it, and the time.',
              'Note when the connection came back. That moment starts the clock for every invoice in the outage.',
              'Register each one in the Authority’s system, quoting its number, and keep the reference you get back.',
              'Keep the paper. The invoice the customer holds and the record you registered from should agree.',
            ],
          },
          {
            p: [
              'This is a summary written for restaurant owners, not legal advice. Article 22 is the authority on itself, and your accountant or the Ministry of Revenues is the authority on how it applies to your business.',
            ],
          },
        ],
      },
      am: {
        title: 'በመቋረጥ ጊዜ የወረቀት ደረሰኝ፣ እና ከዚያ በኋላ ያሉት 72 ሰዓታት',
        description:
          'አንቀጽ 22 ምግብ ቤት ወደ በእጅ የQR ደረሰኝ እንዲመለስ የሚፈቅደው መቼ ነው፣ ግንኙነቱ ከተመለሰ በ72 ሰዓት ውስጥ ምን መደረግ አለበት፣ እና ቁጥሩን እንዴት መያዝ ይቻላል።',
        standfirst:
          'ማንኛውም ካሽ ሬጅስተር በአንድ ወቅት ግንኙነቱን ያጣል። መመሪያ 1142/2026 ይህን ያውቃል፤ በሁኔታዎች ላይ ተመሥርቶ ወረቀት ይፈቅዳል፤ ሆኖም በዚያ መንገድ ለሚጻፍ ለእያንዳንዱ ደረሰኝ ግዴታና መስመሩ ሲመለስ የሚጀምር ሰዓት ያስቀምጣል። ምግብ ቤቶች የሚያመልጣቸው ይህ ሰዓት ነው።',
        blocks: [
          { h: 'ወረቀት መቼ ይፈቀዳል' },
          {
            p: [
              'አንቀጽ 22 የQR ኮድ ያለው በእጅ ደረሰኝ እንዲጠቀሙ ይፈቅዳል፤ መቼ እንደሆነም በግልጽ ያስቀምጣል። ለተጨናነቀ አገልግሎት ወይም ለተበላሸ ማተሚያ የሚሆን አማራጭ አይደለም። የተዘረዘሩት ሁኔታዎች፦',
            ],
          },
          {
            list: [
              'የኤሌክትሮኒክ ደረሰኝ መመዝገቢያ ሥርዓቱ አገልግሎት በማይሰጥበት ጊዜ።',
              'ባለስልጣኑ በሚታወቅ ምክንያት ወይም በአስገዳጅ ሁኔታ ሥርዓቱ እንዳልሠራ በሕዝብ መገናኛ ብዙኃን ለታክስ ከፋዮች ሲያሳውቅ።',
              'የሽያጭ መመዝገቢያ ሶፍትዌሩ ከቀጥታ ግንኙነት ውጭ የሚሠራ ሆኖ የተመዘገበው የመጠባበቂያ ደረሰኝ ሙሉ በሙሉ አልቆ ተጨማሪ ማግኘት ካልተቻለ።',
              'የንግዱ ባሕርይ በመቋረጡ ወቅት ደረሰኝ አለመቁረጥ ግብይቱን የሚያሳጣ ከሆነ።',
            ],
          },
          {
            p: [
              'ምግብ ቤት የሚደገፈው በመጨረሻው ላይ ነው። ምግቡን የጨረሰ ደንበኛ መስመር እስኪመለስ በበሩ ላይ አይጠብቅም፤ መመሪያውም ይህን ሳይክድ ይቀበላል።',
            ],
          },
          { h: 'ሰባ ሁለቱ ሰዓታት' },
          {
            p: [
              'ከወረቀቱ ጋር የተያያዘው ግዴታ ይህ ነው። ችግሩ ከተፈታና ከባለስልጣኑ የኤሌክትሮኒክ ደረሰኝ መመዝገቢያ ሥርዓት ጋር ያለው ግንኙነት ከተመለሰ በ72 ሰዓት ውስጥ፣ በበእጅ የQR ደረሰኝ የተከናወነ እያንዳንዱ ግብይት የደረሰኙን ቁጥር በማጣቀስ በዚያ ሥርዓት መመዝገብ አለበት።',
              'በዚህ ዓረፍተ ነገር ውስጥ ሦስት ነጥቦች ተገዢነትን ይወስናሉ። ሰዓቱ የሚጀምረው ግንኙነቱ ሲመለስ እንጂ ደረሰኙ ሲጻፍ አይደለም፤ ስለዚህ የሦስት ቀን መቋረጥ ከጊዜው አይበላም። እያንዳንዱ ደረሰኝ በራሱ ቁጥር ተለይቶ ይመዘገባል፤ ሃያ የወረቀት ደረሰኝ ሃያ ምዝገባ ነው። ሁሉም ደግሞ አንድ የጊዜ ገደብ ይጋራሉ፤ ረዥም መቋረጥ አደገኛ የሚሆነውም ለዚህ ነው፦ ሥራው እየበዛ ጊዜው 72 ሰዓት ሆኖ ይቀራል።',
            ],
          },
          { h: 'ቅዳሜ ማታ ምን ማለት ነው' },
          {
            p: [
              'ችግሩ መቋረጡ አይደለም፤ ከመቋረጡ በኋላ ያለው ሰኞ ነው። አገልግሎቱ በወረቀት ይቀጥላል፤ መስመሩ ማንም በትክክል ባላስተዋለው ሰዓት ይመለሳል፤ የደረሰኞቹ ክምር ደግሞ ሰው እስኪገኝ ድረስ ካሽ ሬጅስተሩ አጠገብ ይቀመጣል። እስከዚያ 72 ሰዓቱ አልፎ ሊሆን ይችላል፤ በሕንጻው ውስጥ ያንን የሚናገር ምንም ነገር የለም።',
              'ይህን የሚከለክለው ቀላል ልማድ ነው፦ እያንዳንዱን ደረሰኝ ኋላ ከመሰብሰብ ይልቅ ሲቆረጥ ወዲያው መመዝገብ፣ ምዝገባ የተቻለበትን ሰዓት ማወቅ፣ እና የቀረውን ብዛት በስሜት ሳይሆን በዚያ ሰዓት ላይ ተመሥርቶ መቁጠር።',
            ],
          },
          { h: 'ግዴታው የማን ነው' },
          {
            p: [
              'ግዴታው የታክስ ከፋዩ ነው። አቅራቢ እያንዳንዱን የወረቀት ደረሰኝ የሚመዘግብ፣ የጊዜ ገደቡን የሚቆጥርና ዝርዝሩ ሲወጣ የሚያስመዘግብ ሥርዓት ሊሠራ ይችላል፤ ሆኖም የማስመዝገብ ኃላፊነት ሽያጩን ባደረገው ንግድ ላይ ነው፤ ስለቀረውም የሚጠየቀው ንግዱ ነው።',
              'ምዝገባው ራሱ የሚከናወነው በባለስልጣኑ የኤሌክትሮኒክ ደረሰኝ መመዝገቢያ ሥርዓት ውስጥ ነው፤ የሚሰጠው ማጣቀሻም ደረሰኙ መመዝገቡን የሚያረጋግጥ ማስረጃ ነው። እነዚያን ማጣቀሻዎች ከየደረሰኞቻቸው ጋር ያስቀምጡ። በምርመራ ጊዜ ማስረጃ የሌለው ምዝገባ እንዳልተደረገ ይቆጠራል።',
            ],
          },
          { h: 'የሚሠራ ልማድ' },
          {
            list: [
              'እያንዳንዱን የወረቀት ደረሰኝ ሲጻፍ ወዲያው ይመዝግቡ፦ ቁጥሩን፣ ጠቅላላውን፣ ታክሱንና ሰዓቱን።',
              'ግንኙነቱ የተመለሰበትን ሰዓት ይመዝግቡ። ያ ሰዓት ለሁሉም ደረሰኞች ጊዜውን ይጀምራል።',
              'እያንዳንዱን በባለስልጣኑ ሥርዓት ውስጥ ቁጥሩን በማጣቀስ ያስመዝግቡ፤ የተመለሰውንም ማጣቀሻ ይያዙ።',
              'ወረቀቱን ይጠብቁ። ደንበኛው የያዘው ደረሰኝና እርስዎ ያስመዘገቡበት መዝገብ መስማማት አለባቸው።',
            ],
          },
          {
            p: [
              'ይህ ለምግብ ቤት ባለቤቶች የተጻፈ ማጠቃለያ ነው እንጂ የሕግ ምክር አይደለም። ስለ ራሱ ሥልጣን ያለው አንቀጽ 22 ራሱ ነው፤ በንግድዎ ላይ እንዴት ተፈጻሚ እንደሚሆን ደግሞ የሂሳብ ባለሙያዎ ወይም የገቢዎች ሚኒስቴር ነው።',
            ],
          },
        ],
      },
    },
  },
];

/** The ones that ship. Everything that builds, links or lists a guide goes through this. */
export const publishedGuides = (): Guide[] => GUIDES.filter((g) => g.published);

export const guideBySlug = (slug: string): Guide | undefined =>
  publishedGuides().find((g) => g.slug === slug);
