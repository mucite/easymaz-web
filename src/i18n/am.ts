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
      'ለኢትዮጵያ ካፌዎችና ምግብ ቤቶች ካሽ ሬጅስተር እና የሽያጭ መመዝገቢያ። እያንዳንዱን ብር ማን እንደተቀበለ ይሰይማል፤ መመሪያ ቁጥር 1142/2026ን የሚያሟላ ደረሰኝ ያትማል፤ መብራትና መስመር ሲቋረጡም ይሠራል። በኪራይ ሳይሆን ገዝተው ይወስዱታል።',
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
    // Four short sentences, matching the English beat for beat — see the note there. Declarative,
    // not imperative: "know", "print", "buy once" is ordinary English marketing and is not
    // idiomatic Amharic, which is the same reason the headline above is not an imperative.
    body: 'ገንዘቡን ማን እንደተቀበለ ይሰይማል። ሕጉ የሚጠይቀውን ደረሰኝ በአማርኛ ያትማል። መብራትና መስመር ሲቋረጡም ይሸጣል። የእርስዎ ንብረት ነው — ወርሃዊ ኪራይ የለም።',
    // "Have Easymaz installed", not "start now" — see the note in en.ts. ያስገጥሙ
    // is the polite imperative of "to have something fitted", which is what a
    // commissioning visit is; nav.getStarted keeps አሁን ይጀምሩ for the header.
    primary: 'ኢዚማዝን ያስገጥሙ',
    secondary: 'ዋጋውን ይዩ',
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
    licenceNote: 'እንዲሁም አንድ ጊዜ ፈቃድ፣ ከ124,200 ብር ጀምሮ',
    // Per branch, not per chain — see the note in en.ts. Each branch is its own Box and its own
    // licence, so a shared sentence understates what a chain is buying.
    licenceNotePerLocation: 'እንዲሁም በየቅርንጫፉ አንድ ጊዜ ፈቃድ፣ ከ124,200 ብር ጀምሮ',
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
    setupFigure: 'ከ199,200 ብር ጀምሮ',
    setupFigureNote: 'መሠረታዊ፦ ፈቃድና ሚኒ ፒሲ',
    // Support is not part of what it costs to open — see the note in en.ts.
    setupLines: [
      'መሠረታዊ፦ ፈቃድ 124,200 ብርና ሚኒ ፒሲ 75,000 ብር። ሌላውን ራስዎ ያመጣሉ።',
      'ሙሉ ተከላ፦ ፈቃድ 138,000 ብርና ሁሉም መሣሪያ፣ ተተክሎ።',
      'ፈቃዱ በአንድ ጊዜ፣ ወይም በስድስት ወር ልዩነት 2 × 69,000 ብር።',
      'የሙሉ ተከላ መሣሪያ በዕለቱ ዋጋ ይሰጥበታል። መሣሪያ ከመታዘዙ በፊት ይከፈላል።',
    ],
    // The earn-back, and no invented leakage figure — see the note in en.ts. Set against the first
    // year's 25,000 a month rather than the support fee alone, because 800 a day does not cover 833.
    // Both sums are multiplication the reader can check: 25,000 ÷ 30, and 400 × 3 × 30.
    roiLabel: 'ምን መመለስ አለበት',
    roiFigure: 'ከ975 ብር በታች',
    roiFigureNote: 'በቀን፣ በመጀመሪያው ዓመት',
    roiLines: [
      'የመጀመሪያው ዓመት በወር 28,750 ብር ነው፦ ፈቃዱ በአሥራ ሁለት ተከፍሎና የ17,250 ብር ድጋፍ።',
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
    answerWithinNote: 'በዚያ ጊዜ ውስጥ ማስተካከል ካልቻልን ያለመቻላችንን የሚገልጽ ማረጋገጫ ይሰጥዎታል፤ በመመሪያ ቁጥር 1142/2026 አንቀጽ 22(1)(ለ)(1) መሠረትም ሥርዓቱ እስኪመለስ በወረቀት ደረሰኝ እንዲቆርጡ የሚፈቅደው ያ ማረጋገጫ ነው።',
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
  /**
   * የዋጋ ገጹ — the price page. Built as Amharic rather than translated clause by clause, and
   * wanting a native speaker's eye like the rest of this file.
   *
   * <p>The figures are the same figures. Nothing here may disagree with `plans` or with the
   * English page, because a reader who switches language to check a number and finds a different
   * one has been given a reason to stop reading.
   */
  pricing: {
    eyebrow: 'ዋጋ',
    // "How much an Easymaz sales register costs in Ethiopia" — the question in the words it is
    // asked in, with whose price it is said in the heading rather than left to the first line.
    title: 'የኢዚማዝ ካሽ ሬጅስተር ዋጋ በኢትዮጵያ',
    description:
      'የካሽ ሬጅስተር ዋጋ በኢትዮጵያ፦ መሠረታዊ ከ199,200 ብር ጀምሮ፤ የሚገዛ እንጂ የሚከራይ አይደለም። የሙሉ ተከላ መሣሪያ በዕለቱ ዋጋ ይሰጥበታል። ተ.እ.ታ.ን ያካትታል።',
    lede:
      'የሚገዛ እንጂ የሚከራይ አይደለም። ሁለት ጥቅሎች፦ የራስዎ ማተሚያ፣ የገንዘብ ሳጥንና ዩፒኤስ ካለዎት መሠረታዊ፤ ሁሉም እንዲተከልልዎ ከፈለጉ ሙሉ ተከላ። መሠረታዊ ከሚኒ ፒሲው ጋር 199,200 ብር ነው። የሙሉ ተከላ መሣሪያ በዕለቱ ዋጋ ይሰጥበታል። ሁሉም ዋጋዎች ተ.እ.ታ.ን ያካትታሉ።',
    // The two packages — see the note in en.ts. Core mini PC has a fixed price with a validity date; Turnkey equipment is quoted on the day.
    packagesLabel: 'ሁለት ጥቅሎች',
    packagesRecommended: 'የሚመከር',
    packagesWeLabel: 'እኛ የምናቀርበው',
    packagesYouLabel: 'እርስዎ የሚያቀርቡት',
    packagesPayLabel: 'ክፍያ',
    packages: [
      {
        name: 'መሠረታዊ',
        forWho: 'ማተሚያ፣ የገንዘብ ሳጥንና ዩፒኤስ አለዎት፣ ወይም ራስዎ ይገዛሉ።',
        price: '199,200 ብር',
        priceNote: 'ፈቃድና ሚኒ ፒሲ፣ ሲፈረም',
        we: [
          'ፈቃድ፣ ዘላቂ',
          'ኢዚማዝ የተጫነበት ሚኒ ፒሲ',
          'ተከላ፣ በዕለቱ ዋጋ ይሰጥበታል',
        ],
        you: ['ታብሌትና ስታንድ', 'የ80 ሚሜ ቴርማል ማተሚያ', 'የገንዘብ ሳጥን', 'ዩፒኤስ'],
        pay: ['ፈቃድ፦ ሲፈረም 124,200 ብር፣ ወይም 2 × 69,000 ብር', 'ሚኒ ፒሲ፦ 75,000 ብር፣ ከመታዘዙ በፊት ይከፈላል'],
      },
      {
        name: 'ሙሉ ተከላ',
        forWho: 'ሁሉንም እኛ እንለካለን፣ እናስገባለን፣ እንተክላለን፣ እንፈትናለን።',
        price: '138,000 ብር',
        priceNote: 'ፈቃድ፣ መሣሪያው በዕለቱ ዋጋ ይሰጥበታል',
        we: [
          'ፈቃድ፣ ዘላቂ',
          'ሚኒ ፒሲ፣ የታብሌት ስታንድ፣ የ80 ሚሜ ቴርማል ማተሚያ፣ የገንዘብ ሳጥን፣ ዩፒኤስ',
          'ልኬት፣ ተከላና ፈተና',
        ],
        you: ['ታብሌት'],
        pay: ['ፈቃድ፦ ሲፈረም 138,000 ብር፣ ወይም 2 × 69,000 ብር', 'መሣሪያ፦ በዕለቱ ዋጋ ይሰጥበታል፣ ከመታዘዙ በፊት ይከፈላል'],
      },
    ],
    packagesSpec: 'ሚኒ ፒሲ፦ Intel N100 ወይም N150፣ 16 ጂቢ፣ 512 ጂቢ NVMe፣ 2.5GbE። የሚኒ ፒሲው ዋጋ እስከ ጃንዋሪ 31 ቀን 2027 ይጸናል። ዋጋ ማቅረቢያ ለ30 ቀን ይጸናል።',
    tableLabel: 'ሁሉም ክፍያዎች በአንድ ሠንጠረዥ',
    tableHead: { item: 'ምን', price: 'ዋጋ', note: 'ሁኔታዎች' },
    rows: [
      {
        item: 'ፈቃድ፣ መሠረታዊ',
        price: '124,200 ብር',
        note: 'አንድ ጊዜ፣ ዘላቂ። ሲፈረም፣ ወይም በስድስት ወር ልዩነት 2 × 69,000 ብር።',
      },
      {
        item: 'ፈቃድ፣ ሙሉ ተከላ',
        price: '138,000 ብር',
        note: 'አንድ ጊዜ፣ ዘላቂ። ሲፈረም፣ ወይም በስድስት ወር ልዩነት 2 × 69,000 ብር።',
      },
      {
        item: 'ሚኒ ፒሲ፣ መሠረታዊ',
        price: '75,000 ብር',
        note: 'አንድ ጊዜ። እስከ ጃንዋሪ 31 ቀን 2027 ይጸናል። ከመታዘዙ በፊት ይከፈላል።',
      },
      {
        item: 'ሌላ መሣሪያ',
        price: 'በዕለቱ',
        note: 'መሠረታዊ፦ ተከላ። ሙሉ ተከላ፦ ሁሉም ተተክሎ። ከመታዘዙ በፊት ይከፈላል።',
      },
      {
        item: 'ድጋፍ፣ ፕሮፌሽናል',
        price: '17,250 ብር',
        note: 'በወር፣ ለአንድ ሬስቶራንት። በሦስት፣ በስድስት ወይም በአሥራ ሁለት ወር ቀድሞ ይከፈላል፤ ስለዚህ አጭሩ ጊዜ 51,750 ብር ነው።',
      },
      {
        item: 'ድጋፍ፣ ኢንተርፕራይዝ',
        price: '15,525 ብር',
        note: 'ሁለትና ከዚያ በላይ ሬስቶራንቶች በአንድ ሒሳብ ሲኖሩ፣ ለእያንዳንዱ ሬስቶራንት በወር።',
      },
    ],
    faqLabel: 'ገዢዎች የሚጠይቁት',
    faq: [
      {
        q: 'ድጋፍ መክፈል ካቆምኩ ኢዚማዝ መሥራት ያቆማል?',
        a: 'አያቆምም። ፈቃዱ ዘላቂ ነው፤ ሥርዓቱም የእርስዎ ነው፦ የድጋፍ ጊዜ ይኑር አይኑር ትእዛዝ መቀበሉን፣ ደረሰኝ ማተሙንና ሽያጭ መመዝገቡን ይቀጥላል። ድጋፍ የሚገዛው ሰውን እንጂ ሶፍትዌሩን አይደለም።',
      },
      {
        q: 'የድጋፍ ክፍያው በትክክል ለምንድን ነው?',
        a: 'መመሪያው የሚጥላቸው ሁለት ነገሮችና አንድ የሒሳብ ጉዳይ። የመመሪያ ቁጥር 1142/2026 አንቀጽ 14(1)(ሠ) እውቅና ያለው አቅራቢ በድረ-ገጽና በስልክ የሚደረስበት የተደራጀ የድጋፍ ማዕከል እንዲኖረው ይጠይቃል፤ ማዕከል ከሌለ እውቅና የለም፤ እውቅና ከሌለም ማንም በዚያ ሥርዓት ሽያጭ በሕጋዊ መንገድ መመዝገብ አይችልም። አንቀጽ 22(1)(ለ)(1) ደግሞ በመቋረጥ ጊዜ የሚያገኙት ነው፦ ብልሽቱ በሁለት ሰዓት ውስጥ ማስተካከል ካልተቻለ ያለመቻሉን የሚገልጽ የጽሑፍ ማረጋገጫችን ሥርዓቱ እስኪመለስ በወረቀት እንዲያስከፍሉ ይፈቅድልዎታል። ይህ ማረጋገጫ የድጋፍ ክፍያው ከሚገዛው ውስጥ አይደለም፤ ከቶም አልነበረም — በመመሪያው ሥር ያለዎት ሽፋን ነውና የድጋፍ ጊዜ ይኑር አይኑር ያገኙታል። ክፍያው የሚገዛው ምላሹ በምን ያህል ፍጥነት እንደሚደርስና በየትኞቹ ሰዓታት እንደሚሰጥ ነው። ሦስተኛው ሕግ ሳይሆን ሒሳብ ነው፦ ምግብ ቤት መሸጥ በማይችልበት ጊዜ መስመሩ በየቀኑ ከጠዋቱ 2፡00 እስከ ማታ 4፡00 ይመለሳል፤ ይህ በሳምንት ዘጠና ስምንት ሰዓት ሲሆን ከአንድ ሰው በላይ ይጠይቃል። በወር 17,250 ብር የሚከፍለው ይህንን ነው፤ ቁጥሩም ትንሽ እንዲመስል ተብሎ ሳይሆን ለዚህ ነው እንደዚህ የሆነው።',
      },
      {
        q: 'ፈቃዱን በክፍያ ማከፋፈል ይቻላል?',
        a: 'ይቻላል፦ በስድስት ወር ልዩነት ሁለት ጊዜ 69,000 ብር። መሣሪያው ከመታዘዙ በፊት ሙሉ በሙሉ ይከፈላል።',
      },
      {
        q: 'የሙሉ ተከላ መሣሪያ ለምን በዕለቱ ዋጋ ይሰጥበታል?',
        a: 'ከውጭ ስለሚገባና ለክፍሉ ስለሚመረጥ ዋጋው ይለዋወጣል። የመሠረታዊ ሚኒ ፒሲ አንድ ሞዴል ስለሆነ እስከ ጃንዋሪ 31 ቀን 2027 ቋሚ ዋጋ አለው።',
      },
      {
        q: 'ተጨማሪ እሴት ታክስ በዋጋው ውስጥ አለ?',
        a: 'አለ። በዚህ ገጽ ላይ ያሉ ሁሉም ዋጋዎች 15% ተጨማሪ እሴት ታክስን ያካትታሉ። በተጨማሪ እሴት ታክስ የተመዘገበ ሬስቶራንት በተለመደው መንገድ ተመላሽ ያደርጋል።',
      },
      {
        q: 'ታብሌቱ ተካትቷል?',
        a: 'አልተካተተም። የሚይዘው ስታንድ ተካትቷል፤ ሚኒ ፒሲው፣ ማተሚያው፣ የገንዘብ ሳጥኑና ዩፒኤሱም እንዲሁ — ካሸሩ የሚሠራበትን ታብሌት ግን ራስዎ ይገዛሉ። አብዛኛው ምግብ ቤት አስቀድሞ አለው፤ የሌለውም ከየትም መግዛት ይችላል፤ ስለዚህ ትርፍ አንጨምርበትም። በዳሰሳው ቀን ያለዎትን ይንገሩን፤ ለሥራው ይሆናል አይሆንም እንነግርዎታለን።',
      },
      {
        q: 'የመሣሪያው ክፍያ ምን ይሸፍናል?',
        a: 'መሠረታዊ፦ ሚኒ ፒሲውን (75,000 ብር) እና ተከላውን። ሙሉ ተከላ፦ ሚኒ ፒሲ፣ የታብሌት ስታንድ፣ የ80 ሚሜ ቴርማል ማተሚያ፣ የገንዘብ ሳጥንና ዩፒኤስ፣ ተለክተው፣ ተተክለውና ተፈትነው። ታብሌቱ በየትኛውም አይካተትም።',
      },
    ],
    fromHome: 'ሙሉ ዋጋውን ይዩ',
  },
  /**
   * የQR ሜኑ ገጽ. Built as Amharic rather than translated clause by clause, and wanting a native
   * speaker's eye like the rest of this file.
   *
   * <p>This is the page with the most Amharic search behind it — የQR ሜኑ and ዲጂታል ሜኑ are what a
   * restaurant owner types — and the one where the competition is thickest, so the argument has to
   * be the one only this product can make: the menu is attached to a register.
   */
  qrMenu: {
    eyebrow: 'የQR ሜኑ',
    title: 'ትእዛዝ የሚቀበል የQR ሜኑ',
    description:
      'በእያንዳንዱ ጠረጴዛ ላይ ኮድ፣ ሜኑው በአማርኛና በእንግሊዝኛ፣ ትእዛዙም በቀጥታ ወደ ኩሽናውና ወደ መመዝገቢያው ይሄዳል። ሜኑው የሽያጭ መመዝገቢያው አካል ነው እንጂ የተለየ ክፍያ ያለው የተለየ ምርት አይደለም።',
    lede:
      'በእያንዳንዱ ጠረጴዛ ላይ ኮድ፣ ሜኑው በአማርኛና በእንግሊዝኛ፣ ትእዛዙም በቀጥታ ወደ ኩሽናውና ወደ መመዝገቢያው ይሄዳል። ሜኑው የሽያጭ መመዝገቢያው አካል ነው እንጂ የተለየ ክፍያ ያለው የተለየ ምርት አይደለም።',
    shotsLabel: 'ደንበኛው የሚይዘው',
    shotsNote: 'ኢዚማዝ በሥራ ላይ። በእነዚህ ስክሪኖች ላይ ያለው ካፌ የማሳያ ምግብ ቤታችን ነው።',
    menuAlt: 'የQR ሜኑ በስልክ ላይ፦ ምድቦችና ምግቦች ከዋጋቸው ጋር፣ ደንበኛው በመረጠው ቋንቋ።',
    orderAlt: 'ትእዛዝ በስልክ ላይ፦ ሁለት ሽሮና አንድ ቡና ለጠረጴዛ 7፣ ከመላኩ በፊት ካለው ጠቅላላ ጋር።',
    kitchenAlt: 'የኩሽና ሰሌዳ፦ የጠረጴዛ 7 ትእዛዝ በቲኬት ላይ፣ ገና መሠራት ያለበት ከጎኑ።',
    dinerLabel: 'ደንበኛው የሚያደርገው',
    diner: [
      'በጠረጴዛው ላይ ያለውን ኮድ ይቃኛል።',
      'ሜኑውን በአማርኛ ወይም በእንግሊዝኛ ያነባል፤ ምርጫው የእሱ ነው።',
      'ትእዛዙን ራሱ ይልካል፤ ወይም ለአስተናጋጅ ይሰጣል፤ አስተናጋጁም በመመዝገቢያው ላይ ይመዘግበዋል።',
    ],
    kitchenLabel: 'ትእዛዙ የሚሄድበት',
    kitchen: [
      'በኩሽናውና በመጠጥ ቤቱ ይታተማል።',
      'ሰሌዳው ገና መሠራት ያለበትን ያሳያል።',
      'ካሸሩ በጥሬ ገንዘብ ወይም በሞባይል ክፍያ ያወራርደዋል፤ ደረሰኙም ቲን፣ የተእታ ቁጥር፣ የደረሰኝ ቁጥርና የማሽን ምዝገባ ኮድ ይዞ ይወጣል።',
    ],
    photoLabel: 'ሜኑዎ ከፎቶ',
    photoBody:
      'የወረቀት ሜኑውን ፎቶ ያንሱት፤ ኢዚማዝም መልሶ ያነብበዋል፦ ምድቦችን፣ ምግቦችንና ዋጋዎችን፣ በአማርኛና በእንግሊዝኛ። ሁለት መቶ ምግብ በማሽን ውስጥ ለመተየብ ማንም ምሽት አያጠፋም።',
    notLabel: 'ሜኑ መመዝገቢያ አይደለም',
    notBody:
      'ዲጂታል ሜኑ የሚሸጡትን ያሳያል። የሽያጭ መመዝገቢያ ግን መሸጥዎን ይመዘግባል፣ ገንዘቡን ማን እንደተቀበለ ይሰይማል፣ ሕጉ የሚጠይቀውንም ደረሰኝ ያትማል። ሜኑውን ዲጂታል ያደረገ ምግብ ቤት በዚያው ልክ ስለ መመሪያ 1142/2026 ያደረገው ነገር የለም።',
    notLink: 'የQR ሜኑ ለምን የሽያጭ መመዝገቢያ እንዳልሆነ ያንብቡ',
    faqLabel: 'ደንበኞችና ባለቤቶች የሚጠይቁት',
    faq: [
      {
        q: 'ደንበኛው የሚጭነው ነገር አለ?',
        a: 'የለም። ሜኑው በጠረጴዛው ላይ ካለው ኮድ ተነስቶ በስልኩ ማሰሻ ውስጥ ይከፈታል።',
      },
      {
        q: 'ሜኑው በአማርኛ ነው?',
        a: 'በአማርኛም በእንግሊዝኛም። ደንበኛው ይመርጣል፤ አንዱ ሜኑ ለሁለቱም ያገለግላል፤ ሁለተኛ ቅጂ ማዘመን አያስፈልግም።',
      },
      {
        q: 'የQR ሜኑው የተለየ ወራዊ ክፍያ አለው?',
        a: 'የለም። የሥርዓቱ አካል ነው፤ ሥርዓቱም የሚከራይ ሳይሆን አንድ ጊዜ የሚገዛ ነው። ለሜኑው ብቻ የሚከፈል ክፍያ የለም።',
      },
    ],
    // The link from the home page's four steps.
    fromHome: 'የQR ሜኑው ምን እንደሚሠራ',
    priceLink: 'የሽያጭ መመዝገቢያ ስንት ያስከፍላል',
  },
  /**
   * የካሽ ሬጅስተር ገጽ. Built as Amharic, wanting a native speaker's eye like the rest of this file.
   *
   * <p>ካሽ ሬጅስተር is the word a restaurant owner types; የሽያጭ መመዝገቢያ is the word the directive uses.
   * Both are here, as they are in meta.title, because the page has to be found by the first and
   * believed by the second.
   */
  register: {
    eyebrow: 'መመዝገቢያው',
    navLabel: 'መመዝገቢያ',
    title: 'ካሽ ሬጅስተር ማሽን በኢትዮጵያ፦ ከእሱ ጋር የሚመጣው',
    description:
      'ለምግብ ቤቶች ካሽ ሬጅስተር ማሽን፦ ጥሬ ገንዘብና ሞባይል ክፍያን በካሸሩ ስም ይመዘግባል፤ መመሪያ 1142/2026 የሚጠይቀውን ደረሰኝ ያትማል። ተተክሎና ተፈትኖ ይሰጣል።',
    lede:
      'በካውንተሩ ላይ ሚኒ ፒሲ፣ በሳጥኑ ላይ ለራስዎ ታብሌት የሚሆን ስታንድ፣ የ80 ሚሜ ቴርማል ደረሰኝ ማተሚያ፣ የገንዘብ ሳጥንና ዩፒኤስ — ለክፍሉ ተለክተው፣ ተተክለውና ማንም ከመሸጡ በፊት ተፈትነው። በእነሱ ላይ የሚሠራው ደግሞ እያንዳንዱን ሽያጭ ገንዘቡን በተቀበለው ሰው ስም ይመዘግባል፤ መመሪያ 1142/2026 የሚጠይቀውንም ደረሰኝ ያትማል።',
    arrivesLabel: 'የሚመጣው',
    arrives: [
      'መመዝገቢያው የሚሠራበት ሚኒ ፒሲ (Intel N100 ወይም N150፣ 16 ጂቢ፣ 512 ጂቢ NVMe፣ 2.5GbE)።',
      'በገንዘብ ሳጥኑ ላይ የሚቀመጥ የታብሌት ስታንድ። ካሸሩ የሚሠራበት ታብሌት ግን በዚህ ክፍያ ውስጥ የለም — እሱን ራስዎ ይገዛሉ።',
      'የ80 ሚሜ ቴርማል ደረሰኝ ማተሚያ።',
      'የገንዘብ ሳጥን፤ የታተመው ደረሰኝ የሚከፍተው።',
      'ዩፒኤስ፤ የመብራት መቋረጥ የምሽቱ መጨረሻ እንዳይሆን።',
      'መጀመሪያ የክፍሉ ልኬት፣ ከዚያ ተከላ፣ ከዚያም ከእርስዎ ጋር ፈተና፤ ከዚያ በኋላ ርክክብ።',
    ],
    arrivesNote:
      'ይህ ሙሉ ተከላ ነው። በመሠረታዊ የሚመጣው ሚኒ ፒሲው ብቻ ነው። የወረቀት ሜኑውን ፎቶ ያንሱት፤ ኢዚማዝም መልሶ ያነብበዋል፦ ምድቦችን፣ ምግቦችንና ዋጋዎችን፣ በአማርኛና በእንግሊዝኛ። አንድ ምሽት እንጂ አንድ ሳምንት አይደለም።',
    rolesLabel: 'እያንዳንዱ ሰው የሚያየው',
    roles: [
      { name: 'ባለቤት', body: 'ሪፖርቶች፣ ሜኑ፣ ዋጋዎችና የሠራተኛ አካውንቶች።' },
      { name: 'ካሸር', body: 'ክፍያ ይቀበላል፣ ደረሰኝ ያትማል፣ መመዝገቢያውን ይዘጋል።' },
      { name: 'አስተናጋጅ', body: 'በጠረጴዛ ላይ ትእዛዝ ይቀበላል፤ የትኞቹ ወንበሮች ባዶ እንደሆኑ ያያል።' },
      { name: 'ኩሽና', body: 'የኩሽና ስክሪኑን ይሠራል፤ ትእዛዞችን ዝግጁ ብሎ ምልክት ያደርጋል።' },
    ],
    rolesNote: 'ማንም አካውንት አይጋራም፤ ስለዚህ ማንም ተጠያቂነትን አይጋራም።',
    printsLabel: 'የሚያትመው',
    prints: [
      'ቲንዎን፣ የተእታ ቁጥርዎን፣ የደረሰኝ ቁጥሩንና የማሽን ምዝገባ ኮዱን፤ በወረቀቱም በደንበኛው ስልክም ላይ።',
      'ቀኑን በኢትዮጵያ ዘመን አቆጣጠር።',
      '15% ተእታ ከድምሩ በላይ እንጂ በውስጡ አይደለም። በተእታ ያልተመዘገበ ምግብ ቤት ምንም አያስከፍልም።',
      'እያንዳንዱን ደረሰኝ፣ ስረዛና ተመላሽ ወደ ሚወጣ መዝገብ፤ ለምርመራም ይወጣል።',
    ],
    outageLabel: 'መብራት የሚጠፋበት ምሽት',
    outage: [
      'መሸጡን ይቀጥላል። ዩፒኤሱ ማሽኑንና ማተሚያውን ይይዛል።',
      'በመቋረጥ ጊዜ የተጻፉ የወረቀት ደረሰኞች ገብተው ሕጉ በሚሰጠው 72 ሰዓት ውስጥ ይከታተላሉ።',
      'በስልክ የተነገረ ብልሽት በሁለት ሰዓት ውስጥ ይመለሳል። በዚያ ጊዜ ውስጥ ማስተካከል ካልተቻለ ያለመቻሉን እናረጋግጣለን፤ በአንቀጽ 22(1)(ለ)(1) መሠረትም ሥርዓቱ እስኪመለስ በወረቀት ደረሰኝ እንዲሰጡ የሚፈቅደው ያ ማረጋገጫ ነው።',
    ],
    closingLabel: 'ሲዘጋ የሚነግርዎት',
    closing: [
      'የተቀበሉት ትእዛዝ፣ ጥሬ ገንዘብ፣ የሞባይል ክፍያና ገና ያልተከፈለው፤ በየአስተናጋጁና በየካሸሩ።',
      'በብዛት የተሸጡ ምግቦች፣ የሥራ ሰዓትዎ የሚጨናነቅበት ጊዜ፣ አማካይ ትእዛዝ።',
      'እስከ አንድ ዓመት ድረስ ማንኛውም ጊዜ ወደ ኤክሴል ይወጣል፤ ቲንዎና የፈቃድ ቁጥሮችዎም በሉሁ ላይ ይሆናሉ።',
    ],
    faqLabel: 'ባለቤቶች የሚጠይቁት',
    faq: [
      {
        q: 'ኢዚማዝ ማሽን ነው ወይስ ሶፍትዌር?',
        a: 'ሁለቱም ናቸው፤ ተለያይተውም ይገዛሉ። ፈቃዱ ዘላቂ ነው። መሣሪያው በዕለቱ ዋጋ ይሰጥበታል፦ በመሠረታዊ ሚኒ ፒሲው ብቻ፣ በሙሉ ተከላ ሁሉም።',
      },
      {
        q: 'ያለ ኢንተርኔት ይሠራል?',
        a: 'ትእዛዝ መቀበሉን፣ ደረሰኝ ማተሙንና ሽያጭ መመዝገቡን ይቀጥላል። ሽያጭ የሚመዘገበው በክላውድ ሳይሆን በምግብ ቤቱ ውስጥ ባለው መመዝገቢያ ላይ ነው፤ በመቋረጥ ጊዜ የተጻፉ የወረቀት ደረሰኞችም ከዚያ በኋላ ባሉት 72 ሰዓታት ውስጥ ይከታተላሉ።',
      },
      {
        q: 'ሠራተኞች እስኪጠቀሙበት ምን ያህል ጊዜ ይወስዳል?',
        a: 'ሜኑው የሚሠራው ከወረቀቱ ፎቶ ነው፤ የሥራ ድርሻዎቹም በተከላው ቀን ይዘጋጃሉ። አንድ ምሽት እንጂ አንድ ሳምንት አይደለም።',
      },
    ],
    priceLink: 'ስንት እንደሚያስከፍል',
    menuLink: 'አብሮት የሚመጣው የQR ሜኑ',
    fromHome: 'የሚመጣው ምንድን ነው፣ እያንዳንዱ ሰውስ ምን ያያል',
  },
  venues: {
    eyebrow: 'ሬጅስተሩ በክፍሉ',
    faqLabel: 'ባለቤቶች የሚጠይቁት',
    otherLabel: 'ሌሎች ክፍሎች',
    registerLink: 'ምን እንደሚመጣና እያንዳንዱ ሰው ምን እንደሚያይ',
    priceLink: 'ስንት እንደሚያስከፍል',
    fromRegister: 'በእርስዎ ክፍል ውስጥ ምን ይመስላል',
    fromRegisterNote:
      'ባር፣ ሆቴልና ቆጣሪ ይህን የሚገዙት በሦስት የተለያየ ምክንያት ነው። እያንዳንዱ የትኛው ምክንያት እንደሆነና ሬጅስተሩ በዚያ ክፍል ውስጥ ምን ማድረግ እንደማይችል የሚናገር ገጽ አለው።',
  },
  addis: {
    eyebrow: 'አዲስ አበባ',
    navLabel: 'አዲስ አበባ',
    title: 'በአዲስ አበባ ተተክሎ የሚሰጥ ካሽ ሬጅስተር',
    description:
      'ለጥሬ ገንዘብና ለሞባይል ክፍያ የሚሆን ካሽ ሬጅስተር፣ በአዲስ አበባ ምግብ ቤትዎ ድረስ መጥተን፦ ክፍሉን እንለካለን፣ እንተክላለን፣ ከእርስዎ ጋር እንፈትሻለን፣ ሲበላሽም ተመልሰን እንመጣለን።',
    lede:
      'ሰው ወደ ምግብ ቤትዎ ይመጣል፣ ክፍሉን ይለካል፣ ማሽኑን ይተክላል፣ ማንም ከመሸጡ በፊት ከእርስዎ ጋር ይፈትሸዋል — ሲበላሽም ተመልሶ ይመጣል። በዚህ ከተማ ሬጅስተር መግዛት ማለት ይህ መሆን አለበት፤ የመጀመሪያው ጥያቄያችን የት እንዳሉ የሆነውም ለዚህ ነው።',
    visitLabel: 'በቅደም ተከተል የሚሆነው',
    visit: [
      'ምግብ ቤቱ የት እንዳለና ምን እንደሚሸጡ ይንገሩን። ከሰኞ እስከ ቅዳሜ፣ ከ2፡30 እስከ 12፡30 እንደውልልዎታለን።',
      'መጥተን ክፍሉን እናያለን፦ ካሽ ሬጅስተሩ የት እንደሚቀመጥ፣ ኩሽናውና ባሩ የት እንደሚያትሙ፣ ማታ መብራቱ ምን እንደሚያደርግ።',
      'የመሣሪያውን ዋጋ በዚያኑ ቀን እንሰጣለን፤ ዋጋውም ለሠላሳ ቀን ይጸናል።',
      'የወረቀት ሜኑዎን ፎቶ እናነሳለን፤ ኢዚማዝም ምድቦቹን፣ ምግቦቹንና ዋጋውን በአማርኛና በእንግሊዝኛ አንብቦ ያወጣዋል።',
      'እንተክላለን፣ ከእርስዎ ጋር እንፈትሸዋለን፣ ለሚጠቀመው ለእያንዳንዱ ሰው አካውንት እንከፍታለን። አንድ ምሽት እንጂ አንድ ሳምንት አይደለም።',
    ],
    visitNote:
      'ከዚያ በኋላ በስልክ የተነገረ ብልሽት በሁለት ሰዓት ውስጥ ይመለሳል። በዚያ ጊዜ ውስጥ ማስተካከል ካልተቻለ ያለመቻሉን እናረጋግጣለን፤ በመመሪያ ቁጥር 1142/2026 አንቀጽ 22(1)(ለ)(1) መሠረትም ሥርዓቱ እስኪመለስ በወረቀት እንዲያስከፍሉ የሚፈቅደው ያ ማረጋገጫ ነው።',
    localLabel: 'በከተማው ውስጥ መሆን የሚለውጠው',
    local: [
      'በአዲስ አበባ ውስጥ የመጥሪያ ክፍያ የለም። ዳሰሳውና ተከላው በመሣሪያው ዋጋ ውስጥ ናቸው።',
      'ብልሽቱ ስልክ ሳይሆን ሰው የሚፈልግ ሲሆን ሰው ይመጣል።',
      'ሜኑው፣ ሬጅስተሩ፣ ደረሰኞቹና ሪፖርቶቹ በአማርኛና በእንግሊዝኛ ናቸው፤ ደረሰኞቹም በኢትዮጵያ ዘመን አቆጣጠር ተቀምጠዋል።',
      'ክፍያው በጥሬ ገንዘብና በቻፓ ነው፤ ቻፓም ካርድንና ደንበኞችዎ አሁን የሚጠቀሙበትን የሞባይል ገንዘብ ያስተናግዳል።',
      'ገና የመጀመሪያ ቀን የለም። አንቀጽ 29 መጀመሪያውን ባለስልጣኑ ለሚያወጣው መርሐ ግብር ይተዋል፤ ለዚህ ዘርፍ ደግሞ ገና አልወጣም። ስለዚህ ዛሬ በአዲስ አበባ ያለ ካፌ ለምንም አልዘገየም — ይህም በችኮላ ሳይሆን አንድ ጊዜ ለመወሰን የሚሰጥ ዕድል ነው።',
    ],
    outsideLabel: 'ከአዲስ አበባ ውጭ',
    outside:
      'ከከተማ ውጭም እንተክላለን። ልዩነቱ ጉዞው ነው፦ ከመሣሪያውና ከተከላው ክፍያ በላይ ሆኖ በዚያኑ ቀን ይነገራል፤ ስንት እንደሚሆንም በከተማውና ክፍሉ በሚወስደው ጊዜ ይወሰናል። የት እንዳሉ ይንገሩን፤ ምንም ከመወሰንዎ በፊት ስንት እንደሚጨምር እንነግርዎታለን።',
    faqLabel: 'የዚህች ከተማ ባለቤቶች የሚጠይቁት',
    faq: [
      {
        q: 'በአዲስ አበባ የሚተክሉት ራሳችሁ ናችሁ ወይስ በወኪል?',
        a: 'ራሳችን ነን። ክፍሉን የሚዳስሱት ሰዎች ማሽኑን የሚተክሉት፣ ሲበላሽም ስልኩን የሚያነሱት ሰዎች ናቸው።',
      },
      {
        q: 'ተከላው ምን ያህል ጊዜ ይወስዳል?',
        a: 'ለአንድ ምግብ ቤት አንድ ምሽት። ይህም ሜኑውን ከወረቀቱ ፎቶ መገንባትንና ለሚጠቀመው ለእያንዳንዱ ሰው አካውንት መክፈትን ይጨምራል፤ ስለዚህ ሠራተኞች ሳምንት ሙሉ ሳይሰለጥኑ በሚቀጥለው ተረኝነት ይሠራሉ።',
      },
      {
        q: 'በአዲስ አበባ ውስጥ ለመምጣት ክፍያ አለ?',
        a: 'የለም። ዳሰሳውና ተከላው በመሣሪያው ዋጋ ውስጥ ናቸው። ከአዲስ አበባ ውጭ ጉዞው ተጨማሪ ዋጋ ይሰጥበታል።',
      },
    ],
    registerLink: 'ምን እንደሚመጣና እያንዳንዱ ሰው ምን እንደሚያይ',
    priceLink: 'ስንት እንደሚያስከፍል',
  },
  guides: {
    eyebrow: 'መመሪያ',
    navLabel: 'ማብራሪያዎች',
    updated: 'የተሻሻለው',
    indexTitle: 'ምግብ ቤት የሚሸጥባቸው ሕጎች ማብራሪያ',
    indexLede:
      'በኢትዮጵያ ካፌና ምግብ ቤት ላይ ተፈጻሚ የሆኑ መመሪያዎችና ግዴታዎች፣ ከሰነዶቹ ራሳቸው ተነስተው በቀላል ቋንቋ።',
    // "The other guides" — the label over the links to the rest of the set.
    related: 'ሌሎቹ ማብራሪያዎች',
    ctaLabel: 'ይህ ከየት መጣ',
    ctaBody:
      'ኢዚማዝ ለእነዚህ ሕጎች ተብሎ የተሠራ የሽያጭ መመዝገቢያ ነው፤ በአማርኛና በእንግሊዝኛ።',
    ctaLink: 'ምን እንደሚሠራ ይዩ',
  },
  /**
   * የመጀመሪያዎቹ ጥያቄዎች። Written as Amharic, not translated clause by clause — these are the six things
   * an owner in Addis asks on the phone before anything else, in the order they ask them.
   *
   * <p>Until now the Amharic home page carried no FAQ markup at all: the questions were English
   * prose in index.html and the build removed them rather than answer an Amharic query in English.
   * This is the answer to that, and it is the list the page and the graph both read from.
   */
  faq: {
    eyebrow: 'ጥያቄዎች',
    title: 'ምግብ ቤቶች መጀመሪያ የሚጠይቁት።',
    items: [
      {
        q: 'ኢዚማዝ ምን ይሠራል?',
        a: 'ኢዚማዝ ለኢትዮጵያ ካፌና ምግብ ቤት የተሠራ ሙሉ ካሽ ሬጅስተር ነው። ደንበኛው በጠረጴዛው ላይ ካለው የQR ሜኑ ያዛል፤ ወይም አስተናጋጁ ኦርደሩን ይይዛል። ኦርደሩ በኩሽናና በባር ይታተማል፤ ክፍያው በጥሬ ገንዘብ ወይም በቻፓ በኩል በሞባይል ይፈጸማል፤ ደረሰኝ ይታተማል፤ እያንዳንዱ ሠራተኛ ስንት እንደተቀበለም ሪፖርት ይወጣል።',
      },
      {
        q: 'የኢዚማዝ ደረሰኞች መመሪያ ቁጥር 1142/2026ን ያሟላሉ?',
        a: 'ኢዚማዝ ከመመሪያው በኋላ የተስተካከለ ሳይሆን ለመመሪያው ተብሎ የተሠራ ነው። እያንዳንዱ ደረሰኝ የግብር ከፋዩን መለያዎች — ቲን፣ የተእታ ምዝገባ፣ FS እና MRC — በታተመው ወረቀትም በደንበኛው ስልክም ይዞ፣ በኢትዮጵያ ዘመን አቆጣጠር ተቀምጦ ይወጣል። እያንዳንዱ ደረሰኝ፣ ስረዛና ተመላሽ ተቆጣጣሪ በሚያወጣው መዝገብ ውስጥ ይቀመጣል። ሽያጩ የሚመዘገበው በምግብ ቤቱ ውስጥ ባለው መመዝገቢያ ላይ እንጂ በክላውድ ላይ አይደለም።',
      },
      {
        q: 'መብራት ወይም ኔትወርክ ሲቋረጥ ኢዚማዝ ይሠራል?',
        a: 'ይሠራል። መመዝገቢያው በምግብ ቤቱ ውስጥ ስለሆነ ኔትወርክ ባይኖርም ሽያጭ ይመዘገባል፤ ደረሰኝም ይታተማል። ከመሣሪያው ጋር የሚመጣው ዩፒኤስም ማሽኑንና ማተሚያውን መብራት እስኪመለስ ይይዛል። መቋረጡ የሚለውጠው ንግዱን ሳይሆን ወረቀቱን ነው፦ አንቀጽ 22 ምዝገባው እንደተመለሰ በ72 ሰዓት ውስጥ በመሃል የተቆረጡትን ደረሰኞች እንዲያቀርቡ ይጠይቃል፤ ኢዚማዝም ዝርዝሩን ስለሚይዘው ከማስታወስ የሚቀርብ ነገር የለም።',
      },
      {
        q: 'ኢዚማዝ የትኞቹን ክፍያዎች ይቀበላል?',
        a: 'ጥሬ ገንዘብ — መልሱ ተሰልቶ፣ ደረሰኙ ሲታተም የገንዘብ ሳጥኑ ተከፍቶ — እና ቻፓ፤ ቻፓም ካርድንም የሞባይል ገንዘብንም ያስተናግዳል።',
      },
      {
        q: 'ኢዚማዝ በአማርኛ አለ?',
        a: 'አዎ። የደንበኛው የQR ሜኑ፣ መመዝገቢያው፣ ደረሰኞቹና ሪፖርቶቹ ሁሉም በአማርኛና በእንግሊዝኛ አሉ፤ ደረሰኞቹም በኢትዮጵያ ዘመን አቆጣጠር ተቀምጠዋል።',
      },
      {
        q: 'በኢትዮጵያ የምግብ ቤት ካሽ ሬጅስተር (POS) ስንት ያስከፍላል?',
        a: 'የሚገዛ እንጂ የሚከራይ አይደለም። መሠረታዊ፦ 199,200 ብር፣ ፈቃድና ሚኒ ፒሲ። ሙሉ ተከላ፦ ፈቃድ 138,000 ብር እና በዕለቱ ዋጋ የሚሰጥበት መሣሪያ። ሁለቱም ፈቃዶች በ2 × 69,000 ብር ሊከፈሉ ይችላሉ። ድጋፍ በወር 17,250 ብር ሲሆን በምርጫ ነው። ተ.እ.ታ.ን ያካትታል።',
      },
    ],
  },
  cta: {
    eyebrow: 'ቀጥሎ ምን ይሆናል',
    // The switching cost, answered where it is felt. See the note on the English string: what
    // stops a restaurant changing register is the evening somebody imagines spending typing the menu
    // in twice, not the installation visit.
    title: 'ሜኑዎ ከፎቶ።',
    body: 'የወረቀት ሜኑዎን ፎቶ ያንሱ፤ ኢዚማዝ ምድቦቹን፣ ምግቦቹንና ዋጋውን በአማርኛና በእንግሊዝኛ አንብቦ ያወጣዋል። ቀጥሎ ሰው መጥቶ ቦታውን ለክቶ ማሽኑን ተክሎ ከእርስዎ ጋር ይፈትሸዋል። አንድ ምሽት እንጂ አንድ ሳምንት አይደለም።',
  },
  notFound: {
    code: '404',
    title: 'ይህ ገጽ የለም።',
    body: 'አድራሻው ተቀይሮ ሊሆን ይችላል፤ ወይም ከመጀመሪያውም ላይኖር ይችላል። ይህ ድረ-ገጽ የሚያቀርበው ሁሉ ከታች አለ።',
    home: 'መነሻ',
  },
  footer: {
    rights: '© 2026 ኢዚማዝ። ለኢትዮጵያ ካፌዎችና ምግብ ቤቶች የተሠራ የሽያጭ መመዝገቢያ።',
  },
};

export default am;
