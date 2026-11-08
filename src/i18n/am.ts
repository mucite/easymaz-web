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
    title: 'የምግብ ቤት ኦርደርና የኩሽና ሥርዓት በኢትዮጵያ | ኢዚማዝ',
    // Same order as the English: the money, the law, the outage, then the menu. See the note
    // there for why the QR menu no longer opens the sentence a search result shows.
    description:
      'ኢዚማዝ እያንዳንዱን ኦርደር በጠረጴዛው ላይ፣ በያዘው ሰው ስም ይመዘግባል፤ የኩሽና ቲኬት ያትማል፤ የጠረጴዛውን ሂሳብ ይይዛል። ቀኑ ሲዘጋ የእርስዎ ድምር ከካሽ ሬጅስተርዎ ጋር ጎን ለጎን ይታያል። የሚገዛ እንጂ የሚከራይ አይደለም።',
  },
  nav: {
    reports: 'ሪፖርት',
    how: 'እንዴት ይሠራል',
    compliance: 'ካሽ ሬጅስተርዎ',
    plans: 'ዋጋ',
    contact: 'ይደውሉልን',
    cta: 'ይደውሉልኝ ይበሉ',
    signIn: 'የባለቤት መግቢያ',
    menuLabel: 'ዝርዝሩን ክፈት',
    closeLabel: 'ዝርዝሩን ዝጋ',
    navLabel: 'ዋና',
    skip: 'ወደ ዋናው ክፍል ዝለል',
  },
  chrome: {
    language: 'ቋንቋ',
  },
  hero: {
    eyebrow: 'በኢትዮጵያ ለካፌና ለምግብ ቤት ኦርደር፣ ኩሽናና ጠረጴዛ',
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
    title: 'ገንዘቡ ከመንቀሳቀሱ በፊት እያንዳንዱ ኦርደር ይመዘገባል።',
    // Four short sentences, matching the English beat for beat — see the note there. Declarative,
    // not imperative: "know", "print", "buy once" is ordinary English marketing and is not
    // idiomatic Amharic, which is the same reason the headline above is not an imperative.
    points: ['እያንዳንዱን ኦርደር ማን እንደያዘው ይዩ።', 'ኩሽናው በቲኬት ይሠራል፤ በጩኸት አይደለም።', 'ቀኑ ሲዘጋ የእርስዎ ድምር ከካሽ ሬጅስተርዎ ጎን።', 'የእርስዎ ነው። ኪራይ የለም።'],
    // "Have Easymaz installed", not "start now" — see the note in en.ts. ያስገጥሙ
    // is the polite imperative of "to have something fitted", which is what a
    // commissioning visit is; nav.getStarted keeps አሁን ይጀምሩ for the header.
    primary: 'ይደውሉልኝ ይበሉ',
    secondary: 'ዋጋውን ይዩ',
    tour: 'እንዴት እንደሚሠራ',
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
        body: 'በብዛት የተሸጠው፣ የሚጨናነቁ ሰዓቶችና አማካይ የኦርደር ዋጋ።',
      },
      {
        title: 'እያንዳንዱ ኦርደር ክፍያው ተመዝግቧል',
        body: 'ተከፍሏል ወይስ አልተከፈለም፣ በጥሬ ገንዘብ ወይስ በሞባይል። በኦርደሩ ላይ ነው፤ በሰው ትውስታ አይደለም።',
      },
      {
        title: 'የሚደመር ነገር የለም',
        body: 'እስከ አንድ ዓመት የፈለጉትን ጊዜ ወደ ኤክሴል፤ ቲንዎ በሰነዱ ላይ።',
      },
    ],
  },
  how: {
    eyebrow: 'ኦርደር እንዴት ይንቀሳቀሳል',
    title: 'አራት ደረጃ፤ አንድ የተመዘገበ ኦርደር።',
    // Labels only — the panel under each step shows what its sentence used to
    // describe. See the note in en.ts.
    steps: [
      { label: 'ኦርደር', body: 'አስተናጋጁ ኦርደሩን በጠረጴዛው ላይ በራሱ ስም ይይዛል።' },
      { label: 'ኩሽና', body: 'በኩሽናና በባር ይታተማል። ያለ ቲኬት የሚሠራ ምግብ የለም።' },
      { label: 'ሂሳብ', body: 'የጠረጴዛው ሂሳብ እየተጨመረ ይሄዳል። መጨረሻ ላይ ያጣምሩት ወይም ይከፋፍሉት።' },
      { label: 'ቀን መዝጊያ', body: 'ሽያጩን እንደተለመደው በራስዎ ካሽ ሬጅስተር ይመዘግባሉ። ኢዚማዝ ሁለቱን ድምር ጎን ለጎን ያሳያል።' },
    ],

    // The four screens, captured from Easymaz rather than drawn — see the long
    // note in en.ts. Every screen exists in both languages; these are the
    // Amharic captures, so an Amharic reader sees the product in Amharic.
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
    lede: 'ኢዚማዝ ደረሰኝ አያትምም። የያዙትን ካሽ ሬጅስተር እንደያዙ ይቀጥላሉ፤ ኢዚማዝ የሚያወዳድሩበት ሁለተኛ መዝገብ ይሰጥዎታል።',

    // Empty on purpose — see the note in en.ts. Do not guess a date or a fine.
    deadline: '',
    deadlineLine: 'ሕጉን የሚያሟላ ደረሰኝ ከ{{deadline}} ጀምሮ ይጠየቃል።',
    penalty: '',
    penaltyLine: 'ሕጉን የማያሟላ ደረሰኝ {{penalty}} ቅጣት ያስከትላል።',

    facts: [
      {
        title: 'ደረሰኙን የሚያትመው የራስዎ ካሽ ሬጅስተር ነው',
        body: 'እንደተለመደው ሕጋዊውን ደረሰኝ ያትማል። ኢዚማዝ የጠረጴዛውን ሂሳብ ያትማል፤ “የታክስ ደረሰኝ አይደለም” ተብሎ ምልክት ተደርጎበት።',
      },
      {
        title: 'ለብቻው የሚያዝ ሁለተኛ መዝገብ',
        body: 'እያንዳንዱ ኦርደር ካሸሩ ከመመዝገቡ በፊት በጠረጴዛው ላይ ይመዘገባል። ቀኑ ሲዘጋ ሁለቱንም ድምር፣ ልዩነት ካለም ልዩነቱን ያያሉ።',
      },
      {
        // The only claim on the page a reader can check for themselves: the receipt two sections
        // above prints these three figures. See the note on the English string.
        title: 'ተ.እ.ታ. የሚሰላው ሲመዘገቡ ብቻ',
        body: 'የተ.እ.ታ. ቁጥር ካለዎት {$vatRate} ተ.እ.ታ. በእያንዳንዱ ሂሳብ ላይ ይታያል። ቁጥር ከሌለዎት ምንም አይከፈልም።',
      },
    ],

  },
  plans: {
    eyebrow: 'ዋጋ',
    title: 'ይገዙታል። የእርስዎ ይሆናል።',
    // Written for a first-time buyer — see the note in en.ts.
    body: 'ለእያንዳንዱ ቅርንጫፍ ፈቃድ፣ የሚሠራበት ሚኒ ፒሲ፣ ከፈለጉም ድጋፍ።',
    link: 'ሁሉንም ዋጋ ይዩ፤ የእርስዎንም ያስሉ',
    vatNote: 'ዋጋው ዋጋው ነው። ኢዚማዝ ለተ.እ.ታ. ስላልተመዘገበ በእነዚህ ዋጋዎች ላይ የሚጨመር ነገር የለም።',
    currency: 'ብር',
    perPremises: 'ለእያንዳንዱ ቅርንጫፍ',
  },
  support: {
    label: 'ድጋፍ',
    // Fallback only — see the note in en.ts.
    fallbackPhone: '0987-510240',
    fallbackHours: 'ከሰኞ እስከ ቅዳሜ፣ ከ2፡30 እስከ 12፡30',
    /** The longer band, its own field now — see SupportContact on the API. */
    fallbackHoursCritical: 'ኢዚማዝ መሥራት ካቆመ፦ በየቀኑ፣ ከ2፡00 እስከ 4፡00',
    answerWithin: 'በስልክ የተነገረ ብልሽት በሁለት ሰዓት ውስጥ ይመለሳል።',
  },
  /** The status page — see the note in en.ts for what this page is for. */
  status: {
    title: 'የአገልግሎት ሁኔታ',
    description: 'ኢዚማዝ እየሠራ መሆኑን፣ የታቀደ ጥገናን፣ እና የታወቀ ብልሽትን የሚያሳይ ገጽ።',
    heading: 'የአገልግሎት ሁኔታ',
    lede: 'ስለ አገልግሎታችን የምናውቀውን፣ እንዳወቅነው እናሳውቃለን።',
    checking: 'እየተመለከትን ነው…',
    checkedAt: 'የተመለከትነው',
    states: {
      OPERATIONAL: 'የታወቀ ችግር የለም',
      DEGRADED: 'እየሠራ ነው፣ ግን እንደሚገባው አይደለም',
      DOWN: 'እየሠራ አይደለም',
    },
    unreachable:
      'ይህ ገጽ የሁኔታ አገልግሎቱን ማግኘት አልቻለም። ይህም ራሱ የሚታወቅ ነገር ነው — ነገር ግን ከታች ያለው ስልክ በሁለቱም ሁኔታ ይመለሳል።',
    noticesTitle: 'የታወቁ ብልሽቶችና የታቀደ ሥራ',
    noticesNone: 'ክፍት የሆነ ነገር የለም። የሆነ ነገር ሲበላሽ፣ ከጀመረበት ሰዓት ጋር እዚህ እናስቀምጠዋለን።',
    kinds: { INCIDENT: 'የታወቀ ብልሽት', MAINTENANCE: 'የታቀደ ሥራ' },
    severities: { MINOR: 'እየሠራ ነው፣ ግን እንደሚገባው አይደለም', MAJOR: 'እየሠራ አይደለም' },
    started: 'የጀመረው',
    until: 'እስከ',
    ongoing: 'እስካሁን ክፍት',
    maintenanceTitle: 'የሌሊቱ ጊዜ',
    maintenanceBody:
      'ማሻሻያዎች የሚጫኑት በእርስዎ የአካባቢ ሰዓት ከ{from} እስከ {to} ብቻ ነው። እንደገና ማስነሳት ካዝናውን ለሠላሳ ያህል ሰከንድ ያቋርጣል፤ ለዚህም ነው በሥራ ሰዓት ሳይሆን በዚያን ጊዜ የሚደረገው።',
    uptimeTitle: 'እዚህ የሥራ ጊዜ መቶኛ የሌለው ለምንድን ነው',
    uptimeBody:
      'ኢዚማዝ የሚሠራው በእርስዎ ሕንፃ ውስጥ ባለ መሣሪያ፣ በእርስዎ መብራትና በእርስዎ ኔትወርክ ላይ ነው። እነዚህን የሚሸፍን መቶኛ ስለ ሌላ ሰው ቦታ የሚናገር ቁጥር ይሆናል፤ ስለዚህ አናወጣም። የምናወጣው የምንቆጣጠረውን ነው፦ የራሳችን አገልግሎት እየመለሰ መሆኑን፣ ያቀድነውን፣ እና የተበላሸ መሆኑን የምናውቀውን። ካዝናዎ ኢንተርኔት ባይኖርም ትእዛዝ መቀበሉንና ሽያጭ መመዝገቡን ይቀጥላል — ያ የካዝናው መቋረጥ አይደለም።',
    supportTitle: 'የሆነ ነገር ተበላሽቶ እዚህ ካልተጠቀሰ',
    supportBody: 'ይደውሉልን። በስልክ የተነገረ ብልሽት በሁለት ሰዓት ውስጥ ይመለሳል።',
  },
  contact: {
    eyebrow: 'ቀጣዩ እርምጃ',
    // The menu-photograph line moved up into the closing section. What belongs here is the
    // question somebody asks with a phone in their hand: do you come to where I am.
    title: 'ምግብ ቤትዎ የት እንዳለ ይንገሩን።',
    body: 'በአካል መጥተን እንመለከታለን፣ እንተክላለን፣ እንደግፋለን፤ ስለዚህ የመጀመሪያው ጥያቄ የት እንዳሉ ነው። ስልክ ቁጥር ይተዉ፤ ደውለን ለሱቅዎ ዋጋውን እንነግርዎታለን።',
    emailLabel: 'ወይም ይጻፉልን',
    email: 'info@easymaz.app',
    subject: 'ኢዚማዝ ለምግብ ቤቴ',
  },
  callback: {
    title: 'እንድንደውልልዎ ይጠይቁ',
    // Ethiopian clock, as everywhere in this file: 8:30 and 18:30 are 2፡30 and 12፡30. Narrowed with
    // the English — see the note there.
    body: 'ስምዎንና ስልክ ቁጥርዎን ይተዉ። የምንደውለው ከሰኞ እስከ ቅዳሜ፣ ከ2፡30 እስከ 12፡30 ነው።',
    name: 'ሙሉ ስም',
    phone: 'ስልክ ቁጥር',
    plan: 'ስለ',
    planAny: 'እስካሁን አልወሰንኩም',
    submit: 'ይደውሉልኝ ይበሉ',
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
      title: 'የኢዚማዝ ዋጋ በኢትዮጵያ',
    description:
        'የኢዚማዝ ዋጋ በኢትዮጵያ፦ መሠረታዊ ከ{$core} ጀምሮ፤ የሚገዛ እንጂ የሚከራይ አይደለም፤ ተ.እ.ታ. አይጨመርም። የሙሉ ተከላ መሣሪያ በዕለቱ ዋጋ ይሰጥበታል።',
    lede: 'አንድ ጊዜ ይከፍላሉ፤ ኢዚማዝ የእርስዎ ይሆናል። ኢዚማዝ ለተ.እ.ታ. ስላልተመዘገበ የሚያዩት ዋጋ የሚከፍሉት ዋጋ ነው።',
    supportNote: 'በየቀኑ ከጠዋቱ 2፡00 እስከ ማታ 4፡00 የስልክ እርዳታ። ለ3፣ ለ6 ወይም ለ12 ወር አስቀድሞ፣ በተመሳሳይ ወርሃዊ ዋጋ ይከፈላል።',
    // The counter, drawn — see the note in en.ts.
    setup: {
      label: 'በመደርደሪያዎ ላይ የሚቀመጠው',
      legend: 'መሠረታዊ ሚኒ ፒሲውን ያካትታል። ሙሉ ተከላ እዚህ የተሳሉትን ሁሉ ያካትታል።',
      both: 'በመሠረታዊም በሙሉ ተከላም',
      turnkeyOnly: 'በሙሉ ተከላ፣ ወይም የራስዎ',
      pick: 'እያንዳንዱ ጥቅል የሚያመጣውን ያሳዩ',
      we: 'እኛ እናመጣለን',
      you: 'እርስዎ ያመጣሉ',
      items: {
        terminal: 'የPOS ተርሚናል፣ 15 ኢንች',
        minipc: 'ሚኒ ፒሲ፣ ኢዚማዝ የሚሠራበት',
        drawer: 'የገንዘብ ሳጥን',
        printer: 'ቴርማል ማተሚያ፣ 80 ሚሜ',
        ups: 'ዩፒኤስ፣ የመጠባበቂያ ኃይል',
      },
    },
    packagesLabel: 'እያንዳንዱ ጥቅል የሚያካትተው',
    packagesWeLabel: 'እኛ የምናቀርበው',
    packagesYouLabel: 'እርስዎ የሚያቀርቡት',
    packagesPayLabel: 'ክፍያ',
    packages: [
      {
        name: 'መሠረታዊ',
        forWho: 'ቴርማል ማተሚያ፣ የገንዘብ ሳጥንና ዩፒኤስ አለዎት? መሠረታዊን ይውሰዱ።',
        priceNote: 'ፈቃድና ሚኒ ፒሲ፣ አንድ ጊዜ',
        we: ['የኢዚማዝ ፈቃድ፣ ለዘለቄታው የእርስዎ', 'ኢዚማዝ የተጫነበት ሚኒ ፒሲ', 'ተከላና ፈተና'],
        you: ['የPOS ተርሚናል፣ 15 ኢንች', 'ቴርማል ማተሚያ፣ 80 ሚሜ ESC/POS', 'ከማተሚያው ጋር የሚገናኝ የገንዘብ ሳጥን', 'ዩፒኤስ'],
      },
      {
        name: 'ሙሉ ተከላ',
        forWho: 'ከምንም ይጀምራሉ? ሁሉንም አምጥተን እንተክላለን።',
        priceNote: 'ፈቃድ አንድ ጊዜ። መሣሪያው በዕለቱ ዋጋ ይሰጥበታል',
        we: ['የኢዚማዝ ፈቃድ፣ ለዘለቄታው የእርስዎ', 'ሚኒ ፒሲና ከላይ ያሉት መሣሪያዎች በሙሉ', 'የክፍል ልኬት፣ ተከላና ፈተና'],
        you: ['ከመደርደሪያው በቀር ምንም'],
      },
    ],
    tableLabel: 'ዋጋዎች',
    tableHead: { item: 'ምን', price: 'ዋጋ', note: 'ሁኔታዎች' },
    buyLabel: 'አንድ ጊዜ የሚገዙት',
    buy: [
      { k: 'LICENCE', icon: 'licence', item: 'ፈቃድ', note: 'ለእያንዳንዱ ቅርንጫፍ፣ ለዘለቄታው የእርስዎ' },
      { k: 'MINI_PC', icon: 'minipc', item: 'ሚኒ ፒሲ', note: 'መሠረታዊ። ዋጋው እስከ {$miniPcValidUntil} ይጸናል' },
      { k: '', icon: 'install', item: 'ተከላ', note: 'መሠረታዊ' },
      { k: '', icon: 'equipment', item: 'መሣሪያና ተከላ', note: 'ሙሉ ተከላ' },
    ],
    quoted: 'በዕለቱ ዋጋ ይሰጥበታል',
    firstPayment: 'የመጀመሪያ ክፍያ በመሠረታዊ',
    firstPaymentNote: 'ፈቃድና ሚኒ ፒሲ፤ ተከላው በዕለቱ ዋጋ ይሰጥበታል',
    supportLabel: 'በምርጫ ድጋፍ፣ በወር',
    support: [
      { k: 'SUPPORT_PROFESSIONAL', plan: 'professional', icon: 'headset', item: 'ፕሮፌሽናል', note: 'ለአንድ ቅርንጫፍ' },
      { k: 'SUPPORT_ENTERPRISE', plan: 'enterprise', icon: 'chain', item: 'ኢንተርፕራይዝ', note: 'ለእያንዳንዱ ቅርንጫፍ፣ {$enterpriseMin} እና ከዚያ በላይ' },
    ],
    updates: 'ማሻሻያዎች፦ ኢዚማዝ እስካለዎት ድረስ በነጻ።',
    faqLabel: 'ጥያቄዎች',
    faq: [
      {
        q: 'ፈቃዱ ምንድን ነው?',
        a: 'ኢዚማዝን በአንድ ቅርንጫፍ የመጠቀም መብትዎ ነው። አንድ ጊዜ ይከፍላሉ፤ ለዘለቄታው የእርስዎ ይሆናል።',
      },
      {
        q: 'ፈቃዱን ለማደስ ወይም ማሻሻያ ለማግኘት እንደገና እከፍላለሁ?',
        a: 'አይ። የእድሳት ክፍያ የለም። የገቢዎች ባለሥልጣን ለውጦች፣ የደኅንነትና የስህተት ማስተካከያዎች ኢዚማዝ እስካለዎት ድረስ በነጻ ናቸው፤ ድጋፍ ቢገዙም ባይገዙም። አዳዲስ ባህሪያት ወደፊት በአንድ ጊዜ ክፍያ ሊቀርቡ ይችላሉ፤ አለመግዛት ይችላሉ።',
      },
      {
        q: 'ድጋፍ መክፈል ካቆምኩ ምን ይሆናል?',
        a: 'ኢዚማዝ መሥራቱን ይቀጥላል። ድጋፍ የስልክና በቦታው የሚሰጥ እርዳታ ነው እንጂ ሶፍትዌሩ አይደለም።',
      },
      {
        q: 'በክፍያ ማከፋፈል እችላለሁ?',
        a: 'አይ። ፈቃዱ በመሠረታዊም በሙሉ ተከላም አንድ ጊዜ ሲፈረም ሙሉ በሙሉ ይከፈላል። መሣሪያው ሁልጊዜ ከመታዘዙ በፊት ይከፈላል።',
      },
      {
        q: 'ማተሚያዬ የማይደገፍ ቢሆንስ?',
        a: 'ዋጋ ከመስጠታችን በፊት እናረጋግጠዋለን። ኢዚማዝ በUSB ወይም በEthernet ለሚገናኙ 80 ሚሜ ESC/POS ማተሚያዎች ያትማል፤ የገንዘብ ሳጥኑም በማተሚያው በኩል ይከፈታል። የእርስዎ የማይሠራ ከሆነ የሚደገፍ ማተሚያ ዋጋ እንሰጥዎታለን።',
      },
    ],
    calculator: {
      title: 'ዋጋዎን ያስሉ',
      lede: 'የቅርንጫፎቹን ብዛትና የድጋፍ ጊዜውን ይምረጡ። ጥቅሉ በቅርንጫፎቹ ብዛት ይወሰናል።',
      premises: 'ቅርንጫፎች',
      premisesHint: 'እያንዳንዱ ቅርንጫፍ የራሱ ፈቃድ አለው።',
      fewer: 'አንድ ቅርንጫፍ ቀንስ',
      more: 'አንድ ቅርንጫፍ ጨምር',
      plan: 'የድጋፍ ጥቅል',
      professional: 'ፕሮፌሽናል',
      enterprise: 'ኢንተርፕራይዝ',
      enterpriseNeeds: 'ከ{$enterpriseMin} ቅርንጫፍ ጀምሮ',
      professionalOnly: 'ለአንድ ቅርንጫፍ',
      term: 'የድጋፍ ጊዜ',
      months: 'ወር',
      miniPc: 'ሚኒ ፒሲ ከእኛ',
      yes: 'አዎ፣ ለእያንዳንዱ ቅርንጫፍ አንድ',
      no: 'አይ',
      miniPcHint: 'ያለ እሱ መሣሪያው በዕለቱ ዋጋ ይሰጥበታል።',
      dayOne: 'በመጀመሪያው ቀን የሚከፈል',
      dayOneNote: 'ፈቃዶች፣ ሚኒ ፒሲዎችና የመጀመሪያው የድጋፍ ጊዜ',
      monthly: 'ድጋፉ በወር',
      monthlyNote: 'በወር፤ እንደ አንድ ጊዜ ክፍያ አስቀድሞ ይከፈላል',
      firstYear: 'የመጀመሪያው ዓመት ጠቅላላ',
      firstYearNote: 'ፈቃዶች፣ ሚኒ ፒሲዎችና የ12 ወር ድጋፍ',
      install: 'ተከላው ክፍሉን ካየን በኋላ በዕለቱ ዋጋ ይሰጥበታል።',
      cta: 'ይህን ዋጋ ይጠይቁ',
    },
    sheet: {
      link: 'የሚታተም የዋጋ ዝርዝር',
      title: 'የኢዚማዝ ዋጋ ዝርዝር፣ ኢትዮጵያ',
      description: 'የኢዚማዝ የዋጋ ዝርዝር ለኢትዮጵያ፤ እያንዳንዱ መስመር ተዘርዝሮ፣ ተ.እ.ታ. ሳይጨመር። ያትሙት ወይም እንደ PDF ያስቀምጡት።',
      issued: 'ዋጋዎቹ የተሻሻሉበት',
      contact: 'ይደውሉ ወይም ይጻፉ',
      print: 'ያትሙ ወይም እንደ PDF ያስቀምጡ',
      back: 'ወደ ዋጋ ገጹ ይመለሱ',
      net: 'የተጣራ',
      vat: 'ተ.እ.ታ.',
      total: 'ዋጋ',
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
      'በእያንዳንዱ ጠረጴዛ ላይ ኮድ፣ ሜኑው በአማርኛና በእንግሊዝኛ፣ ትእዛዙም በቀጥታ ወደ ኩሽናው ይሄዳል። የኢዚማዝ አካል ነው እንጂ የተለየ ክፍያ ያለው የተለየ ምርት አይደለም።',
    lede:
      'ደንበኞች በጠረጴዛው ላይ ያለውን ኮድ ይቃኛሉ፣ በአማርኛ ወይም በእንግሊዝኛ ያዝዛሉ፤ ትእዛዙም በቀጥታ ወደ ኩሽናው ይሄዳል። ተካትቷል፤ የተለየ ክፍያ የለውም።',
    flowLabel: 'ከጠረጴዛው እስከ ኩሽናው',
    flow: [
      { name: 'ይቃኙ', body: 'በጠረጴዛው ላይ ያለው ኮድ ሜኑውን በስልኩ ብራውዘር ይከፍታል።' },
      { name: 'ይዘዙ', body: 'ደንበኛው በአማርኛ ወይም በእንግሊዝኛ ምግብ መርጦ ትእዛዙን ይልካል።' },
      { name: 'ኩሽና', body: 'ኩሽና ውስጥ ይታተማል፤ ከጠረጴዛው ሂሳብ ጋርም ይጨመራል።' },
    ],
    howLink: 'ኦርደር እንዴት እንደሚንቀሳቀስ፣ ደረጃ በደረጃ',
    photoLabel: 'ሜኑዎ ከፎቶ',
    photoBody:
      'የወረቀት ሜኑውን ፎቶ ያንሱ፤ ኢዚማዝ ምድቦቹን፣ ምግቦቹንና ዋጋዎቹን በአማርኛና በእንግሊዝኛ ያስገባል። መተየብ የለም።',
    notLabel: 'ሜኑ መመዝገቢያ አይደለም፤ ይህም አይደለም',
    notBody:
      'ዲጂታል ሜኑ የሚሸጡትን ያሳያል። የሽያጭ መመዝገቢያ ግን ሽያጩን ይመዘግባል፤ መመሪያ 1142/2026 እንደሚጠይቀውም የግብር መረጃዎን በደረሰኙ ላይ ያትማል። ኢዚማዝ ትእዛዝ ይቀበላል ሂሳብም ይይዛል፤ ደረሰኙን የሚያትመው የራስዎ መመዝገቢያ ነው።',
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
    ],
    // The link from the home page's four steps.
    fromHome: 'ደንበኞች በጠረጴዛው ላይ ባለው QR ኮድም ማዘዝ ይችላሉ',
  },
  /**
   * የካሽ ሬጅስተር ገጽ. Built as Amharic, wanting a native speaker's eye like the rest of this file.
   *
   * <p>ካሽ ሬጅስተር is the word a restaurant owner types; የሽያጭ መመዝገቢያ is the word the directive uses.
   * Both are here, as they are in meta.title, because the page has to be found by the first and
   * believed by the second.
   */
  register: {
    eyebrow: 'የሚመጣው',
    navLabel: 'ሥርዓቱ',
    title: 'የምግብ ቤት ኦርደርና ኩሽና ሥርዓት በኢትዮጵያ፦ ከእሱ ጋር የሚመጣው',
    description:
      'ለምግብ ቤቶች የኦርደር፣ የኩሽናና የጠረጴዛ ሥርዓት። እያንዳንዱ ኦርደር በያዘው ሰው ስም ይመዘገባል፤ የቀኑ ድምርም ከራስዎ ካሽ ሬጅስተር ጎን ይታያል። ተተክሎና ተፈትኖ ይሰጣል።',
    lede: 'በመደርደሪያዎ ላይ አምስት ነገሮች፣ ተተክለውና ከእርስዎ ጋር ተፈትነው፦ የሚመጣው፣ እያንዳንዱ ሰው የሚያየው፣ እና መብራት በሚጠፋበት ምሽት የሚያደርገው።',
    arrivesNote: 'ሚኒ ፒሲ፦ Intel N100 ወይም N150፣ 16 ጂቢ፣ 512 ጂቢ NVMe፣ 2.5GbE።',
    rolesLabel: 'እያንዳንዱ ሰው የሚያየው',
    roles: [
      { name: 'ባለቤት', body: 'ሪፖርቶች፣ ሜኑ፣ ዋጋዎችና የሠራተኛ አካውንቶች።' },
      { name: 'ካሸር', body: 'የጠረጴዛውን ሂሳብ ይዘጋል፣ የተከፈለውን ይመዘግባል፣ ቀኑን ይዘጋል።' },
      { name: 'አስተናጋጅ', body: 'በጠረጴዛ ላይ ትእዛዝ ይቀበላል፤ የትኞቹ ወንበሮች ባዶ እንደሆኑ ያያል።' },
      { name: 'ኩሽና', body: 'የኩሽና ስክሪኑን ይሠራል፤ ትእዛዞችን ዝግጁ ብሎ ምልክት ያደርጋል።' },
    ],
    rolesNote: 'ማንም አካውንት አይጋራም፤ ስለዚህ ማንም ተጠያቂነትን አይጋራም።',
    printsLink: 'የጠረጴዛው ሂሳብ የሚይዘው',
    outageLabel: 'መብራት የሚጠፋበት ምሽት',
    outage: [
      'በመደርደሪያው ላይ ዩፒኤስ ካለ መብራት ሲጠፋም መሸጡን ይቀጥላል።',
      'በመቋረጥ ጊዜ የተጻፉ የወረቀት ደረሰኞች በኋላ ገብተው በሕጉ 72 ሰዓት ይከታተላሉ።',
    ],
    faqLabel: 'ባለቤቶች የሚጠይቁት',
    faq: [
      {
        q: 'ኢዚማዝ ማሽን ነው ወይስ ሶፍትዌር?',
        a: 'ሁለቱም ናቸው፤ ተለያይተውም ይገዛሉ። ፈቃዱ ዘላቂ ነው። ሚኒ ፒሲው የታወቀ ዋጋ አለው፤ በሙሉ ተከላ የቀረው መሣሪያ በዕለቱ ዋጋ ይሰጥበታል።',
      },
      {
        q: 'ያለ ኢንተርኔት ይሠራል?',
        a: 'ይሠራል። ኦርደር የሚመዘገበው በክላውድ ሳይሆን በምግብ ቤቱ ውስጥ ነው፤ ስለዚህ ትእዛዝ መቀበሉንና የኩሽና ቲኬት ማተሙን ይቀጥላል።',
      },
    ],
    priceLink: 'ስንት እንደሚያስከፍል',
    guideLink: 'የምግብ ቤት ሥርዓት ዋጋዎች ሲወዳደሩ',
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
    title: 'በአዲስ አበባ ተተክሎ የሚሰጥ የምግብ ቤት ኦርደር ሥርዓት',
    description:
      'ኦርደር፣ ኩሽናና የጠረጴዛ ሂሳብ፣ በአዲስ አበባ ምግብ ቤትዎ ድረስ መጥተን፦ ክፍሉን እንለካለን፣ እንተክላለን፣ ከእርስዎ ጋር እንፈትሻለን፣ ሲበላሽም ተመልሰን እንመጣለን።',
    lede:
      'ወደ ምግብ ቤትዎ እንመጣለን፣ ክፍሉን እንለካለን፣ እንተክላለን፣ ከእርስዎ ጋር እንፈትሻለን፤ ሲበላሽም ተመልሰን እንመጣለን።',
    visitLabel: 'በቅደም ተከተል የሚሆነው',
    visit: [
      'የት እንዳሉና ምን እንደሚሸጡ ይንገሩን።',
      'መጥተን መደርደሪያውን፣ ኩሽናውንና መብራቱን እናያለን።',
      'የመሣሪያውን ዋጋ በዕለቱ እንሰጣለን። ዋጋ ማቅረቢያው ለ30 ቀን ይጸናል።',
      'ሜኑዎን ከወረቀቱ ፎቶ በአማርኛና በእንግሊዝኛ እናዘጋጃለን።',
      'እንተክላለን፣ ከእርስዎ ጋር እንፈትሻለን፣ ለእያንዳንዱ ሰው አካውንት እንከፍታለን። በአንድ ምሽት።',
    ],
    localLabel: 'በከተማው ውስጥ መሆን የሚለውጠው',
    local: [
      'በአዲስ አበባ ውስጥ የመጥሪያ ክፍያ የለም።',
      'ብልሽቱ ሰው የሚፈልግ ከሆነ ሰው ይመጣል።',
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
      'ኢዚማዝ ትእዛዝ ይቀበላል፣ ኩሽናውን ያስኬዳል፣ ሂሳቡንም ይይዛል፤ በአማርኛና በእንግሊዝኛ። ደረሰኙን የሚያትመው የራስዎ መመዝገቢያ ነው።',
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
        a: 'የኢትዮጵያ ካፌና ምግብ ቤት ወለልን ያስኬዳል። በጠረጴዛው ወይም በQR ኮድ ትእዛዝ ይቀበላል፣ በኩሽና ያትማል፣ የጠረጴዛውን ሂሳብ ይይዛል፣ የተከፈለውን ይመዘግባል፣ ማን ምን እንደተቀበለም ሪፖርት ያደርጋል። ደረሰኝ አያትምም፤ ያንን የሚያደርገው የራስዎ መመዝገቢያ ነው።',
      },
      {
        q: 'የኢዚማዝ ደረሰኞች መመሪያ ቁጥር 1142/2026ን ያሟላሉ?',
        a: 'አያትምም። ኢዚማዝ ዕውቅና ያገኘ የሽያጭ መመዝገቢያ ሥርዓት አይደለም፤ ደረሰኝም አያትምም። ደረሰኝ ማተምዎን በያዙት መመዝገቢያ ይቀጥላሉ። ኢዚማዝ የሚያትመው ሂሳብ “የታክስ ደረሰኝ አይደለም” ተብሎ ምልክት ተደርጎበታል። ዕውቅና ለማግኘት እየተሠራ ነው፤ እስከዚያ ድረስ በደረሰኝዎ ላይ የሚቀየር ነገር የለም።',
      },
      {
        q: 'ኢዚማዝ የትኞቹን ክፍያዎች ይቀበላል?',
        a: 'ጥሬ ገንዘብ፣ እና ለካርድና ለሞባይል ገንዘብ ቻፓ።',
      },
      {
        q: 'ኢዚማዝ በአማርኛ አለ?',
        a: 'አዎ። ሜኑው፣ የትእዛዝ ስክሪኖቹና ሪፖርቶቹ በአማርኛና በእንግሊዝኛ ናቸው። ማተሚያዎች የአማርኛ ፊደል ስለሌላቸው፣ በታተመው ሂሳብ ላይ የአማርኛ የምግብ ስሞች በላቲን ፊደል ይጻፋሉ።',
      },
      {
        q: 'በኢትዮጵያ የምግብ ቤት ካሽ ሬጅስተር (POS) ስንት ያስከፍላል?',
        a: 'የኢዚማዝ መሠረታዊ ለፈቃድና ለሚኒ ፒሲ {$core} ነው። ሙሉ ተከላም ያው ፈቃድ {$licence} ሲሆን መሣሪያውና ተከላው በዕለቱ ዋጋ ይሰጥባቸዋል። ኢዚማዝ ለተ.እ.ታ. ስላልተመዘገበ የሚጨመር ተ.እ.ታ. የለም።',
      },
    ],
  },
  notFound: {
    code: '404',
    title: 'ይህ ገጽ የለም።',
    body: 'አድራሻው ተቀይሮ ሊሆን ይችላል፤ ወይም ከመጀመሪያውም ላይኖር ይችላል። ይህ ድረ-ገጽ የሚያቀርበው ሁሉ ከታች አለ።',
    home: 'መነሻ',
  },
  footer: {
    rights: '© 2026 ኢዚማዝ። ለኢትዮጵያ ካፌዎችና ምግብ ቤቶች ኦርደር፣ ኩሽናና ጠረጴዛ።',
  },
};

export default am;
