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
    updated: '2026-09-23',
    text: {
      en: {
        title: 'What a bar needs from a sales register',
        description:
          'A bar loses money between the bottle and the sales register. What a sales register can name — who poured it, who rang it, what closed the evening — and what it cannot.',
        standfirst:
          'In a bar, drink goes from shelf to glass in seconds, and whether it is rung up is decided in those seconds. Here is what a register fixes, and what it does not.',
        blocks: [
          { h: 'Where the money goes' },
          {
            p: [
              'Rarely theft. A round for a friend, a tab left open, a cash sale not rung because the queue was long. Small each time, hundreds a month.',
              'A day’s total cannot show it. A sale tied to a person and an hour can.',
            ],
          },
          { h: 'What the register records' },
          {
            list: [
              'Every drink, under the name of whoever rang it.',
              'Drinks print at the bar, food in the kitchen.',
              'What each bartender and cashier took: cash, mobile payment and what is still owed.',
              'Your busiest hours, so the rota can follow them.',
              'Receipts with your TIN, VAT number, FS and MRC, with Directive 1142/2026 registration built in for when the Ministry opens it.',
            ],
          },
          { h: 'What it does not do' },
          {
            p: [
              'Easymaz does not count bottles or measure pours. If nothing is rung, nothing is recorded.',
              'What changes: the sales register says exactly what was sold, by whom and when. Count the shelf against it, and the gap becomes a fact instead of a suspicion.',
            ],
          },
          { h: 'When the power goes' },
          {
            p: [
              'The register runs in the bar, not in the cloud, and the UPS keeps it going, so drinks are still rung and receipts still print.',
              'Paper invoices written during an outage are listed for filing within the 72 hours the directive allows.',
            ],
          },
          { h: 'A bar and a restaurant together' },
          {
            p: [
              'Each room has its own register and licence. With two or more, support is 15,525 ETB per restaurant a month.',
            ],
          },
        ],
        faq: [
          {
            q: 'Does Easymaz track liquor stock or pour sizes?',
            a: 'No. It records what was sold and who sold it. The stock count stays yours.',
          },
          {
            q: 'Can drinks print at the bar and food print in the kitchen?',
            a: 'Yes. Each order splits by station, each on its own printer.',
          },
          {
            q: 'Can a table stay open across the evening?',
            a: 'Yes. It stays open until it is settled, and shows as owed in the closing report.',
          },
        ],
      },
      am: {
        title: 'ለባርና ቡና ቤት የሚሆን ካሽ ሬጅስተር',
        description:
          'ባር ገንዘብ የሚያጣው በሜኑ ላይ ሳይሆን ከጠርሙሱ እስከ ካሽ ሬጅስተሩ ባለው መንገድ ነው። ሬጅስተሩ ማን እንደሸጠ፣ ማን እንደተቀበለ፣ ምሽቱም በስንት እንደተዘጋ ይሰይማል፤ ማድረግ የማይችለውንም እንናገራለን።',
        standfirst:
          'በባር መጠጥ ከመደርደሪያ ወደ ብርጭቆ በሰከንዶች ይሄዳል፤ ይመዘገብ አይመዘገብም የሚወሰነውም በእነዚያ ሰከንዶች ነው። ሬጅስተሩ የሚያስተካክለውና የማያስተካክለው ይኸው።',
        blocks: [
          { h: 'ገንዘቡ የሚወጣበት' },
          {
            p: [
              'ብዙውን ጊዜ ስርቆት አይደለም። ለወዳጅ የተቀዳ መጠጥ፣ ክፍት የቀረ ሂሳብ፣ ሰልፉ ረጅም ስለነበረ ያልተመዘገበ የጥሬ ገንዘብ ሽያጭ። እያንዳንዱ ትንሽ ነው፤ በወር ግን በመቶዎች ይሆናሉ።',
              'የቀን ድምር ይህን አያሳይም። ከሰውና ከሰዓት ጋር የተያያዘ ሽያጭ ግን ያሳያል።',
            ],
          },
          { h: 'ሬጅስተሩ የሚመዘግበው' },
          {
            list: [
              'እያንዳንዱን መጠጥ፣ በመዘገበው ሰው ስም።',
              'መጠጥ በባር፣ ምግብ በኩሽና ይታተማል።',
              'እያንዳንዱ ባርቴንደርና ካሸር የተቀበለው፦ ጥሬ ገንዘብ፣ የሞባይል ክፍያና ገና ያልተከፈለው።',
              'በጣም የሚጨናነቁ ሰዓቶችዎ፣ የሥራ ፈረቃ እንዲከተላቸው።',
              'ቲን፣ የተ.እ.ታ. ቁጥር፣ FS እና MRC የያዘ ደረሰኝ፤ የመመሪያ 1142/2026 ምዝገባም ተዘጋጅቶ ሚኒስቴሩ ሲከፍተው ይጀምራል።',
            ],
          },
          { h: 'የማያደርገው' },
          {
            p: [
              'ኢዚማዝ ጠርሙስ አይቆጥርም፤ የተቀዳውንም አይለካም። ምንም ካልተመዘገበ ምንም አይመዘገብም።',
              'የሚለወጠው፦ ካሽ ሬጅስተሩ ምን እንደተሸጠ፣ በማንና መቼ በትክክል ይነግራል። መደርደሪያውን ከዚያ ጋር ይቁጠሩ፤ ልዩነቱ ጥርጣሬ ሳይሆን እውነታ ይሆናል።',
            ],
          },
          { h: 'መብራት ሲጠፋ' },
          {
            p: [
              'ሬጅስተሩ የሚሠራው በክላውድ ሳይሆን በባሩ ውስጥ ነው፤ ዩፒኤሱም ያስቀጥለዋል። ስለዚህ መጠጥ መመዝገቡን፣ ደረሰኝም መታተሙን ይቀጥላል።',
              'በመቋረጥ ጊዜ የተጻፉ የወረቀት ደረሰኞች መመሪያው በሚፈቅደው 72 ሰዓት ውስጥ ለማስገባት ተዘርዝረው ይቀመጣሉ።',
            ],
          },
          { h: 'ባርና ምግብ ቤት በአንድ ላይ' },
          {
            p: [
              'እያንዳንዱ ክፍል የራሱ ሬጅስተርና ፈቃድ አለው። ሁለትና ከዚያ በላይ ሲሆኑ ድጋፍ ለእያንዳንዱ ምግብ ቤት በወር 15,525 ብር ነው።',
            ],
          },
        ],
        faq: [
          {
            q: 'ኢዚማዝ የመጠጥ ክምችት ወይም የመጠጥ ልክ ይቆጣጠራል?',
            a: 'አይቆጣጠርም። የተሸጠውንና ማን እንደሸጠ ይመዘግባል። ክምችቱን መቁጠር የእርስዎ ነው።',
          },
          {
            q: 'መጠጥ በባር፣ ምግብ በኩሽና መታተም ይችላል?',
            a: 'ይችላል። እያንዳንዱ ትእዛዝ በየጣቢያው ይከፈላል፤ እያንዳንዱም በራሱ ማተሚያ ይታተማል።',
          },
          {
            q: 'ጠረጴዛ ምሽቱን ሙሉ ክፍት መቆየት ይችላል?',
            a: 'ይችላል። እስኪከፈል ክፍት ይቆያል፤ በመዝጊያ ሪፖርቱም ያልተከፈለ ሆኖ ይታያል።',
          },
        ],
      },
    },
  },
  {
    slug: 'hotels',
    navLabel: { en: 'Hotels', am: 'ሆቴል' },
    published: true,
    updated: '2026-09-23',
    text: {
      en: {
        title: 'A sales register for a hotel restaurant',
        description:
          'Three outlets, three registers, one owner’s report — and a straight answer about the room folio, which Easymaz does not post to.',
        standfirst:
          'A hotel is a dining room, a bar and often a café, each with its own staff and hours. Easymaz gives each its own register, and you one report across them.',
        blocks: [
          { h: 'Several restaurants under one roof' },
          {
            p: [
              'The dining room, the bar and the terrace share an owner and a TIN, and little else.',
              'Reported as one total, a weak dining room hides behind a strong bar.',
            ],
          },
          { h: 'What one account gives you' },
          {
            list: [
              'Each outlet its own register, staff accounts and closing report.',
              'One owner’s view across all of them.',
              'Food prints in the kitchen for whichever outlet ordered it; the bar prints its own drinks.',
              'Support at 15,525 ETB per outlet a month once you have two or more.',
            ],
          },
          { h: 'The room folio, plainly' },
          {
            p: [
              'Easymaz does not charge meals to a guest’s room and does not connect to a hotel system. Guests pay at the outlet, in cash or by mobile payment.',
              'If charging to the room is essential for you, tell us at the survey and we will say honestly whether Easymaz fits.',
            ],
          },
          { h: 'Receipts under one taxpayer' },
          {
            p: [
              'Every outlet prints the hotel’s TIN and VAT number. Each machine has its own registration code, so an inspector can tell the bar’s sales from the dining room’s.',
            ],
          },
          { h: 'What more outlets cost' },
          {
            p: [
              'Each outlet has its own licence and equipment. From the second outlet, support is 15,525 ETB per outlet a month. The licence never expires, with or without support.',
            ],
          },
        ],
        faq: [
          {
            q: 'Can a guest charge a meal to their room?',
            a: 'No. Bills are settled at the outlet, in cash or by mobile payment.',
          },
          {
            q: 'Can one manager see every outlet?',
            a: 'Yes. Each outlet reports on its own, and the owner sees them all together.',
          },
          {
            q: 'Is each outlet priced separately?',
            a: 'The licence and the equipment are. Support is 15,525 ETB per outlet a month once you have two or more.',
          },
        ],
      },
      am: {
        title: 'ለሆቴል ምግብ ቤት የሚሆን ካሽ ሬጅስተር',
        description:
          'ሦስት ክፍል፣ ሦስት ሬጅስተር፣ አንድ የባለቤት ሪፖርት — እና ስለ ክፍል ሒሳብ (room folio) ግልጽ መልስ፦ ኢዚማዝ ወደ ክፍል ሒሳብ አያስተላልፍም።',
        standfirst:
          'ሆቴል የምግብ አዳራሽ፣ ባርና ብዙ ጊዜ ካፌ ነው፤ እያንዳንዱ የራሱ ሠራተኛና ሰዓት አለው። ኢዚማዝ ለእያንዳንዱ የራሱን ሬጅስተር፣ ለእርስዎ ደግሞ ሁሉንም የሚያሳይ አንድ ሪፖርት ይሰጣል።',
        blocks: [
          { h: 'በአንድ ጣሪያ ሥር በርካታ ምግብ ቤቶች' },
          {
            p: [
              'የምግብ አዳራሹ፣ ባሩና ቴራሱ ባለቤትና ቲን ይጋራሉ፤ ሌላ ብዙ አይጋሩም።',
              'እንደ አንድ ድምር ሲቀርቡ ደካማው የምግብ አዳራሽ ከጠንካራው ባር ጀርባ ይደበቃል።',
            ],
          },
          { h: 'አንድ ሒሳብ የሚሰጠው' },
          {
            list: [
              'ለእያንዳንዱ ክፍል የራሱ ሬጅስተር፣ የሠራተኛ አካውንቶችና የመዝጊያ ሪፖርት።',
              'ሁሉንም በአንድ ላይ የሚያሳይ የባለቤት እይታ።',
              'ምግብ ላዘዘው ክፍል በኩሽና ይታተማል፤ ባሩ የራሱን መጠጥ ያትማል።',
              'ሁለትና ከዚያ በላይ ሲሆኑ ድጋፍ ለእያንዳንዱ ክፍል በወር 15,525 ብር።',
            ],
          },
          { h: 'ስለ ክፍል ሒሳብ፣ በግልጽ' },
          {
            p: [
              'ኢዚማዝ ምግብን ወደ እንግዳው ክፍል ሒሳብ አያስተላልፍም፤ ከሆቴል ሥርዓትም ጋር አይገናኝም። እንግዶች በክፍሉ ላይ በጥሬ ገንዘብ ወይም በሞባይል ክፍያ ይከፍላሉ።',
              'ወደ ክፍል ሒሳብ ማስተላለፍ ለእርስዎ ግዴታ ከሆነ በዳሰሳው ቀን ይንገሩን፤ ኢዚማዝ ይስማማ እንደሆነ በግልጽ እንነግርዎታለን።',
            ],
          },
          { h: 'ደረሰኝ፣ በአንድ ግብር ከፋይ ስም' },
          {
            p: [
              'እያንዳንዱ ክፍል የሆቴሉን ቲንና የተ.እ.ታ. ቁጥር ያትማል። እያንዳንዱ ማሽን የራሱ የምዝገባ ኮድ ስላለው ተቆጣጣሪው የባሩን ሽያጭ ከምግብ አዳራሹ መለየት ይችላል።',
            ],
          },
          { h: 'ተጨማሪ ክፍሎች ስንት ያስከፍላሉ' },
          {
            p: [
              'እያንዳንዱ ክፍል የራሱ ፈቃድና መሣሪያ አለው። ከሁለተኛው ክፍል ጀምሮ ድጋፍ ለእያንዳንዱ በወር 15,525 ብር ነው። ፈቃዱ ድጋፍ ቢኖርም ባይኖርም ጊዜው አያልፍም።',
            ],
          },
        ],
        faq: [
          {
            q: 'እንግዳ የተመገበውን ወደ ክፍሉ ሒሳብ ማስተላለፍ ይችላል?',
            a: 'አይችልም። ሂሳብ በክፍሉ ላይ በጥሬ ገንዘብ ወይም በሞባይል ክፍያ ይከፈላል።',
          },
          {
            q: 'አንድ ኃላፊ ሁሉንም ክፍሎች ማየት ይችላል?',
            a: 'ይችላል። እያንዳንዱ ክፍል ለብቻው ሪፖርት ያደርጋል፤ ባለቤቱም ሁሉንም በአንድ ላይ ያያል።',
          },
          {
            q: 'እያንዳንዱ ክፍል ለብቻው ነው የሚከፈለው?',
            a: 'ፈቃዱና መሣሪያው አዎ። ሁለትና ከዚያ በላይ ሲሆኑ ድጋፍ ለእያንዳንዱ ክፍል በወር 15,525 ብር ነው።',
          },
        ],
      },
    },
  },
  {
    slug: 'fast-food',
    navLabel: { en: 'Counters', am: 'ፈጣን ምግብና ጭማቂ ቤት' },
    published: true,
    updated: '2026-09-23',
    text: {
      en: {
        title: 'A sales register for fast food and juice houses',
        description:
          'No tables, no waiters, a queue that has to keep moving — and a drawer that has to add up at the end of a shift. What changes when the dining room is a counter.',
        standfirst:
          'At a counter, one person takes the money, makes the order and hands it over, forty times an hour, mostly in cash. The same register, set up for speed.',
        blocks: [
          { h: 'No tables, so speed matters' },
          {
            p: [
              'Order, payment and handover happen in one go. Every second at the register is a second added to the queue.',
              'The money is mostly small cash through one pair of hands per shift: easy to lose, and easy to account for if the sales register knows whose shift it was.',
            ],
          },
          { h: 'What a counter needs' },
          {
            list: [
              'An order in a few taps, from a grid of the things you actually sell.',
              'The cashier named on every sale of the shift.',
              'The drawer opening on the receipt, with change worked out.',
              'Your busy hours, so you know when a second person pays for themselves.',
              'The receipt, printed as fast as the sale, with your TIN, VAT, FS and MRC. Directive 1142/2026 registration is built in.',
            ],
          },
          { h: 'What it is not' },
          {
            p: [
              'No barcode scanner, no scale, no stock count. For packaged goods or anything sold by weight, it is the wrong machine.',
            ],
          },
          { h: 'A code on the wall, if you want it' },
          {
            p: [
              'The QR menu is included. At a counter, a code by the door lets people choose while they queue. Useful, not required.',
            ],
          },
          { h: 'Close the shift, not the day' },
          {
            p: [
              'A counter open from seven to nine has two or three shifts. Easymaz reports each cashier’s takings, in cash, mobile payment and owed, so each shift is counted when it ends.',
            ],
          },
        ],
        faq: [
          {
            q: 'Does Easymaz scan barcodes or weigh anything?',
            a: 'No. It is for items made to order and sold by the item.',
          },
          {
            q: 'Do we need the QR menu if we have no tables?',
            a: 'No. It is included, and some counters put a code on the wall for the queue.',
          },
          {
            q: 'Can two cashiers share one register across a day?',
            a: 'Yes. Each sale is recorded under whoever rang it, and takings are reported per cashier.',
          },
        ],
      },
      am: {
        title: 'ለፈጣን ምግብና ለጭማቂ ቤት የሚሆን ካሽ ሬጅስተር',
        description:
          'ጠረጴዛ የለም፣ አስተናጋጅ የለም፣ ተራው መንቀሳቀስ አለበት — የገንዘብ ሳጥኑም በፈረቃው መጨረሻ ልክ መሆን አለበት። መመገቢያው ክፍል ቆጣሪ ሲሆን የሚለወጠው ነገር።',
        standfirst:
          'በቆጣሪ ላይ አንድ ሰው ገንዘቡን ይቀበላል፣ ትእዛዙን ያዘጋጃል፣ ያስረክባል፤ በሰዓት አርባ ጊዜ፣ በአብዛኛው በጥሬ ገንዘብ። ያው ሬጅስተር፣ ለፍጥነት የተዘጋጀ።',
        blocks: [
          { h: 'ጠረጴዛ የለም፤ ስለዚህ ፍጥነት ወሳኝ ነው' },
          {
            p: [
              'ትእዛዝ፣ ክፍያና ርክክብ በአንድ ጊዜ ይሆናሉ። በሬጅስተሩ ላይ የሚጠፋ እያንዳንዱ ሰከንድ በሰልፉ ላይ ይጨመራል።',
              'ገንዘቡ በአብዛኛው በፈረቃ በአንድ ሰው እጅ የሚያልፍ ትንሽ ጥሬ ገንዘብ ነው፤ ለማጣት ቀላል፣ ካሽ ሬጅስተሩ የማን ፈረቃ እንደሆነ ካወቀ ደግሞ ለመቆጣጠር ቀላል።',
            ],
          },
          { h: 'ቆጣሪ የሚያስፈልገው' },
          {
            list: [
              'በጥቂት ንክኪ የሚመዘገብ ትእዛዝ፣ በእውነት ከሚሸጧቸው ነገሮች ሰሌዳ።',
              'በፈረቃው እያንዳንዱ ሽያጭ ላይ የካሸሩ ስም።',
              'ደረሰኙ ሲታተም የሚከፈት የገንዘብ ሳጥን፣ መልሱም ተሰልቶ።',
              'የሚጨናነቁ ሰዓቶችዎ፣ ሁለተኛ ሰው መቼ እንደሚያስፈልግ እንዲያውቁ።',
              'ቲን፣ የተ.እ.ታ. ቁጥር፣ FS እና MRC የያዘ ደረሰኝ፣ እንደ ሽያጩ ፍጥነት የሚታተም። የመመሪያ 1142/2026 ምዝገባም ተዘጋጅቷል።',
            ],
          },
          { h: 'ምን እንዳልሆነ' },
          {
            p: [
              'ባርኮድ ስካነር፣ ሚዛንና የክምችት ቆጠራ የለውም። የታሸጉ ዕቃዎችን ወይም በሚዛን የሚሸጥ ነገር ለሚሸጥ ሱቅ ትክክለኛው ማሽን አይደለም።',
            ],
          },
          { h: 'በግድግዳ ላይ ኮድ፣ ከፈለጉ' },
          {
            p: [
              'የQR ሜኑ ተካትቷል። በቆጣሪ ላይ በበሩ አጠገብ ያለ ኮድ ሰዎች ሰልፍ ላይ እያሉ እንዲመርጡ ያደርጋል። ይጠቅማል፤ ግዴታ ግን አይደለም።',
            ],
          },
          { h: 'ቀኑን ሳይሆን ፈረቃውን ይዝጉ' },
          {
            p: [
              'ከጠዋት አንድ እስከ ማታ ሦስት የሚሠራ ቆጣሪ ሁለት ወይም ሦስት ፈረቃ አለው። ኢዚማዝ የእያንዳንዱን ካሸር ገቢ፣ ጥሬ ገንዘብ፣ ሞባይልና ያልተከፈለውን ያሳያል፤ ስለዚህ እያንዳንዱ ፈረቃ ሲያልቅ ይቆጠራል።',
            ],
          },
        ],
        faq: [
          {
            q: 'ኢዚማዝ ባርኮድ ይቃኛል ወይም ይመዝናል?',
            a: 'አይቃኝም፣ አይመዝንም። ለሚዘጋጁና በቁጥር ለሚሸጡ ነገሮች ነው።',
          },
          {
            q: 'ጠረጴዛ ከሌለን የQR ሜኑ ያስፈልገናል?',
            a: 'አያስፈልግም። ተካትቷል፤ አንዳንድ ቆጣሪዎች ለሰልፉ ግድግዳ ላይ ኮድ ያደርጋሉ።',
          },
          {
            q: 'ሁለት ካሸሮች በቀን አንድ ሬጅስተር መጋራት ይችላሉ?',
            a: 'ይችላሉ። እያንዳንዱ ሽያጭ በመዘገበው ሰው ስም ይመዘገባል፤ ገቢውም በየካሸሩ ይቀርባል።',
          },
        ],
      },
    },
  },
];

export const publishedVenues = (): Venue[] => VENUES.filter((v) => v.published);

export const venueBySlug = (slug: string): Venue | undefined =>
  publishedVenues().find((v) => v.slug === slug);
