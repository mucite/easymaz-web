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
      'ለኢትዮጵያ ካፌዎችና ምግብ ቤቶች ካሽ ሬጅስተር እና የሽያጭ መመዝገቢያ። እያንዳንዱን ብር ማን እንደተቀበለ ይሰይማል፤ ቲን፣ የተእታ ቁጥር፣ FS እና MRC የያዘ ደረሰኝ ያትማል፤ መብራትና መስመር ሲቋረጡም ይሠራል። በኪራይ ሳይሆን ገዝተው ይወስዱታል። የመመሪያ ቁጥር 1142/2026 ምዝገባ ተዘጋጅቷል፤ ሚኒስቴሩ ሲከፍተው ይጀምራል።',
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
    // scan in one pass. ይቆጠራል for the money and ይመዘገባል for the receipt keep the
    // pair parallel, and both are the plain words a restaurant owner would use
    // rather than the accountant's.
    //
    // Still wants a native speaker's eye, along with the rest of this file.
    title: 'እያንዳንዱ ብር ይቆጠራል። እያንዳንዱ ደረሰኝ ይመዘገባል።',
    // Four short sentences, matching the English beat for beat — see the note there. Declarative,
    // not imperative: "know", "print", "buy once" is ordinary English marketing and is not
    // idiomatic Amharic, which is the same reason the headline above is not an imperative.
    body: 'ገንዘቡን ማን እንደተቀበለ ያሳያል። በእያንዳንዱ ደረሰኝ ላይ ቲን፣ የተእታ ቁጥር፣ FS እና MRC ያትማል። መብራትና መስመር ሲቋረጡም ይሸጣል። የእርስዎ ንብረት ነው — ወርሃዊ ኪራይ የለም።',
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
    title: 'ይገዙታል። የእርስዎ ይሆናል።',
    // Written for a first-time buyer — see the note in en.ts.
    body: 'አንድ ጊዜ ይከፍላሉ፤ ኢዚማዝ የእርስዎ ይሆናል። ለመደርደሪያዎ የሚስማማውን ጥቅል ይምረጡ።',
    vatNote: 'ሁሉም ዋጋዎች 15% ተ.እ.ታ.ን ያካትታሉ። በተ.እ.ታ. የተመዘገቡ ከሆኑ ተመላሽ ያደርጋሉ።',
    currency: 'ብር',
    choose: 'ይደውሉልኝ',
    support: {
      label: 'ከተከፈተ በኋላ ድጋፍ',
      tag: 'በምርጫ',
      items: [
        { price: '17,250 ብር', unit: 'በወር', who: 'አንድ ምግብ ቤት' },
        { price: '15,525 ብር', unit: 'በወር፣ ለእያንዳንዱ', who: 'ሁለትና ከዚያ በላይ ምግብ ቤቶች' },
      ],
      note: 'በየቀኑ ከጠዋቱ 2፡00 እስከ ማታ 4፡00 የስልክ እርዳታ። በፈለጉ ጊዜ ያቁሙ፤ ኢዚማዝ መሥራቱን ይቀጥላል።',
    },
  },
  support: {
    label: 'ድጋፍ',
    // Fallback only — see the note in en.ts.
    fallbackPhone: '0712-689272',
    fallbackHours: 'ሰኞ–ቅዳሜ፣ 8:30–18:30',
    /** The longer band, its own field now — see SupportContact on the API. */
    fallbackHoursCritical: 'ኢዚማዝ መሥራት ካቆመ፡ በየቀኑ፣ 8:00–22:00',
    answerWithin: 'በስልክ የተነገረ ብልሽት በሁለት ሰዓት ውስጥ ይመለሳል።',
  },
  contact: {
    eyebrow: 'ቀጣዩ እርምጃ',
    // The menu-photograph line moved up into the closing section. What belongs here is the
    // question somebody asks with a phone in their hand: do you come to where I am.
    title: 'ምግብ ቤትዎ የት እንዳለ ይንገሩን።',
    body: 'በአካል መጥተን እንመለከታለን፣ እንተክላለን፣ እንደግፋለን፤ ስለዚህ የመጀመሪያው ጥያቄ የት እንዳሉ ነው። ይህንና ምን እንደሚሸጡ ይንገሩን፤ ዋጋውን እንነግርዎታለን።',
    primary: 'ኢዚማዝን ያስገጥሙ',
    emailLabel: 'ወይም ሰው ያናግሩ',
    email: 'info@easymaz.app',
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
      'የካሽ ሬጅስተር ዋጋ በኢትዮጵያ፦ መሠረታዊ ከ224,200 ብር ጀምሮ፤ የሚገዛ እንጂ የሚከራይ አይደለም። የሙሉ ተከላ መሣሪያ በዕለቱ ዋጋ ይሰጥበታል። ተ.እ.ታ.ን ያካትታል።',
    lede: 'አንድ ጊዜ ይከፍላሉ፤ ኢዚማዝ የእርስዎ ይሆናል። መሠረታዊ ወይም ሙሉ ተከላ ይምረጡ። ሁሉም ዋጋዎች ተ.እ.ታ.ን ያካትታሉ።',
    // The counter, drawn — see the note in en.ts.
    setup: {
      label: 'በመደርደሪያዎ ላይ የሚቀመጠው',
      switchLabel: 'ጥቅል',
      we: 'እኛ የምናቀርበው',
      you: 'እርስዎ የሚያቀርቡት',
      items: {
        terminal: 'የPOS ተርሚናል፣ 15 ኢንች',
        minipc: 'ሚኒ ፒሲ፣ ኢዚማዝ የሚሠራበት',
        drawer: 'የገንዘብ ሳጥን',
        printer: 'የደረሰኝ ማተሚያ፣ 80 ሚሜ',
        ups: 'ዩፒኤስ፣ የመጠባበቂያ ኃይል',
      },
    },
    packagesLabel: 'ሁለት ጥቅሎች',
    packagesRecommended: 'የሚመከር',
    packagesWeLabel: 'እኛ የምናቀርበው',
    packagesYouLabel: 'እርስዎ የሚያቀርቡት',
    packagesPayLabel: 'ክፍያ',
    packages: [
      {
        name: 'መሠረታዊ',
        forWho: 'የደረሰኝ ማተሚያ፣ የገንዘብ ሳጥንና ዩፒኤስ አለዎት? መሠረታዊን ይውሰዱ።',
        price: '224,200 ብር',
        priceNote: 'ፈቃድና ሚኒ ፒሲ፣ አንድ ጊዜ',
        summary: 'ሚኒ ፒሲውን እኛ እናመጣለን። ተርሚናሉን፣ ማተሚያውን፣ ሳጥኑንና ዩፒኤሱን እርስዎ ያመጣሉ።',
        we: ['የኢዚማዝ ፈቃድ፣ ለዘለቄታው የእርስዎ', 'ኢዚማዝ የተጫነበት ሚኒ ፒሲ', 'ተከላ፣ በዕለቱ ዋጋ ይሰጥበታል'],
        you: ['የPOS ተርሚናል፣ 15 ኢንች', 'የደረሰኝ ማተሚያ፦ 80 ሚሜ፣ ESC/POS፣ USB ወይም Ethernet', 'ከማተሚያው ጋር የሚገናኝ የገንዘብ ሳጥን (RJ11)', 'ዩፒኤስ'],
        pay: ['ፈቃድ፦ 124,200 ብር፣ ሲፈረም ሙሉ በሙሉ', 'ሚኒ ፒሲ፦ 100,000 ብር፣ ከመታዘዙ በፊት'],
      },
      {
        name: 'ሙሉ ተከላ',
        forWho: 'ከምንም ይጀምራሉ? ሁሉንም አምጥተን እንተክላለን።',
        price: '124,200 ብር',
        priceNote: 'ያው ፈቃድ። መሣሪያውና ተከላው በዕለቱ ዋጋ ይሰጥባቸዋል',
        summary: 'ሁሉንም መሣሪያ አምጥተን እንተክላለን።',
        we: ['የኢዚማዝ ፈቃድ፣ ለዘለቄታው የእርስዎ', 'ሚኒ ፒሲ፣ 15 ኢንች የPOS ተርሚናል፣ የደረሰኝ ማተሚያ፣ የገንዘብ ሳጥን፣ ዩፒኤስ', 'የክፍል ልኬት፣ ተከላና ፈተና'],
        you: ['ከመደርደሪያው በቀር ምንም'],
        pay: ['ፈቃድ፦ 124,200 ብር፣ ሲፈረም ሙሉ በሙሉ', 'መሣሪያና ተከላ፦ በዕለቱ ዋጋ፣ ከመታዘዙ በፊት'],
      },
    ],
    packagesSpec: 'ሚኒ ፒሲ፦ Intel N100 ወይም N150፣ 16 ጂቢ፣ 512 ጂቢ NVMe፣ 2.5GbE። ዋጋው እስከ ጃንዋሪ 31 ቀን 2027 ይጸናል። በመሠረታዊ ማተሚያዎንና የገንዘብ ሳጥንዎን ዋጋ ከመስጠታችን በፊት እናረጋግጣለን።',
    tableLabel: 'ሁሉም ዋጋዎች',
    tableHead: { item: 'ምን', price: 'ዋጋ', note: 'ሁኔታዎች' },
    rows: [
      { item: 'ፈቃድ፣ መሠረታዊ ወይም ሙሉ ተከላ', price: '124,200 ብር', note: 'አንድ ጊዜ፣ ሲፈረም ሙሉ በሙሉ። በሁለቱም ያው ፈቃድ ነው።' },
      { item: 'ሚኒ ፒሲ፣ መሠረታዊ', price: '100,000 ብር', note: 'አንድ ጊዜ። እስከ ጃንዋሪ 31 ቀን 2027 ይጸናል።' },
      { item: 'ተከላ፣ መሠረታዊ', price: 'በዕለቱ', note: 'በዕለቱ ዋጋ ይሰጥበታል። በፈቃዱ ውስጥ አይካተትም።' },
      { item: 'መሣሪያና ተከላ፣ ሙሉ ተከላ', price: 'በዕለቱ', note: 'በዕለቱ ዋጋ ይሰጥበታል፤ ተተክሎና ተፈትኖ። በፈቃዱ ውስጥ አይካተትም።' },
      { item: 'ድጋፍ፣ አንድ ምግብ ቤት', price: '17,250 ብር', note: 'በወር። በምርጫ። ለ3፣ ለ6 ወይም ለ12 ወር ቀድሞ ይከፈላል።' },
      { item: 'ድጋፍ፣ ሁለትና ከዚያ በላይ', price: '15,525 ብር', note: 'በወር፣ ለእያንዳንዱ ምግብ ቤት። በምርጫ።' },
      { item: 'ማሻሻያዎች', price: 'በነጻ', note: 'የገቢዎች ባለሥልጣን ለውጦች፣ የደኅንነትና የስህተት ማስተካከያዎች፣ ኢዚማዝ እስካለዎት ድረስ። የእድሳት ክፍያ የለም።' },
    ],
    faqLabel: 'ጥያቄዎች',
    faq: [
      {
        q: 'ፈቃዱ ምንድን ነው?',
        a: 'ኢዚማዝን የመጠቀም መብትዎ ነው። አንድ ጊዜ ይከፍላሉ፤ ለዘለቄታው የእርስዎ ይሆናል።',
      },
      {
        q: 'ፈቃዱን ለማደስ ወይም ማሻሻያ ለማግኘት እንደገና እከፍላለሁ?',
        a: 'አይ። የእድሳት ክፍያ የለም። የገቢዎች ባለሥልጣን ለውጦች፣ የደኅንነትና የስህተት ማስተካከያዎች ኢዚማዝ እስካለዎት ድረስ በነጻ ናቸው፤ ድጋፍ ቢገዙም ባይገዙም። አዳዲስ ባህሪያት ወደፊት በአንድ ጊዜ ክፍያ ሊቀርቡ ይችላሉ፤ ባይገዙም ያለዎት ሁሉ እንዳለ ይቀራል።',
      },
      {
        q: 'ድጋፍ መክፈል ካቆምኩ ምን ይሆናል?',
        a: 'ኢዚማዝ መሥራቱን ይቀጥላል። ድጋፍ የስልክና በቦታው የሚሰጥ እርዳታ ነው እንጂ ሶፍትዌሩ አይደለም።',
      },
      {
        q: 'በክፍያ ማከፋፈል እችላለሁ?',
        a: 'አይ። ፈቃዱ በመሠረታዊም በሙሉ ተከላም አንድ ጊዜ ሲፈረም ሙሉ በሙሉ ይከፈላል። መሣሪያው ሁልጊዜ ከመታዘዙ በፊት ይከፈላል። ድጋፍ አስቀድሞ ለአንድ ጊዜ ገደብ ይከፈላል፤ አማራጭ ነው።',
      },
      {
        q: 'ማተሚያዬ የማይደገፍ ቢሆንስ?',
        a: 'ዋጋ ከመስጠታችን በፊት እናረጋግጠዋለን። ኢዚማዝ በUSB ወይም በEthernet ለሚገናኙ 80 ሚሜ ESC/POS ማተሚያዎች ያትማል፤ የገንዘብ ሳጥኑም በማተሚያው በኩል ይከፈታል። የእርስዎ የማይሠራ ከሆነ የሚደገፍ ማተሚያ ዋጋ እንሰጥዎታለን።',
      },
      {
        q: 'የPOS ተርሚናሉ ተካትቷል?',
        a: 'በሙሉ ተከላ አዎ፦ 15 ኢንች የንክኪ ስክሪን። በመሠረታዊ የራስዎን ያመጣሉ፤ ከመትከላችን በፊት እናረጋግጠዋለን።',
      },
    ],
    fromHome: 'ሙሉ ዋጋውን ይዩ',
    sheet: {
      link: 'ይህን የዋጋ ዝርዝር ያውርዱ (PDF)',
      title: 'የኢዚማዝ ካሽ ሬጅስተር ዋጋ ዝርዝር፣ ኢትዮጵያ',
      issued: 'የወጣበት ቀን',
      contact: 'ይደውሉ ወይም ይጻፉ',
    },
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
      'ደንበኞች በጠረጴዛው ላይ ያለውን ኮድ ይቃኛሉ፣ በአማርኛ ወይም በእንግሊዝኛ ያዝዛሉ፤ ትእዛዙም በቀጥታ ወደ ኩሽናውና ወደ መመዝገቢያው ይሄዳል። ተካትቷል፤ የተለየ ክፍያ የለውም።',
    shotsLabel: 'ደንበኛው የሚይዘው',
    shotsNote: 'ኢዚማዝ በሥራ ላይ። በእነዚህ ስክሪኖች ላይ ያለው ካፌ የማሳያ ምግብ ቤታችን ነው።',
    menuAlt: 'የQR ሜኑ በስልክ ላይ፦ ምድቦችና ምግቦች ከዋጋቸው ጋር፣ ደንበኛው በመረጠው ቋንቋ።',
    orderAlt: 'ትእዛዝ በስልክ ላይ፦ ሁለት ሽሮና አንድ ቡና ለጠረጴዛ 7፣ ከመላኩ በፊት ካለው ጠቅላላ ጋር።',
    receiptAlt: 'የጠረጴዛ 7 ደረሰኝ፦ ከላይ ቲን፣ የተ.እ.ታ. ቁጥር፣ FS እና MRC፤ ተ.እ.ታ. ከድምሩ በላይ፤ ጠቅላላ 621.00።',
    kitchenAlt: 'የኩሽና ሰሌዳ፦ የጠረጴዛ 7 ትእዛዝ በቲኬት ላይ፣ ገና መሠራት ያለበት ከጎኑ።',
    dinerLabel: 'ደንበኛው የሚያደርገው',
    diner: [
      'በጠረጴዛው ላይ ያለውን ኮድ ይቃኛል።',
      'ሜኑውን በአማርኛ ወይም በእንግሊዝኛ ያነባል።',
      'ትእዛዙን ይልካል፤ ወይም ለአስተናጋጅ ይሰጣል።',
    ],
    kitchenLabel: 'ትእዛዙ የሚሄድበት',
    kitchen: [
      'በኩሽናውና በመጠጥ ቤቱ ይታተማል።',
      'ሰሌዳው ገና መሠራት ያለበትን ያሳያል።',
      'ካሸሩ ጥሬ ገንዘብ ወይም የሞባይል ክፍያ ይቀበላል፤ ቲን፣ የተእታ ቁጥር፣ FS እና MRC የያዘ ደረሰኝም ያትማል።',
    ],
    photoLabel: 'ሜኑዎ ከፎቶ',
    photoBody:
      'የወረቀት ሜኑውን ፎቶ ያንሱ፤ ኢዚማዝ ምድቦቹን፣ ምግቦቹንና ዋጋዎቹን በአማርኛና በእንግሊዝኛ ያስገባል። መተየብ የለም።',
    notLabel: 'ሜኑ መመዝገቢያ አይደለም',
    notBody:
      'ዲጂታል ሜኑ የሚሸጡትን ያሳያል። የሽያጭ መመዝገቢያ ግን ሽያጩን ይመዘግባል፣ ገንዘቡን ማን እንደተቀበለ ያሳያል፣ የግብር መረጃዎን የያዘ ደረሰኝም ያትማል። ሜኑ ብቻውን መመሪያ 1142/2026ን አያሟላም።',
    notLink: 'የQR ሜኑ ለምን የሽያጭ መመዝገቢያ እንዳልሆነ ያንብቡ',
    faqLabel: 'ደንበኞችና ባለቤቶች የሚጠይቁት',
    faq: [
      {
        q: 'ደንበኛው የሚጭነው ነገር አለ?',
        a: 'የለም። ሜኑው በጠረጴዛው ላይ ካለው ኮድ ተነስቶ በስልኩ ማሰሻ ውስጥ ይከፈታል።',
      },
      {
        q: 'ሜኑው በአማርኛ ነው?',
        a: 'በአማርኛና በእንግሊዝኛ። ደንበኛው ይመርጣል፤ እርስዎ አንድ ሜኑ ብቻ ይይዛሉ።',
      },
      {
        q: 'የQR ሜኑው የተለየ ወራዊ ክፍያ አለው?',
        a: 'የለም። አንድ ጊዜ ከሚገዙት ኢዚማዝ ጋር አብሮ ይመጣል።',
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
      'ለምግብ ቤቶች ካሽ ሬጅስተር ማሽን፦ ጥሬ ገንዘብና ሞባይል ክፍያን በካሸሩ ስም ይመዘግባል፤ ቲን፣ የተእታ ቁጥር፣ FS እና MRC የያዘ ደረሰኝ ያትማል። የመመሪያ 1142/2026 ምዝገባ ተዘጋጅቷል። ተተክሎና ተፈትኖ ይሰጣል።',
    lede:
      'በመደርደሪያዎ ላይ አምስት ነገሮች፣ ተተክለውና ከእርስዎ ጋር ተፈትነው። እያንዳንዱን ሽያጭ ገንዘቡን በተቀበለው ሰው ስም ይመዘግባል፤ በእያንዳንዱ ደረሰኝ ላይም ቲን፣ የተእታ ቁጥር፣ FS እና MRC ያትማል። በመመሪያ 1142/2026 መሠረት ከገቢዎች ሚኒስቴር ጋር የሚደረገው ምዝገባ ተዘጋጅቷል፤ ሚኒስቴሩ ዝርዝር መግለጫውን ሲያወጣ ይጀምራል።',
    arrivesNote:
      'ሚኒ ፒሲ፦ Intel N100 ወይም N150፣ 16 ጂቢ፣ 512 ጂቢ NVMe፣ 2.5GbE። ሜኑዎን ከወረቀቱ ፎቶ እናዘጋጃለን፤ በአንድ ምሽት እንተክላለን።',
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
      'በስልክ የተነገረ ብልሽት በሁለት ሰዓት ውስጥ ይመለሳል።',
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
        a: 'ይሠራል። ሽያጭ የሚመዘገበው በክላውድ ሳይሆን በምግብ ቤቱ ውስጥ ነው፤ ስለዚህ ትእዛዝ መቀበሉንና ደረሰኝ ማተሙን ይቀጥላል።',
      },
      {
        q: 'ሠራተኞች እስኪጠቀሙበት ምን ያህል ጊዜ ይወስዳል?',
        a: 'አንድ ምሽት። ስንተክል ሜኑውን ከፎቶ እናዘጋጃለን፤ የሁሉንም አካውንት እንከፍታለን።',
      },
    ],
    priceLink: 'ስንት እንደሚያስከፍል',
    guideLink: 'የካሽ ሬጅስተር ማሽን ዋጋዎች ሲወዳደሩ',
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
      'ወደ ምግብ ቤትዎ እንመጣለን፣ ክፍሉን እንለካለን፣ እንተክላለን፣ ከእርስዎ ጋር እንፈትሻለን፤ ሲበላሽም ተመልሰን እንመጣለን።',
    visitLabel: 'በቅደም ተከተል የሚሆነው',
    visit: [
      'የት እንዳሉና ምን እንደሚሸጡ ይንገሩን። ከሰኞ እስከ ቅዳሜ፣ ከ2፡30 እስከ 12፡30 እንደውልልዎታለን።',
      'መጥተን መደርደሪያውን፣ ኩሽናውንና መብራቱን እናያለን።',
      'የመሣሪያውን ዋጋ በዕለቱ እንሰጣለን። ዋጋ ማቅረቢያው ለ30 ቀን ይጸናል።',
      'ሜኑዎን ከወረቀቱ ፎቶ በአማርኛና በእንግሊዝኛ እናዘጋጃለን።',
      'እንተክላለን፣ ከእርስዎ ጋር እንፈትሻለን፣ ለእያንዳንዱ ሰው አካውንት እንከፍታለን። በአንድ ምሽት።',
    ],
    visitNote: 'በስልክ የተነገረ ብልሽት በሁለት ሰዓት ውስጥ ይመለሳል።',
    localLabel: 'በከተማው ውስጥ መሆን የሚለውጠው',
    local: [
      'በአዲስ አበባ ውስጥ የመጥሪያ ክፍያ የለም።',
      'ብልሽቱ ሰው የሚፈልግ ከሆነ ሰው ይመጣል።',
      'ሜኑ፣ ሬጅስተርና ሪፖርት በአማርኛና በእንግሊዝኛ።',
      'ክፍያ በጥሬ ገንዘብ፣ ለካርድና ለሞባይል ገንዘብ ደግሞ በቻፓ።',
    ],
    outsideLabel: 'ከአዲስ አበባ ውጭ',
    outside: 'ከከተማ ውጭም እንተክላለን። ጉዞው ተጨማሪ ዋጋ ይሰጥበታል፤ ከመወሰንዎ በፊት እንነግርዎታለን።',
    faqLabel: 'የዚህች ከተማ ባለቤቶች የሚጠይቁት',
    faq: [
      {
        q: 'በአዲስ አበባ የሚተክሉት ራሳችሁ ናችሁ ወይስ በወኪል?',
        a: 'ራሳችን ነን። የሚለኩት፣ የሚተክሉትና ስልኩን የሚያነሱት እነዚያው ሰዎች ናቸው።',
      },
      {
        q: 'ተከላው ምን ያህል ጊዜ ይወስዳል?',
        a: 'ለአንድ ምግብ ቤት አንድ ምሽት፣ ሜኑውና የሠራተኛ አካውንቶች ጨምሮ።',
      },
      {
        q: 'በአዲስ አበባ ውስጥ ለመምጣት ክፍያ አለ?',
        a: 'የለም። ከአዲስ አበባ ውጭ ጉዞው ተጨማሪ ዋጋ ይሰጥበታል።',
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
        a: 'ለኢትዮጵያ ካፌና ምግብ ቤት የሽያጭ መመዝገቢያ ነው። ትእዛዝ ይቀበላል፣ በኩሽና ያትማል፣ ክፍያ ይቀበላል፣ ደረሰኝ ያትማል፣ ማን ምን እንደተቀበለም ሪፖርት ያደርጋል።',
      },
      {
        q: 'የኢዚማዝ ደረሰኞች መመሪያ ቁጥር 1142/2026ን ያሟላሉ?',
        a: 'ገና አይደለም። በመመሪያው መሠረት ደረሰኝ በቅጽበት በገቢዎች ሚኒስቴር ይመዘገባል፤ ሚኒስቴሩ ግን ይህ እንዴት እንደሚሠራ ገና አላሳወቀም። እያንዳንዱ የኢዚማዝ ደረሰኝ ቲን፣ የተ.እ.ታ. ቁጥር፣ FS እና MRC ይይዛል፤ እያንዳንዱ ሽያጭም ይመዘገባል። ምዝገባው ተዘጋጅቷል፤ ዝርዝሩ ሲወጣ ይጀምራል።',
      },
      {
        q: 'መብራት ወይም ኔትወርክ ሲቋረጥ ኢዚማዝ ይሠራል?',
        a: 'ይሠራል። በምግብ ቤቱ ውስጥ ይሠራል፤ ዩፒኤሱም በመብራት መቋረጥ ጊዜ ያስቀጥለዋል።',
      },
      {
        q: 'ኢዚማዝ የትኞቹን ክፍያዎች ይቀበላል?',
        a: 'ጥሬ ገንዘብ፣ እና ለካርድና ለሞባይል ገንዘብ ቻፓ።',
      },
      {
        q: 'ኢዚማዝ በአማርኛ አለ?',
        a: 'አዎ። ሜኑው፣ መመዝገቢያውና ሪፖርቶቹ በአማርኛና በእንግሊዝኛ ናቸው። የደረሰኝ ማተሚያዎች የአማርኛ ፊደል ስለሌላቸው፣ በታተመው ደረሰኝ ላይ የአማርኛ የምግብ ስሞች በላቲን ፊደል ይጻፋሉ።',
      },
      {
        q: 'በኢትዮጵያ የምግብ ቤት ካሽ ሬጅስተር (POS) ስንት ያስከፍላል?',
        a: 'የኢዚማዝ መሠረታዊ ለፈቃድና ለሚኒ ፒሲ 224,200 ብር ነው። ሙሉ ተከላም ያው ፈቃድ 124,200 ብር ሲሆን መሣሪያውና ተከላው በዕለቱ ዋጋ ይሰጥባቸዋል። ተ.እ.ታ.ን ያካትታል።',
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
