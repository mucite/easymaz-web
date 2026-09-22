import type { Lang } from '../i18n';
import type { Block } from './guides';

/**
 * The register, argued for the room it stands in.
 *
 * <p>Why these exist: the home page makes one argument — a sale nobody can deny, a receipt the
 * directive accepts — and it makes it for a café with tables. A bar owner reading it is being sold
 * table service; a hotel is being sold one outlet; a juice house is being sold a QR menu for
 * tables it does not have. Each is a different reason to buy, and the search that finds them is
 * different too: "bar POS", "ሆቴል ካሽ ሬጅስተር", "ጭማቂ ቤት".
 *
 * <p>What a page here has to do to deserve its URL: say something the register page cannot. If one
 * of these ever reduces to the register page with a noun swapped, it is a doorway, and Google's
 * penalty for doorways is not applied to the page — it is applied to the site. That is the test
 * for adding a fourth, and it is why there is no supermarket page: nothing in this product scans a
 * barcode, weighs anything or counts stock, so a retail page could only be written by claiming
 * things that are not true.
 *
 * <p>Every page also carries what the product does **not** do for that venue. A bar page that goes
 * quiet about stock control, or a hotel page that lets a reader assume room posting, sells one
 * system and loses the customer on the day it is installed. The limitation belongs where the buyer
 * is deciding, not in a clause they find afterwards.
 *
 * <p>Same block vocabulary as the guides — a heading, a run of paragraphs, a list — so both
 * languages are typed identically and neither can drift into markup the design does not cover.
 */
export type VenueText = {
  /** The <title> and the h1. Under about 60 characters, so search does not truncate it. */
  title: string;
  /** The meta description. One sentence that answers the query. */
  description: string;
  /** The standfirst under the h1. */
  standfirst: string;
  blocks: Block[];
  /** Shown on the page and carried into the FAQPage graph. Never one without the other. */
  faq: { q: string; a: string }[];
};

export type Venue = {
  slug: string;
  /** How this page is linked to, from the register page and from a sibling. One or two words. */
  navLabel: Record<Lang, string>;
  published: boolean;
  /** ISO date, for the sitemap's lastmod. */
  updated: string;
  text: Record<Lang, VenueText>;
};

