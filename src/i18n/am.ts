import type { Resources } from './en';

/**
 * Amharic copy, written the way a restaurant owner in Addis actually speaks —
 * not translated from the English line by line. Short sentences, common
 * loanwords where those are what staff say out loud, and the owner's worry
 * answered in the first line of every section rather than the last.
 *
 * Terms fixed deliberately, for review by a native speaker:
 *   the box            → ማሽን          (plain "machine"; ሳጥን read as a crate)
 *   the POS / register → ካሽ ሬጅስተር    (what staff say, not መመዝገቢያ)
 *   order              → ኦርደር         (universal in Ethiopian dining rooms)
 *   receipt            → ደረሰኝ
 *   Tax Authority      → ገቢዎች
 *   the internet       → ኔትወርክ        (what an outage is called in speech)
 *   waiter             → አስተናጋጅ
 *   cashier            → ካሸር
 *   kitchen            → ኩሽና
 *   plans (pricing)    → ጥቅሎች
 */
const am: Resources = {
  meta: {
    langName: 'አማርኛ',
    langShort: 'አማ',
    /**
     * Two words for the same machine, because buyers and the law do not use the same one.
     *
     * The page said only የሽያጭ መመዝገቢያ, which is what the directive calls it and what an accountant
     * writes. What a restaurant owner types into a search box is ካሽ ሬጅስተር, and often POS. Both are
     * here now, once each and in a sentence that still reads: this is vocabulary the audience
     * actually uses, not a list of terms.
     */
    title: 'ኢዚማዝ — የምግብ ቤት ካሽ ሬጅስተርና የሽያጭ መመዝገቢያ | ኢትዮጵያ',
    // Same order as the English: the money, the law, the outage, then the menu. See the note
    // there for why the QR menu no longer opens the sentence a search result shows.
    description:
      'ለኢትዮጵያ ካፌዎችና ምግብ ቤቶች ካሽ ሬጅስተር (POS) እና የሽያጭ መመዝገቢያ። እያንዳንዱን ብር ማን እንደተቀበለ ይሰይማል፤ መመሪያ ቁጥር 1142/2026ን የሚያሟላ ደረሰኝ ያትማል፤ መብራትና መስመር ሲቋረጡም ይሠራል። የQR ሜኑ፣ የኩሽና ትኬትና የሞባይል ክፍያ ተካትተዋል። በኪራይ ሳይሆን ገዝተው ይወስዱታል።',
  },
  nav: {
    reports: 'ሪፖርት',
    how: 'እንዴት ይሠራል',
    compliance: 'ደረሰኝ',
    plans: 'ዋጋ',
    contact: 'ያግኙን',
    /** "Start now" — the intent, not a rendering of the English words. */
    getStarted: 'አሁን ይጀምሩ',
    menuLabel: 'ዝርዝሩን ክፈት',
    closeLabel: 'ዝርዝሩን ዝጋ',
    skip: 'ወደ ዋናው ክፍል ዝለል',
  },
  chrome: {
    toDark: 'ወደ ጨለማ ገጽታ ቀይር',
    toLight: 'ወደ ብርሃን ገጽታ ቀይር',
    language: 'ቋንቋ',
  },
  hero: {
    eyebrow: 'ለካፌና ለምግብ ቤት ካሽ ሬጅስተር · ኢትዮጵያ',
    // "Every order is recorded. Every birr is counted." Built as Amharic rather
    // than mirrored from the English — see the long note in en.ts for why the
    // proposition moved off compliance and onto what an owner actually wants.
    //
    // Two clauses of the same shape, as in the English, because the line has to
    // scan in one pass. ይቆጠራል for the money and ሕጋዊ ነው for the receipt keep the
    // pair parallel, and both are the plain words a restaurant owner would use
    // rather than the accountant's.
    //
    // Still wants a native speaker's eye, along with the rest of this file.
    title: 'እያንዳንዱ ብር ይቆጠራል። እያንዳንዱ ደረሰኝ ሕጋዊ ነው።',
    // Three sentences, as in the English, and in the same order: who took the money, what the law
    // asks for, and that it keeps working when the power and the line go — each now naming the
    // thing the alternatives here do not do. See the long note in en.ts.
    //
    // The Amharic reader needs the second beat least — they are not the one comparing an imported
    // register — so it stays shorter than the English, and the weight goes on the third: bought,
    // not rented, and the records stay in the restaurant.
    body: 'ገንዘቡን ማን እንደተቀበለ ይሰይማል። ቲን ቁጥር፣ የተጨማሪ እሴት ታክስ ቁጥርና የኢትዮጵያ ቀን አስቀምጦ ሕጉ የሚጠይቀውን ያትማል። መብራትና መስመር ሲቋረጡም ይሸጣል — በገዙት ማሽን ላይ፣ መዝገቡም ከምግብ ቤትዎ ሳይወጣ።',
    // "Have Easymaz installed", not "start now" — see the note in en.ts. ያስገጥሙ
    // is the polite imperative of "to have something fitted", which is what a
    // commissioning visit is; nav.getStarted keeps አሁን ይጀምሩ for the header.
    primary: 'ኢዚማዝን ያስገጥሙ',
    secondary: 'ዋጋውን ይዩ',
    shotAlt: 'የኢዚማዝ ካሽ ሬጅስተር በካፌ ካውንተር ላይ፦ የመነካካት ስክሪን፣ የ80 ሚሜ ደረሰኝ ማተሚያ፣ የገንዘብ ሳጥንና ዩፒኤስ።',
  },
  reports: {
    eyebrow: 'ቀኑ ሲዘጋ',
    title: 'ማን ስንት እንደተቀበለ ሳያውቁ አይሂዱ።',
    body: 'እያንዳንዱ ሽያጭ በሠራው ሰው ስም ይመዘገባል። የቀኑ ሂሳብ እርስዎ ሲፈልጉ ዝግጁ ነው።',
    items: [
      {
        title: 'በየአስተናጋጁ፣ በየካሸሩ',
        body: 'የያዘው ኦርደር፣ የተቀበለው ጥሬ ገንዘብ፣ የሞባይል ክፍያ፣ ያልተከፈለውም።',
      },
      {
        title: 'ምን ተሸጠ፣ መቼ',
        body: 'በብዛት የተሸጠው፣ የሚጨናነቁ ሰዓቶች፣ አማካይ የኦርደር ዋጋ።',
      },
      {
        title: 'እያንዳንዱ ኦርደር ክፍያው ተመዝግቧል',
        body: 'ተከፍሏል ወይስ አልተከፈለም፣ በጥሬ ገንዘብ ወይስ በሞባይል። በኦርደሩ ላይ ነው፤ በሰው ትውስታ አይደለም።',
      },
      {
        title: 'የሚደመር ነገር የለም',
        body: 'የፈለጉትን ጊዜ ወደ ኤክሴል፤ በአንድ ጊዜ እስከ አንድ ዓመት፤ ቲንና የፈቃድ ቁጥሮችዎ በሰነዱ ላይ።',
      },
    ],
  },
  how: {
    eyebrow: 'ኦርደር እንዴት ይንቀሳቀሳል',
    title: 'አራት ደረጃ፤ አንድ ኦርደር።',
    // Labels only — the panel under each step shows what its sentence used to
    // describe. See the note in en.ts.
    steps: [
      { label: 'ስካን', body: 'ደንበኛ በጠረጴዛው ላይ ያለውን ኮድ ቃኝቶ ሜኑውን በአማርኛ ወይም በእንግሊዝኛ ያነባል።' },
      { label: 'ኦርደር', body: 'ራሱ ይልካል፤ ወይም አስተናጋጅ በካሽ ሬጅስተሩ ላይ ይይዘዋል።' },
      { label: 'ኩሽና', body: 'በኩሽናና በባር ይታተማል፤ ቦርዱም ገና የሚሠራውን ያሳያል።' },
      { label: 'ደረሰኝ', body: 'ካሸሩ በጥሬ ገንዘብ ወይም በሞባይል ክፍያ ይዘጋዋል፤ የሚታተመውም ይህ ነው።' },
    ],

    // The four screens, captured from Easymaz rather than drawn — see the long
    // note in en.ts. Every screen exists in both languages; these are the
    // Amharic captures, so an Amharic reader sees the product in Amharic.
    shots: {
      /** See the note on the English string: this is the disclosure, not a caption. */
      note: 'ኢዚማዝ ያተመው ደረሰኝ። በላዩ ላይ ያለው ምግብ ቤት ለማሳያ የተዘጋጀ ነው።',
      /** The one capture left on this page. The other three showed screens every product has. */
      receiptAlt: 'የጠረጴዛ 7 ደረሰኝ፦ ቲን፣ የተእታ ቁጥር፣ የFS ቁጥርና MRC ይዞ፣ በኢትዮጵያ ዘመን አቆጣጠር ተቀምጦ፣ ካሸር አበበ፣ አስተናጋጅ ሃና፣ 621.00 ብር በጥሬ ገንዘብ ተከፍሏል።',
    },
  },
  compliance: {
    eyebrow: 'መመሪያ ቁጥር 1142/2026',
    guideLink: 'ስለ መመሪያ 1142/2026 ማብራሪያውን ያንብቡ',
    // "“There was no network” does not become a defence." The English headline
    // turns the outage story into the legal argument; the Amharic does the same
    // with the phrase an owner would actually reach for as an excuse.
    title: 'ለመመሪያ ቁጥር 1142/2026 ተብሎ የተሠራ ነው።',
    // Two short sentences, same as the English, and the directive number is
    // left to the eyebrow above rather than repeated here. Amharic runs longer,
    // so this is cut to the two facts that matter: the receipt is a legal
    // document, and the obligation is the restaurant's.
    lede: 'ደረሰኙ አሁን ሕጋዊ ሰነድ ነው። ኃላፊነቱም የእርስዎ ነው፤ የሶፍትዌሩ አይደለም።',

    // Empty on purpose — see the note in en.ts. Do not guess a date or a fine.
    deadline: '',
    deadlineLine: 'ሕጉን የሚያሟላ ደረሰኝ ከ{{deadline}} ጀምሮ ይጠየቃል።',
    penalty: '',
    penaltyLine: 'ሕጉን የማያሟላ ደረሰኝ {{penalty}} ቅጣት ያስከትላል።',

    facts: [
      {
        title: 'በየደረሰኙ ላይ መረጃዎ',
        body: 'ቲን፣ የተእታ ቁጥር፣ FS እና MRC፤ በታተመው ወረቀትም በደንበኛው ስልክም፣ በኢትዮጵያ ዘመን አቆጣጠር ተቀምጦ።',
      },
      {
        title: 'ተቆጣጣሪ የሚያነበው መዝገብ',
        body: 'እያንዳንዱ ደረሰኝ፣ ስረዛና ተመላሽ ተመዝግቦ ይቀመጣል፤ ማውጣትም ይቻላል።',
      },
      {
        // The only claim on the page a reader can check for themselves: the receipt two sections
        // above prints these three figures. See the note on the English string.
        title: 'ተእታው ልክ ይሰላል',
        body: '15% ከድምሩ ላይ ተጨምሮ እንጂ በውስጡ ተይዞ አይደለም። ከላይ ያለው ደረሰኝ ያሳያል፦ 540.00፣ ከዚያ 81.00፣ ከዚያ 621.00። በተእታ ያልተመዘገበ ምግብ ቤት ምንም አያስከፍልም።',
      },
      {
        title: 'መመዝገቢያው በሚቋረጥበት ቀን',
        body: 'የወረቀት ደረሰኞች ገብተው፣ ሕጉ በሚሰጠው 72 ሰዓት ውስጥ እንዲቀርቡ ይከታተላል።',
      },
    ],

  },
  roles: {
    eyebrow: 'ማን ይጠቀመዋል',
    title: 'አራት ሰው፤ አንድ ምግብ ቤት።',
    body: 'እያንዳንዱ ሠራተኛ የሚሠራበትን ክፍል ብቻ ነው የሚያየው። ማንም መለያ አይጋራም፤ ስለዚህ ኃላፊነትም አይጋራም።',
    items: [
      { name: 'ባለቤት', body: 'ሪፖርት፣ ሜኑ፣ ዋጋ፣ የሠራተኛ አካውንት።' },
      { name: 'ካሸር', body: 'ክፍያ ይቀበላል፣ ደረሰኝ ያትማል፣ ሬጅስተሩን ይዘጋል።' },
      { name: 'አስተናጋጅ', body: 'ጠረጴዛ ላይ ኦርደር ይይዛል፣ የትኞቹ ወንበሮች ባዶ እንደሆኑም ያያል።' },
      { name: 'ኩሽና', body: 'የኩሽና ስክሪኑን ይሠራል፣ የተዘጋጀውን ያመለክታል።' },
    ],
  },
  plans: {
    eyebrow: 'ዋጋ',
    // The heading changed with the model: this is a sale now, not a subscription, so the Amharic
    // has to carry the same promise the English does — you buy it, you own it — before the reader
    // meets a monthly figure and takes it for the whole price.
    title: 'ይገዙታል። የእርስዎ ይሆናል።',
    body: 'ሥርዓቱ በአንድ ክፍያ ሙሉ በሙሉ የእርስዎ ይሆናል። የወሩ ክፍያ ለድጋፍ ነው፤ ቢቆምም ካሽ ሬጅስተርዎ አይቆምም።',
    perMonth: 'በወር፣ ለድጋፍ',
    perMonthPerLocation: 'በየቅርንጫፉ፣ በወር፣ ለድጋፍ',
    // Printed under the rate on every card. A monthly figure standing alone hides the licence, and
    // an Amharic reader must not be the one who finds it out on the phone. See the note in en.ts.
    licenceNote: 'እንዲሁም አንድ ጊዜ 138,000 ብር፤ ሥርዓቱም የእርስዎ ይሆናል',
    // Per branch, not per chain — see the note in en.ts. Each branch is its own Box and its own
    // licence, so a shared sentence understates what a chain is buying.
    licenceNotePerLocation: 'እንዲሁም በየቅርንጫፉ አንድ ጊዜ 138,000 ብር፤ ሥርዓቶቹም የእርስዎ ይሆናሉ',
    // VAT, said once and plainly — see the note in en.ts. An Amharic reader must not be the one who
    // works out the wrong total.
    vatNote: 'በዚህ ገጽ ላይ ያሉ ሁሉም ዋጋዎች 15% ተጨማሪ እሴት ታክስን ያካትታሉ። በተጨማሪ እሴት ታክስ የተመዘገቡ ከሆኑ በተለመደው መንገድ ተመላሽ ያደርጋሉ።',
    termsLabel: 'ድጋፍ፣ ከፈለጉ',
    termsFigure: '17,250 ብር',
    termsFigureNote: 'በወር፤ በምርጫ ነው',
    termsLines: [
      'ሁለት ወይም ከዚያ በላይ ሲኖርዎት በየሬስቶራንቱ በወር 15,525 ብር።',
      'ለ3፣ ለ6 ወይም ለ12 ወር ተወስዶ አስቀድሞ ይከፈላል።',
      'ድጋፍ ባይወስዱም፣ በኋላ ቢያቆሙም ካሽ ሬጅስተሩ ሽያጭ መመዝገቡን ይቀጥላል።',
    ],
    setupLabel: 'ለመክፈት ምን ያስከፍላል',
    setupFigure: '257,600 ብር',
    setupFigureNote: 'አንድ ጊዜ፣ ለአንድ ሬስቶራንት',
    // Support is not part of what it costs to open — see the note in en.ts.
    setupLines: [
      '119,600 ብር — ማሽኑ፣ የ80 ሚሜ ደረሰኝ ማተሚያ፣ የገንዘብ ሳጥንና ዩፒኤስ። ተጠንቶ፣ ተተክሎና ተፈትሾ።',
      '138,000 ብር — ፈቃዱ፣ ለዘለቄታው የእርስዎ። ከዚያ በኋላ ሥርዓቱን ማንም ሊወስደው አይችልም።',
      'ፈቃዱን ውል ሲፈራረሙ ቢከፍሉ 124,200 ብር፣ ወይም በአሥራ ሁለት ጊዜ በየወሩ 11,500 ብር።',
      'መሣሪያው ከውጭ ስለሚገባ ዋጋው ለሠላሳ ቀናት ይቆያል። ራውተር፣ ኬብልና ዋይፋይ የእርስዎ ናቸው።',
    ],
    // The earn-back, and no invented leakage figure — see the note in en.ts. Set against the first
    // year's 25,000 a month rather than the support fee alone, because 800 a day does not cover 833.
    // Both sums are multiplication the reader can check: 25,000 ÷ 30, and 400 × 3 × 30.
    roiLabel: 'ምን መመለስ አለበት',
    roiFigure: 'ከ975 ብር በታች',
    roiFigureNote: 'በቀን፣ በመጀመሪያው ዓመት',
    roiLines: [
      'የመጀመሪያው ዓመት በወር 28,750 ብር ነው፦ የ11,500 ብር የፈቃድ ክፍያና የ17,250 ብር ድጋፍ።',
      'በሠላሳ ቀን ሲካፈል ከላይ ያለው ቁጥር ነው። ከመጀመሪያው ዓመት በኋላ ድጋፍ ብቻ ይቀራል፦ ከ600 በታች።',
      'በየምሽቱ ሦስት የ400 ብር ጠረጴዛ ወደ ካሽ ሬጅስተሩ ካልደረሰ በወር 36,000 ብር ነው።',
      'ስሌት ነው፤ ቃል አይደለም።',
    ],
    currency: 'ብር',
    includesLabel: 'በ{{plan}} ያለው ሁሉ፣ ተጨማሪ',
    limitUsers: 'ሠራተኛ',
    limitLocations: 'ሬስቶራንቶች',
    popular: 'አብዛኛው ምግብ ቤት የሚመርጠው',
    choose: 'ይደውሉልኝ',
    proOnly: 'Professional',
    items: [
      {
        name: 'Professional',
        price: '17,250',
        // Explicit rather than absent: the dictionary's type is inferred from this
        // literal, and a field on only one plan makes the two plans different shapes.
        perLocation: false,
        forWho: 'ኩሽና ላለው ምግብ ቤት።',
        // Same order as the English: what a menu app cannot do, first.
        features: [
          'ካሽ ሬጅስተር ላይ ኦርደር መያዝ',
          'ለአስተናጋጅና ለካሸር አካውንት',
          'ደረሰኝ ማተም',
          'የሽያጭ ሪፖርት',
          'የኩሽና ስክሪን',
          'ለኩሽና ሠራተኛ አካውንት',
          'ጠረጴዛ መመደብ',
          'የዘገዩ ኦርደሮች ማሳወቂያ',
          'የሞባይል ክፍያ',
          'ያለ ገደብ ጠረጴዛና ሠራተኛ',
          'ለደንበኛ የQR ሜኑ',
          'ያለ ገደብ ምግብ ማስገባት',
        ],
        users: 'ያለ ገደብ',
        locations: '1',
      },
      {
        name: 'Enterprise',
        price: '15,525',
        perLocation: true,
        forWho: 'በአንድ አካውንት ለሚተዳደር ሰንሰለት።',
        features: [
          'ስንት ቅርንጫፍ ቢሆኑም በአንድ አካውንት',
          'በአንድ መግቢያ በቅርንጫፎች መካከል መቀያየር',
          'እያንዳንዱ ቅርንጫፍ የራሱ ካሽ ሬጅስተር፣ ሜኑና ሠራተኛ አለው',
          'ለሁሉም በአንድ ክፍያ፣ በየሬስቶራንቱ ዋጋ',
          'አዲስ አካውንት ሳይከፍቱ ቅርንጫፍ መጨመር',
        ],
        users: 'ያለ ገደብ',
        locations: '2+',
      },
    ],
  },
  support: {
    label: 'ድጋፍ',
    // Fallback only — see the note in en.ts.
    fallbackPhone: '0712-689272',
    fallbackHours: 'ሰኞ–ቅዳሜ፣ 8:30–18:30',
    /** The longer band, its own field now — see SupportContact on the API. */
    fallbackHoursCritical: 'ኢዚማዝ መሥራት ካቆመ፡ በየቀኑ፣ 8:00–22:00',
    answerWithin: 'በስልክ የተነገረ ብልሽት በሁለት ሰዓት ውስጥ ይመለሳል።',
    // The citation second, and what it buys them first — see the note in en.ts.
    answerWithinNote: 'ያ ምላሽ የመመሪያ ቁጥር 1142/2026 አንቀጽ 22(1)(b)(1) ማረጋገጫን ይዞ ይመጣል — ሥርዓቱ በማይሠራበት ጊዜ በወረቀት ደረሰኝ እንዲቆርጡ የሚፈቅደው ማረጋገጫ።',
  },
  contact: {
    eyebrow: 'ቀጣዩ እርምጃ',
    // The menu-photograph line moved up into the closing section. What belongs here is the
    // question somebody asks with a phone in their hand: do you come to where I am.
    title: 'ምግብ ቤትዎ የት እንዳለ ይንገሩን።',
    body: 'በአካል መጥተን እንመለከታለን፣ እንተክላለን፣ እንደግፋለን፤ ስለዚህ የመጀመሪያው ጥያቄ የት እንዳሉ ነው። ይህንና ምን እንደሚሸጡ ይንገሩን፤ ዋጋውን እንነግርዎታለን።',
    primary: 'ኢዚማዝን ያስገጥሙ',
    emailLabel: 'ወይም ሰው ያናግሩ',
    email: 'info@easymaz.com',
    subject: 'ኢዚማዝ ለምግብ ቤቴ',
  },
  callback: {
    title: 'እንዲደውልልዎ ይጠይቁ።',
    // Ethiopian clock, as everywhere in this file: 8:30 and 18:30 are 2፡30 and 12፡30. Narrowed with
    // the English — see the note there.
    body: 'ስምዎንና ስልክ ቁጥርዎን ይተዉ። ደውለን ለሱቅዎ ስንት እንደሚሆን እንነግርዎታለን። የምንደውለው ከሰኞ እስከ ቅዳሜ፣ ከ2፡30 እስከ 12፡30 ነው።',
    name: 'ሙሉ ስም',
    phone: 'ስልክ ቁጥር',
    plan: 'የሚፈልጉት',
    planAny: 'እስካሁን አልወሰንኩም',
    submit: 'ይደውሉልኝ',
    sending: 'እየተላከ ነው…',
    done: 'ተቀብለናል። ከሰኞ እስከ ቅዳሜ፣ ከ2፡30 እስከ 12፡30 ባለው ጊዜ በ{{phone}} እንደውልልዎታለን።',
    failed: 'አልተላከም። በዚህ ያግኙን፦',
    errName: 'እባክዎ ስምዎን ያስገቡ።',
    errPhone: 'ስልክ ቁጥሩን እንደ 0912 345 678 ያስገቡ።',
  },
  guides: {
    eyebrow: 'መመሪያ',
    updated: 'የተሻሻለው',
    indexTitle: 'ምግብ ቤት የሚሸጥባቸው ሕጎች ማብራሪያ',
    indexLede:
      'በኢትዮጵያ ካፌና ምግብ ቤት ላይ ተፈጻሚ የሆኑ መመሪያዎችና ግዴታዎች፣ ከሰነዶቹ ራሳቸው ተነስተው በቀላል ቋንቋ።',
    ctaLabel: 'ይህ ከየት መጣ',
    ctaBody:
      'ኢዚማዝ ለእነዚህ ሕጎች ተብሎ የተሠራ የሽያጭ መመዝገቢያ ነው፤ በአማርኛና በእንግሊዝኛ።',
    ctaLink: 'ምን እንደሚሠራ ይዩ',
  },
  cta: {
    eyebrow: 'ቀጥሎ ምን ይሆናል',
    // The switching cost, answered where it is felt. See the note on the English string: what
    // stops a restaurant changing register is the evening somebody imagines spending typing the menu
    // in twice, not the installation visit.
    title: 'ሜኑዎ ከፎቶ።',
    body: 'የወረቀት ሜኑዎን ፎቶ ያንሱ፤ ኢዚማዝ ምድቦቹን፣ ምግቦቹንና ዋጋውን በአማርኛና በእንግሊዝኛ አንብቦ ያወጣዋል። ቀጥሎ ሰው መጥቶ ቦታውን ለክቶ ማሽኑን ተክሎ ከእርስዎ ጋር ይፈትሸዋል። አንድ ምሽት እንጂ አንድ ሳምንት አይደለም።',
  },
  footer: {
    rights: '© 2026 ኢዚማዝ። ለኢትዮጵያ ካፌዎችና ምግብ ቤቶች የተሠራ የሽያጭ መመዝገቢያ።',
  },
};

export default am;