export const VENUES: Venue[] = [
  {
    slug: 'bars',
    navLabel: { en: 'Bars', am: 'ባርና ቡና ቤት' },
    published: true,
    updated: '2026-09-22',
    text: {
      en: {
        title: 'What a bar needs from a sales register',
        description:
          'A bar loses money between the bottle and the till, not on the menu. What a sales register can name — who poured it, who rang it, what closed the evening — and the one thing it cannot.',
        standfirst:
          'The argument for a register in a restaurant is the kitchen: an order that reaches the cook and a bill that matches it. A bar has no kitchen in that sense. Drink goes from a shelf to a glass in four seconds, and whether it was recorded is a decision somebody made inside those four seconds. That is the whole problem, and it is worth being exact about which half of it software solves.',
        blocks: [
          { h: 'Where the money actually goes' },
          {
            p: [
              'Almost none of it leaves as theft in the dramatic sense. It leaves as a round poured for a friend of the house, a tab that stayed open until the customer had gone, a cash sale rung as nothing because the queue was three deep, and a bottle that finishes a week earlier than the till says it should have. Each one is small. A bar working six nights has a few hundred of them a month.',
              'None of it shows in a day’s total, because a day’s total is whatever was rung. It becomes visible only when the figure rung is attached to a person and an hour, and that is the one thing a paper pad and a drawer full of cash cannot do.',
            ],
          },
          { h: 'What the register can name' },
          {
            list: [
              'Every drink, under the name of whoever rang it. Nobody shares a login, so nobody shares the blame.',
              'Drinks printing at the bar and food printing in the kitchen as separate tickets, so the bar is not reading a docket for a plate of tibs.',
              'What each bartender and each cashier took by the end of the night, split into cash, mobile payment and what is still owed on a table nobody closed.',
              'The hours the bar actually earns in — usually two of them — which is what the rota should follow.',
              'A receipt carrying your TIN, your VAT number, the FS number and the machine registration code, dated in the Ethiopian calendar: the same slip Directive 1142/2026 asks for anywhere else.',
            ],
          },
          { h: 'What it cannot do, plainly' },
          {
            p: [
              'Easymaz does not count what is left in the bottle. There is no stock control in it, no pour measurement, and no variance report between what went out and what was sold. If a bottle leaves the shelf and nothing is rung, the register records nothing, because as far as it is concerned nothing happened.',
              'What changes is that the gap stops being a suspicion and becomes arithmetic. The till says exactly what was sold, by whom, at what hour. You count the shelf. The difference between those two numbers is a fact about a particular person on a particular night, and a bar where that number is read out on Monday morning is a different bar within a month. Anyone selling you software that promises to close the gap by itself is selling you a stock system, and should be asked what it does when the count is taken by the same hand that poured.',
            ],
          },
          { h: 'The night the power goes' },
          {
            p: [
              'A bar trades in the evening, which is when the line is worst and a cut is most likely. The register sits in the room rather than in the cloud, and the UPS in the equipment package carries the machine and the printer, so a cut does not end the night: drinks go on being rung and receipts go on printing.',
              'What the outage changes is paperwork. Article 22 of the directive permits manual invoices while registration is unavailable and gives you 72 hours from the moment it returns to file every one of them. Easymaz keeps that list, so what gets filed is what happened rather than what somebody remembers.',
            ],
          },
          { h: 'A bar and a restaurant on one account' },
          {
            p: [
              'A bar that is also a kitchen, or a bar and a restaurant under one owner, is two registers reporting separately into one set of numbers. Each room counts as a restaurant on the price list — its own licence, its own equipment — and support moves to the Enterprise rate once there are two of them.',
            ],
          },
        ],
        faq: [
          {
            q: 'Does Easymaz track liquor stock or pour sizes?',
            a: 'No. It records what was sold and who sold it. It does not count bottles, measure pours or report variance. The count stays yours; what the register adds is an exact figure to count against, attached to a name and an hour.',
          },
          {
            q: 'Can drinks print at the bar and food print in the kitchen?',
            a: 'Yes. Tickets are routed by station, so one order prints its drinks at the bar and its food in the kitchen, each on its own printer.',
          },
          {
            q: 'Can a table stay open across the evening?',
            a: 'Yes. A table holds its orders until it is settled, and anything still open appears in the closing report as owed rather than taken, under the name of whoever opened it.',
          },
        ],
      },
      am: {
        title: 'ለባርና ቡና ቤት የሚሆን ካሽ ሬጅስተር',
        description:
          'ባር ገንዘብ የሚያጣው በሜኑ ላይ ሳይሆን ከጠርሙሱ እስከ ካሽ ሬጅስተሩ ባለው መንገድ ነው። ሬጅስተሩ ማን እንደሸጠ፣ ማን እንደተቀበለ፣ ምሽቱም በስንት እንደተዘጋ ይሰይማል፤ ማድረግ የማይችለውንም እንናገራለን።',
        standfirst:
          'ለምግብ ቤት የሚቀርበው ምክንያት ኩሽናው ነው፦ ኦርደሩ አብሳዩ ዘንድ ይደርሳል፤ ሂሳቡም ከዚያ ጋር ይመሳሰላል። ባር ግን በዚያ አነጋገር ኩሽና የለውም። መጠጥ ከመደርደሪያው ወደ ብርጭቆው በአራት ሰከንድ ይወርዳል፤ ተመዘገበም አልተመዘገበም በዚያ አራት ሰከንድ ውስጥ የሚወሰን ውሳኔ ነው። ችግሩ ይኸው ነው፤ ከዚህ ውስጥ ሶፍትዌር የትኛውን ግማሽ እንደሚፈታ በግልጽ መናገር ይገባል።',
        blocks: [
          { h: 'ገንዘቡ በእውነት የሚወጣበት' },
          {
            p: [
              'አብዛኛው በስርቆት መልክ አይደለም። ለወዳጅ የተጠጣ አንድ ዙር፣ ደንበኛው እስኪሄድ ድረስ ያልተዘጋ ጠረጴዛ፣ ተራው ሦስት ሰው ስለሆነ ብር ተቀብሎ ያልተመዘገበ ሽያጭ፣ እና በስሌቱ ከሚያልቅበት ቀን በአንድ ሳምንት ቀድሞ ያለቀ ጠርሙስ ነው። እያንዳንዱ ትንሽ ነው። በሳምንት ስድስት ቀን የሚሠራ ባር ግን በወር መቶዎች አሉት።',
              'ይህ ሁሉ በቀኑ ድምር ውስጥ አይታይም፤ ምክንያቱም የቀኑ ድምር የተመዘገበውን ብቻ ስለሚይዝ ነው። የሚታየው የተመዘገበው ቁጥር ከሰውና ከሰዓት ጋር ሲገናኝ ብቻ ነው፤ ይህን ደግሞ የወረቀት ቢልም በገንዘብ የተሞላ ሳጥንም ሊሰጥዎ አይችልም።',
            ],
          },
          { h: 'ሬጅስተሩ የሚሰይመው' },
          {
            list: [
              'እያንዳንዱ መጠጥ፣ የመዘገበውን ሰው ስም ይዞ። ማንም መለያ አይጋራም፤ ስለዚህ ኃላፊነትም አይጋራም።',
              'መጠጥ በባር፣ ምግብ በኩሽና በተለያየ ቲኬት ይታተማል፤ ስለዚህ በባሩ ያለው ሰው የጥብስ ዶኬት አያነብም።',
              'የምሽቱ መጨረሻ እያንዳንዱ ባርተንደርና ካሸር ስንት እንደተቀበለ፤ በጥሬ ገንዘብ፣ በሞባይል ክፍያ፣ እና ገና ባልተዘጋ ጠረጴዛ ላይ የቀረው ተለይቶ።',
              'ባሩ በእውነት የሚያገኝባቸው ሰዓታት — ብዙውን ጊዜ ሁለት ናቸው — የሠራተኛ ተረኛነት ሊከተል የሚገባው እነሱን ነው።',
              'ቲንዎን፣ የተእታ ቁጥርዎን፣ FS እና MRC ይዞ በኢትዮጵያ ዘመን አቆጣጠር የተቀመጠ ደረሰኝ፤ መመሪያ ቁጥር 1142/2026 በሌላም ቦታ የሚጠይቀው ያው ወረቀት።',
            ],
          },
          { h: 'ማድረግ የማይችለው፣ በግልጽ' },
          {
            p: [
              'ኢዚማዝ በጠርሙሱ ውስጥ የቀረውን አይቆጥርም። የዕቃ ክምችት አያያዝ የለውም፣ የመጠጥ ልክ መለኪያ የለውም፣ በወጣውና በተሸጠው መካከል ያለውን ልዩነት የሚያሳይ ሪፖርትም የለውም። ጠርሙስ ከመደርደሪያው ወጥቶ ምንም ካልተመዘገበ ሬጅስተሩ ምንም አያውቅም፤ ለእሱ ምንም አልተፈጸመም።',
              'የሚቀይረው ነገር አለ፦ ልዩነቱ ከጥርጣሬ ወደ ሒሳብ ይወርዳል። ሬጅስተሩ ምን ያህል እንደተሸጠ፣ በማን፣ በስንት ሰዓት በትክክል ይናገራል። መደርደሪያውን እርስዎ ይቆጥራሉ። በሁለቱ ቁጥሮች መካከል ያለው ልዩነት ስለ አንድ ሰውና ስለ አንድ ምሽት የሚናገር ተጨባጭ ሐቅ ነው፤ ይህ ቁጥር ሰኞ ጠዋት የሚነበብበት ባር በአንድ ወር ውስጥ ሌላ ባር ይሆናል። ይህን ልዩነት ራሱ የሚዘጋ ሶፍትዌር የሚሸጥልዎ ሰው የክምችት ሥርዓት እየሸጠልዎ ነው፤ ቆጠራው በዚያው በሚያፈስሰው ሰው ሲደረግ ምን እንደሚሆን ይጠይቁት።',
            ],
          },
          { h: 'መብራት በሚጠፋበት ምሽት' },
          {
            p: [
              'ባር የሚሠራው ምሽት ነው፤ ያ ደግሞ መስመሩም መብራቱም የሚከዳበት ሰዓት ነው። ሬጅስተሩ በክላውድ ሳይሆን በእርስዎ ክፍል ውስጥ ስለሆነ፣ ከመሣሪያው ጋር የሚመጣው ዩፒኤስም ማሽኑንና ማተሚያውን ስለሚይዝ፣ መቋረጡ ምሽቱን አያቆምም፦ መጠጥ መመዝገቡን፣ ደረሰኝም መታተሙን ይቀጥላል።',
              'የሚለወጠው ወረቀቱ ነው። የመመሪያው አንቀጽ 22 ምዝገባው በማይሠራበት ጊዜ የወረቀት ደረሰኝ ይፈቅዳል፤ ከተመለሰ ደግሞ በ72 ሰዓት ውስጥ ሁሉም እንዲቀርቡ ይጠይቃል። ኢዚማዝ ይህን ዝርዝር ስለሚይዝ የሚቀርበው የሆነው ነገር እንጂ የማስታወስ አይደለም።',
            ],
          },
          { h: 'ባርና ምግብ ቤት በአንድ ሒሳብ' },
          {
            p: [
              'ባርም ኩሽናም ያለው፣ ወይም በአንድ ባለቤት ሥር ያሉ ባርና ምግብ ቤት፣ ሁለት ሬጅስተር ሆነው ለያይተው ይመዘግባሉ፤ ቁጥራቸው ግን አንድ ላይ ይነበባል። በዋጋ ዝርዝሩ ውስጥ እያንዳንዱ ክፍል እንደ አንድ ምግብ ቤት ይቆጠራል — የራሱ ፈቃድ፣ የራሱ መሣሪያ — ሁለት እና ከዚያ በላይ ሲሆኑም ድጋፉ ወደ ኢንተርፕራይዝ ታሪፍ ይሄዳል።',
            ],
          },
        ],
        faq: [
          {
            q: 'ኢዚማዝ የመጠጥ ክምችት ወይም የመጠጥ ልክ ይቆጣጠራል?',
            a: 'አይቆጣጠርም። የተሸጠውንና ማን እንደሸጠው ይመዘግባል። ጠርሙስ አይቆጥርም፣ የመጠጥ ልክ አይለካም፣ የልዩነት ሪፖርትም አያወጣም። ቆጠራው የእርስዎ ነው፤ ሬጅስተሩ የሚጨምረው ከስምና ከሰዓት ጋር የተያያዘ የሚቆጠርበት ትክክለኛ ቁጥር ነው።',
          },
          {
            q: 'መጠጥ በባር፣ ምግብ በኩሽና መታተም ይችላል?',
            a: 'ይችላል። ቲኬቱ በክፍል ይላካል፤ ስለዚህ ከአንድ ኦርደር ውስጥ መጠጡ በባሩ፣ ምግቡ በኩሽናው፣ የየራሳቸው ማተሚያ ላይ ይታተማሉ።',
          },
          {
            q: 'ጠረጴዛ ምሽቱን ሙሉ ክፍት መቆየት ይችላል?',
            a: 'ይችላል። ጠረጴዛው እስኪከፈል ድረስ ኦርደሮቹን ይይዛል፤ ያልተከፈለውም በመዘጋት ሪፖርት ላይ እንደ ተቀበለ ሳይሆን እንደሚፈለግ፣ ከከፈተው ሰው ስም ጋር ይታያል።',
          },
        ],
      },
    },
  },
  {
    slug: 'hotels',
    navLabel: { en: 'Hotels', am: 'ሆቴል' },
    published: true,
    updated: '2026-09-22',
    text: {
      en: {
        title: 'A sales register for a hotel restaurant',
        description:
          'Three outlets, three registers, one owner’s report — and a straight answer about the room folio, which Easymaz does not post to.',
        standfirst:
          'A hotel is not one restaurant. It is a dining room, a bar, often a terrace or a lobby café, each with its own staff, its own hours and its own way of losing money. What a hotel usually ends up with is one system with three names typed into it, and a month-end that cannot say which room earned what.',
        blocks: [
          { h: 'A hotel is several restaurants' },
          {
            p: [
              'The dining room serves two sittings and closes. The bar earns most of what it earns after the dining room has closed. The terrace is seasonal and staffed by whoever is free. They share an owner, a taxpayer identification number and a kitchen, and they share nothing else — not the hours, not the staff, not the margin, and not the reason money goes missing.',
              'Reporting them as one business hides exactly the thing an owner needs. A weak month in the dining room and a strong one at the bar net out to an ordinary month, and nobody looks again until the ordinary months have been going on for a while.',
            ],
          },
          { h: 'What one account gives you' },
          {
            list: [
              'Each outlet its own register, its own staff accounts and its own closing report.',
              'One owner’s view across all of them, so the dining room and the bar are two lines rather than one total.',
              'Tickets routed by station — the kitchen prints food for whichever outlet ordered it, the bar prints its own drinks.',
              'Enterprise support, which is what two or more restaurants on one account are charged at: 15,525 ETB for each, per month, VAT included.',
            ],
          },
          { h: 'The room folio, plainly' },
          {
            p: [
              'Easymaz does not post a charge to a guest’s room account. There is no link to a property management system, no folio, and no way to settle a restaurant bill at reception on checkout. A guest settles at the outlet, in cash or by mobile payment through Chapa, and takes a receipt.',
              'For a hotel whose restaurant mostly serves people off the street, that is the normal way the bill is paid anyway, and the register is the right machine. For a hotel running half board on a package, it is not, and it is worth saying that before anybody buys rather than after: if charging to the room is the thing you need, say so at the survey and we will tell you honestly whether this is the wrong product for that part of your business.',
            ],
          },
          { h: 'Receipts, under one taxpayer' },
          {
            p: [
              'The hotel is the taxpayer, so every outlet prints the same TIN and the same VAT registration. What differs per outlet is the machine: the machine registration code on a slip is the code of the machine that printed it, which is what lets an inspection tell the bar’s sales from the dining room’s. Every receipt, cancellation and refund goes into a log that exports, per outlet or across all of them.',
            ],
          },
          { h: 'What more than one outlet costs' },
          {
            p: [
              'Each outlet is a restaurant as far as the price list is concerned: its own permanent licence at 138,000 ETB, and its own equipment and commissioning at 119,600. What changes with the second one is support, which moves to the Enterprise rate of 15,525 ETB per restaurant per month. Nothing about the licence is per-user or per-seat, and none of it expires — a hotel that stops paying for support keeps selling through every register it bought.',
            ],
          },
        ],
        faq: [
          {
            q: 'Can a guest charge a meal to their room?',
            a: 'No. Easymaz does not post to a room folio and does not connect to a property management system. A bill is settled at the outlet in cash or by mobile payment. If charging to the room is essential to how your restaurant works, tell us at the survey rather than after the installation.',
          },
          {
            q: 'Can one manager see every outlet?',
            a: 'Yes. Each outlet reports separately — its own staff, its own takings, its own closing — and the owner’s view reads across all of them, so a weak dining room is not hidden by a strong bar.',
          },
          {
            q: 'Is each outlet priced separately?',
            a: 'The licence and the equipment are, because each outlet is its own register with its own machine. Support is not: two or more restaurants on one account are charged the Enterprise rate of 15,525 ETB each per month rather than 17,250.',
          },
        ],
      },
      am: {
        title: 'ለሆቴል ምግብ ቤት የሚሆን ካሽ ሬጅስተር',
        description:
          'ሦስት ክፍል፣ ሦስት ሬጅስተር፣ አንድ የባለቤት ሪፖርት — እና ስለ ክፍል ሒሳብ (room folio) ግልጽ መልስ፦ ኢዚማዝ ወደ ክፍል ሒሳብ አያስተላልፍም።',
        standfirst:
          'ሆቴል አንድ ምግብ ቤት አይደለም። የመመገቢያ አዳራሽ፣ ባር፣ ብዙ ጊዜም እርከን ወይም የሎቢ ካፌ ነው፤ እያንዳንዱም የራሱ ሠራተኛ፣ የራሱ ሰዓትና ገንዘብ የሚያጣበት የራሱ መንገድ አለው። ሆቴሎች ብዙ ጊዜ የሚይዙት ግን ሦስት ስም የተጻፈበት አንድ ሥርዓት ነው፤ በወር መጨረሻም የትኛው ክፍል ስንት እንዳመጣ መናገር አይችልም።',
        blocks: [
          { h: 'ሆቴል በርካታ ምግብ ቤቶች ነው' },
          {
            p: [
              'የመመገቢያ አዳራሹ ሁለት ዙር አስተናግዶ ይዘጋል። ባሩ አብዛኛውን የሚያገኘው አዳራሹ ከተዘጋ በኋላ ነው። እርከኑ በወቅት የሚሠራ ሲሆን በተገኘው ሠራተኛ ይያዛል። ባለቤት፣ ቲንና ኩሽና ይጋራሉ፤ ከዚያ ውጭ ግን ሰዓቱንም፣ ሠራተኛውንም፣ ትርፉንም፣ ገንዘብ የሚጠፋበትንም ምክንያት አይጋሩም።',
              'እንደ አንድ ንግድ ማስላት ባለቤቱ ማየት የሚያስፈልገውን ነገር በትክክል ይሸፍናል። በአዳራሹ የደከመ ወርና በባሩ የጠነከረ ወር ተቻችለው ተራ ወር ይመስላሉ፤ ተራ ወሮቹ ተደጋግመው እስኪቆዩ ድረስም ማንም ዞር ብሎ አያይም።',
            ],
          },
          { h: 'አንድ ሒሳብ የሚሰጠው' },
          {
            list: [
              'እያንዳንዱ ክፍል የራሱ ሬጅስተር፣ የራሱ የሠራተኛ አካውንትና የራሱ የመዘጋት ሪፖርት ይኖረዋል።',
              'ባለቤቱ ሁሉንም በአንድ ላይ ያያል፤ ስለዚህ አዳራሹና ባሩ አንድ ድምር ሳይሆኑ ሁለት መስመር ይሆናሉ።',
              'ቲኬቱ በክፍል ይላካል — ኩሽናው ያዘዘው ክፍል ማንም ይሁን ምግቡን ያትማል፣ ባሩ የራሱን መጠጥ ያትማል።',
              'የኢንተርፕራይዝ ድጋፍ፤ ሁለትና ከዚያ በላይ ምግብ ቤቶች በአንድ ሒሳብ ሲሆኑ የሚከፈለው ይህ ነው፦ ለእያንዳንዱ በወር 15,525 ብር፣ ተእታን ጨምሮ።',
            ],
          },
          { h: 'ስለ ክፍል ሒሳብ፣ በግልጽ' },
          {
            p: [
              'ኢዚማዝ ወደ እንግዳው የክፍል ሒሳብ ክፍያ አያስተላልፍም። ከሆቴል አስተዳደር ሥርዓት (PMS) ጋር ግንኙነት የለውም፣ ፎሊዮ የለውም፣ የምግብ ሂሳብን እንግዳው ሲወጣ በአቀባበል ላይ የሚከፍልበትም መንገድ የለም። እንግዳው በክፍሉ ውስጥ ይከፍላል — በጥሬ ገንዘብ ወይም በቻፓ በኩል በሞባይል — ደረሰኙንም ይወስዳል።',
              'ምግብ ቤቱ አብዛኛውን ጊዜ ከውጭ የሚመጣ ደንበኛ የሚያስተናግድ ከሆነ ሂሳቡ የሚከፈለው በዚያው መንገድ ነው፤ ሬጅስተሩም ትክክለኛው ማሽን ነው። በጥቅል (half board) የሚሠራ ሆቴል ከሆነ ግን አይደለም፤ ይህንም ከግዢ በኋላ ሳይሆን ከግዢ በፊት መናገር ይሻላል፦ ወደ ክፍል ማስተላለፍ የግድ የሚያስፈልግዎ ከሆነ በዳሰሳው ቀን ይንገሩን፤ ለዚያ የንግድዎ ክፍል ይህ ምርት ተስማሚ አለመሆኑን በግልጽ እንነግርዎታለን።',
            ],
          },
          { h: 'ደረሰኝ፣ በአንድ ግብር ከፋይ ስም' },
          {
            p: [
              'ግብር ከፋዩ ሆቴሉ ነው፤ ስለዚህ እያንዳንዱ ክፍል ያንኑ ቲንና ያንኑ የተእታ ምዝገባ ያትማል። በክፍል የሚለያየው ማሽኑ ነው፦ በደረሰኙ ላይ ያለው MRC ያተመው ማሽን ኮድ ነው፤ ይህም ተቆጣጣሪ የባሩን ሽያጭ ከአዳራሹ ለይቶ እንዲያይ ያደርጋል። እያንዳንዱ ደረሰኝ፣ ስረዛና ተመላሽ በመዝገብ ይቀመጣል፤ በክፍል ወይም ሁሉንም አንድ ላይ ማውጣትም ይቻላል።',
            ],
          },
          { h: 'ከአንድ በላይ ክፍል ስንት ያስከፍላል' },
          {
            p: [
              'በዋጋ ዝርዝሩ ውስጥ እያንዳንዱ ክፍል እንደ አንድ ምግብ ቤት ይቆጠራል፦ የራሱ ዘላቂ ፈቃድ በ138,000 ብር፣ የራሱ መሣሪያና ተከላ በ119,600 ብር። በሁለተኛው ክፍል የሚለወጠው ድጋፉ ነው፤ ወደ ኢንተርፕራይዝ ታሪፍ ወርዶ ለእያንዳንዱ ምግብ ቤት በወር 15,525 ብር ይሆናል። ፈቃዱ በተጠቃሚ ወይም በወንበር አይቆጠርም፤ ጊዜም አይገደብም — ድጋፍ መክፈል ያቆመ ሆቴል በገዛቸው ሬጅስተሮች ሁሉ መሸጡን ይቀጥላል።',
            ],
          },
        ],
        faq: [
          {
            q: 'እንግዳ የተመገበውን ወደ ክፍሉ ሒሳብ ማስተላለፍ ይችላል?',
            a: 'አይችልም። ኢዚማዝ ወደ ክፍል ሒሳብ አያስተላልፍም፤ ከሆቴል አስተዳደር ሥርዓት ጋርም አይገናኝም። ሂሳቡ በክፍሉ ውስጥ በጥሬ ገንዘብ ወይም በሞባይል ክፍያ ይከፈላል። ወደ ክፍል ማስተላለፍ ለምግብ ቤትዎ አሠራር የግድ ከሆነ ከተከላ በኋላ ሳይሆን በዳሰሳው ቀን ይንገሩን።',
          },
          {
            q: 'አንድ ኃላፊ ሁሉንም ክፍሎች ማየት ይችላል?',
            a: 'ይችላል። እያንዳንዱ ክፍል ለብቻው ይመዘግባል — የራሱ ሠራተኛ፣ የራሱ ገቢ፣ የራሱ መዘጋት — የባለቤቱ እይታ ግን ሁሉንም አንድ ላይ ያነባል፤ ስለዚህ የደከመ አዳራሽ በጠነከረ ባር አይሸፈንም።',
          },
          {
            q: 'እያንዳንዱ ክፍል ለብቻው ነው የሚከፈለው?',
            a: 'ፈቃዱና መሣሪያው አዎ፤ እያንዳንዱ ክፍል የራሱ ማሽን ያለው የራሱ ሬጅስተር ስለሆነ። ድጋፉ ግን አይደለም፦ ሁለትና ከዚያ በላይ ምግብ ቤቶች በአንድ ሒሳብ ሲሆኑ ከ17,250 ብር ይልቅ ለእያንዳንዱ በወር 15,525 ብር የኢንተርፕራይዝ ታሪፍ ይከፈላል።',
          },
        ],
      },
    },
  },
  {
    slug: 'fast-food',
    navLabel: { en: 'Counters', am: 'ፈጣን ምግብና ጭማቂ ቤት' },
    published: true,
    updated: '2026-09-22',
    text: {
      en: {
        title: 'A sales register for fast food and juice houses',
        description:
          'No tables, no waiters, a queue that has to keep moving — and a drawer that has to add up at the end of a shift. What changes when the dining room is a counter.',
        standfirst:
          'Most of what a register is sold on assumes a dining room: a code on the table, a waiter with a tablet, a bill that arrives when the meal is finished. A juice house has none of that. One person takes the money, makes the order and hands it over, forty times an hour, almost all of it in cash. The machine that suits that room is the same machine set up for a different problem.',
        blocks: [
          { h: 'No tables, and that changes what matters' },
          {
            p: [
              'At a counter the order, the payment and the handover happen in one movement, so nothing about table service applies and the QR menu is not the argument. Speed is. Every second the register costs is a second in a queue that somebody can see from the door, and a queue that is visible from the door is the reason the next customer keeps walking.',
              'The second thing that changes is that the money is almost entirely cash, in small amounts, passing through one pair of hands per shift. That is the easiest configuration in this trade to lose money in, and the easiest to account for exactly — if the till knows whose shift it was.',
            ],
          },
          { h: 'What a counter actually needs' },
          {
            list: [
              'An order rung in a few taps, from a menu that is a grid of the twenty things you actually sell rather than a list of everything.',
              'One cashier named on every sale of a shift, so the drawer is counted against a person rather than against a day.',
              'The drawer opening on the printed receipt, and change worked out rather than done in the head at speed.',
              'The hours the queue is actually long, which is what tells you whether the second person on at four o’clock is earning their shift.',
              'The receipt Directive 1142/2026 asks for, printed as fast as the sale: TIN, VAT number, FS number and machine registration code, dated in the Ethiopian calendar.',
            ],
          },
          { h: 'What it is not' },
          {
            p: [
              'There is no barcode scanner, no weighing scale and no stock count in Easymaz. A shop selling packaged goods by barcode, or anything by weight, is buying the wrong machine, and it is cheaper for everyone to know that now. This is a register for things that are made to order and sold by the item.',
              'It also does not do table service in a room with no tables, which sounds obvious and is worth saying: nothing on the counter configuration depends on the QR menu, and a juice house that never puts a code on the wall loses nothing it paid for.',
            ],
          },
          { h: 'The code on the wall, if you want it' },
          {
            p: [
              'The QR menu comes with the register whether or not the room has tables, and at a counter it is worth one thing: a customer reading the menu and deciding while they are still in the queue rather than at the front of it. A code on the wall by the door does that. It is a small gain and it is included, which is the only reason to mention it — it is not what this page is arguing for.',
            ],
          },
          { h: 'The shift, not the day' },
          {
            p: [
              'A restaurant closes its register once, at the end of the night. A counter that runs from seven in the morning to nine at night does not have a night — it has two or three shifts, each with a different person on the drawer, and a day’s total that tells the owner nothing about any of them.',
              'Easymaz reports what was taken per cashier, split into cash, mobile payment and anything still owed, so a shift can be closed and counted when it ends rather than at midnight by somebody who was not there for it.',
            ],
          },
        ],
        faq: [
          {
            q: 'Does Easymaz scan barcodes or weigh anything?',
            a: 'No. There is no barcode scanner, no scale and no stock count. It is a register for items made to order and sold by the item. A shop selling packaged goods by barcode or produce by weight needs a different machine, and we would rather say so before a survey than after one.',
          },
          {
            q: 'Do we need the QR menu if we have no tables?',
            a: 'No. Nothing about a counter setup depends on it, and it is included either way. Some counters put a code on the wall so the queue can read the menu before reaching the till; plenty never use it at all.',
          },
          {
            q: 'Can two cashiers share one register across a day?',
            a: 'Yes, and that is the point of naming them. Each sale is recorded under whoever rang it, and takings are reported per cashier, so a drawer is counted against the shift that filled it.',
          },
        ],
      },
      am: {
        title: 'ለፈጣን ምግብና ለጭማቂ ቤት የሚሆን ካሽ ሬጅስተር',
        description:
          'ጠረጴዛ የለም፣ አስተናጋጅ የለም፣ ተራው መንቀሳቀስ አለበት — የገንዘብ ሳጥኑም በፈረቃው መጨረሻ ልክ መሆን አለበት። መመገቢያው ክፍል ቆጣሪ ሲሆን የሚለወጠው ነገር።',
        standfirst:
          'ካሽ ሬጅስተር የሚሸጥበት አብዛኛው ምክንያት አዳራሽ እንዳለ ይገምታል፦ በጠረጴዛው ላይ ኮድ፣ ታብሌት የያዘ አስተናጋጅ፣ ምግቡ ሲያልቅ የሚመጣ ሂሳብ። ጭማቂ ቤት ከእነዚህ አንዱም የለውም። አንድ ሰው ብሩን ይቀበላል፣ ኦርደሩን ያዘጋጃል፣ ያስረክባል፤ በሰዓት አርባ ጊዜ፣ ከዚያም አብዛኛው በጥሬ ገንዘብ። ለዚህ ክፍል የሚሆነው ማሽን ያው ማሽን ነው፤ ለተለየ ችግር ተዘጋጅቶ እንጂ።',
        blocks: [
          { h: 'ጠረጴዛ የለም፤ ይህም የሚያስፈልገውን ይለውጣል' },
          {
            p: [
              'በቆጣሪ ላይ ኦርደሩ፣ ክፍያውና ርክክቡ በአንድ እንቅስቃሴ ይፈጸማሉ፤ ስለዚህ የጠረጴዛ አገልግሎት ነገር አይሠራም፤ የQR ሜኑም ዋናው ምክንያት አይደለም። ዋናው ፍጥነት ነው። ሬጅስተሩ የሚወስደው እያንዳንዱ ሰከንድ ከበሩ ላይ በሚታይ ተራ ውስጥ የሚጨመር ሰከንድ ነው፤ ከበሩ የሚታይ ተራ ደግሞ ቀጣዩ ደንበኛ ሳይገባ የሚያልፍበት ምክንያት ነው።',
              'ሁለተኛው የሚለወጠው ገንዘቡ ነው፦ ሁሉም ማለት ይቻላል ጥሬ ገንዘብ ነው፣ በትንሽ መጠን፣ በአንድ ፈረቃ በአንድ ሰው እጅ ውስጥ የሚያልፍ። በዚህ ንግድ ውስጥ ገንዘብ ለማጣት ከሁሉ የሚቀል አቀማመጥ ይህ ነው፤ ሬጅስተሩ የማን ፈረቃ እንደሆነ ካወቀ ደግሞ በትክክል ለማስላትም ከሁሉ የሚቀል ይህ ነው።',
            ],
          },
          { h: 'ቆጣሪ በእውነት የሚያስፈልገው' },
          {
            list: [
              'በጥቂት ነካ ነካ የሚመዘገብ ኦርደር፤ ሜኑውም ሁሉንም የዘረዘረ ሳይሆን በእውነት የሚሸጡትን ሃያ ነገር የያዘ ፍርግርግ ሆኖ።',
              'በአንድ ፈረቃ ውስጥ በእያንዳንዱ ሽያጭ ላይ የሚሰየም አንድ ካሸር፤ ስለዚህ ሳጥኑ ከቀን ጋር ሳይሆን ከሰው ጋር ይቆጠራል።',
              'ደረሰኙ ሲታተም የሚከፈት የገንዘብ ሳጥን፣ እና በፍጥነት በጭንቅላት ሳይሆን ተሰልቶ የሚወጣ መልስ።',
              'ተራው በእውነት የሚረዝምባቸው ሰዓታት፤ ይህም በአሥር ሰዓት የሚገባው ሁለተኛ ሰው ፈረቃውን እያወጣ መሆኑን የሚነግርዎ ነው።',
              'መመሪያ ቁጥር 1142/2026 የሚጠይቀው ደረሰኝ፣ ሽያጩ በሚፈጸምበት ፍጥነት ታትሞ፦ ቲን፣ የተእታ ቁጥር፣ FS እና MRC፣ በኢትዮጵያ ዘመን አቆጣጠር ተቀምጦ።',
            ],
          },
          { h: 'ምን እንዳልሆነ' },
          {
            p: [
              'በኢዚማዝ ውስጥ የባርኮድ አንባቢ የለም፣ ሚዛን የለም፣ የክምችት ቆጠራም የለም። በባርኮድ የታሸገ ዕቃ የሚሸጥ ወይም በሚዛን የሚሸጥ ሱቅ ትክክል ያልሆነ ማሽን እየገዛ ነው፤ ይህን አሁን ማወቅ ለሁሉም ይቀላል። ይህ በኦርደር ተሠርተው በቁጥር ለሚሸጡ ነገሮች የሚሆን ሬጅስተር ነው።',
              'እንዲሁም ጠረጴዛ በሌለበት ክፍል የጠረጴዛ አገልግሎት አይሠራም። ግልጽ ቢመስልም መባል አለበት፦ የቆጣሪው አቀማመጥ በQR ሜኑ ላይ የተመሠረተ አይደለም፤ ኮድ ግድግዳ ላይ የማይለጥፍ ጭማቂ ቤትም የከፈለበትን ምንም አያጣም።',
            ],
          },
          { h: 'ግድግዳ ላይ ያለው ኮድ፣ ከፈለጉት' },
          {
            p: [
              'የQR ሜኑው ክፍሉ ጠረጴዛ ይኑረው አይኑረው ከሬጅስተሩ ጋር ይመጣል፤ በቆጣሪ ላይ ደግሞ አንድ ጥቅም አለው፦ ደንበኛው ተራው ፊት ለፊት ሲደርስ ሳይሆን ገና በተራው ውስጥ እያለ አንብቦ እንዲወስን ያደርጋል። በበሩ አጠገብ ግድግዳ ላይ የተለጠፈ ኮድ ይህን ይሠራል። ትንሽ ትርፍ ነው፤ የተካተተም ስለሆነ ነው የተጠቀሰው — ይህ ገጽ የሚከራከርለት ነገር አይደለም።',
            ],
          },
          { h: 'ፈረቃው እንጂ ቀኑ አይደለም' },
          {
            p: [
              'ምግብ ቤት ሬጅስተሩን የሚዘጋው በምሽቱ መጨረሻ አንድ ጊዜ ነው። ከጠዋቱ አንድ ሰዓት እስከ ማታ ሦስት ሰዓት የሚሠራ ቆጣሪ ግን ምሽት የለውም — ሁለት ወይም ሦስት ፈረቃ አለው፣ በየፈረቃውም በሳጥኑ ላይ ሌላ ሰው አለ፤ የቀኑ ድምር ስለ አንዳቸውም ለባለቤቱ ምንም አይነግረውም።',
              'ኢዚማዝ በየካሸሩ ስንት እንደተቀበለ ይመዘግባል — በጥሬ ገንዘብ፣ በሞባይል ክፍያ፣ እና ገና የሚፈለገው ተለይቶ — ስለዚህ ፈረቃው ሲያልቅ ተዘግቶ ይቆጠራል እንጂ እኩለ ሌሊት ላይ ባልነበረ ሰው አይደለም።',
            ],
          },
        ],
        faq: [
          {
            q: 'ኢዚማዝ ባርኮድ ያነባል ወይስ ይመዝናል?',
            a: 'አያደርግም። የባርኮድ አንባቢ የለም፣ ሚዛን የለም፣ የክምችት ቆጠራም የለም። በኦርደር ተሠርተው በቁጥር ለሚሸጡ ነገሮች የሚሆን ሬጅስተር ነው። በባርኮድ የታሸገ ዕቃ ወይም በሚዛን የሚሸጥ ሱቅ ሌላ ማሽን ያስፈልገዋል፤ ይህንም ከዳሰሳ በኋላ ሳይሆን ከዳሰሳ በፊት መናገር እንመርጣለን።',
          },
          {
            q: 'ጠረጴዛ ከሌለን የQR ሜኑ ያስፈልገናል?',
            a: 'አያስፈልግም። የቆጣሪ አቀማመጥ በእሱ ላይ የተመሠረተ አይደለም፤ ያም ሆኖ ተካትቷል። አንዳንድ ቆጣሪዎች ተራው ላይ ያሉ ሰዎች ሜኑውን አስቀድመው እንዲያነቡ ግድግዳ ላይ ኮድ ይለጥፋሉ፤ ብዙዎቹ ደግሞ ጨርሰው አይጠቀሙበትም።',
          },
          {
            q: 'ሁለት ካሸር በአንድ ቀን አንድ ሬጅስተር መጋራት ይችላሉ?',
            a: 'ይችላሉ፤ የመሰየሙ ዓላማም ይኸው ነው። እያንዳንዱ ሽያጭ የመዘገበውን ሰው ስም ይዞ ይቀመጣል፤ ገቢውም በየካሸሩ ይመዘገባል፤ ስለዚህ ሳጥኑ የሞላውን ፈረቃ ይዞ ይቆጠራል።',
          },
        ],
      },
    },
  },
];

export const publishedVenues = (): Venue[] => VENUES.filter((v) => v.published);

export const venueBySlug = (slug: string): Venue | undefined =>
  publishedVenues().find((v) => v.slug === slug);
