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
    title: 'ኢዚማዝ — ለካፌና ለምግብ ቤት የሚሆን የሽያጭ መመዝገቢያ | ኢትዮጵያ',
    description:
      'ለኢትዮጵያ ካፌዎችና ምግብ ቤቶች የተሠራ ሙሉ የሽያጭ መመዝገቢያ። የQR ሜኑ፣ ጠረጴዛ ላይ አገልግሎት፣ የኩሽና ትኬት፣ ጥሬ ገንዘብና የሞባይል ክፍያ፣ እና ማን ስንት እንደተቀበለ የሚነግር ሪፖርት። ከ23,000 ብር በወር ጀምሮ።',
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
    eyebrow: 'ለካፌና ለምግብ ቤት የሽያጭ መመዝገቢያ · ኢትዮጵያ',
    // "Every order is recorded. Every birr is counted." Built as Amharic rather
    // than mirrored from the English — see the long note in en.ts for why the
    // proposition moved off compliance and onto what an owner actually wants.
    //
    // Two clauses of the same shape, as in the English, because the line has to
    // scan in one pass. ተመዝግቧል for the order and ተቆጥሯል for the money keep the
    // pair parallel without repeating a verb, and both are the plain words a
    // restaurant owner would use for a ledger rather than accounting register.
    //
    // Still wants a native speaker's eye, along with the rest of this file.
    title: 'እያንዳንዱ ኦርደር ይመዘገባል። እያንዳንዱ ብር ይቆጠራል።',
    body: 'የQR ሜኑ ወይም አስተናጋጅ ጠረጴዛ ላይ፣ በኩሽና ትኬት፣ በጥሬ ገንዘብ ወይም በሞባይል ክፍያ፣ ሕጉን የሚያሟላ ደረሰኝ። አንድ ሥርዓት፣ በሁለቱም ቋንቋ።',
    // "Have Easymaz installed", not "start now" — see the note in en.ts. ያስገጥሙ
    // is the polite imperative of "to have something fitted", which is what a
    // commissioning visit is; nav.getStarted keeps አሁን ይጀምሩ for the header.
    primary: 'ኢዚማዝን ያስገጥሙ',
    secondary: 'ዋጋውን ይዩ',
    posAlt: 'የኢዚማዝ ካሽ ሬጅስተር፦ የመነካካት ስክሪን፣ ደረሰኝ ማተሚያና የገንዘብ ሳጥን',
    facts: [
      { label: 'አማርኛና እንግሊዝኛ', detail: 'ሜኑ፣ ካሽ ሬጅስተር፣ ደረሰኝ' },
      { label: 'ሕጋዊ ደረሰኝ', detail: 'መመሪያ ቁጥር 1142/2026' },
      { label: 'ከ23,000 ብር ጀምሮ', detail: 'በወር፣ ከ3 ወር ጀምሮ' },
    ],
  },
  reports: {
    eyebrow: 'ቀኑ ሲዘጋ',
    title: 'ማን ስንት እንደተቀበለ ሳያውቁ አይሂዱ።',
    body: 'እያንዳንዱ ሽያጭ በሠራው ሰው ስም ይመዘገባል። የቀኑ ሂሳብ እርስዎ ሲፈልጉ ዝግጁ ነው።',
    items: [
      {
        title: 'በየአስተናጋጁ፣ በየካሸሩ',
        body: 'የያዘው ኦርደር፣ የተቀበለው ጥሬ ገንዘብ፣ የሞባይል ክፍያ — ያልተከፈለውም።',
      },
      {
        title: 'ምን ተሸጠ፣ መቼ',
        body: 'በብዛት የተሸጠው፣ የሚጨናነቁ ሰዓቶች፣ አማካይ የኦርደር ዋጋ።',
      },
      {
        title: 'እያንዳንዱ ኦርደር ክፍያው ተመዝግቧል',
        body: 'ተከፍሏል ወይስ አልተከፈለም፣ በጥሬ ገንዘብ ወይስ በሞባይል — በኦርደሩ ላይ ነው፣ በሰው ትውስታ አይደለም።',
      },
      {
        title: 'የሚደመር ነገር የለም',
        body: 'የፈለጉትን ጊዜ ወደ ኤክሴል አውጥተው ለሒሳብ ሠራተኛዎ ይስጡ።',
      },
    ],
    metricsLabel: 'በሪፖርቱ ላይ',
    metrics: [
      'ገቢ፦ የተከፈለ፣ ያልተከፈለ፣ ጠቅላላ',
      'አማካይ የኦርደር ዋጋ',
      'የመሰብሰብ መጠን',
      'በብዛት የተሸጡ',
      'የሚጨናነቁ ሰዓቶች',
      'እስከ መዘጋጀት አማካይ ጊዜ',
      'ተጨማሪ እሴት ታክስና የአገልግሎት ክፍያ',
      'ጥሬ ገንዘብ ከሞባይል ክፍያ',
    ],

    // The close. Stated as the two-step it is: Easymaz knows the cash sales,
    // a person counts the drawer. ጎደለ — "it came up short" — is the word an
    // owner uses for a till that does not tally, not a translation of variance.
    closeLabel: 'ካሽ ሬጅስተሩ ሲዘጋ',
    close: 'የጥሬ ገንዘብ ሽያጩን ኢዚማዝ ያውቃል። ካሸሩ ሳጥኑን ይቆጥራል፤ ልዩነቱና የዘጋው ሰው በሪፖርቱ ላይ ይታያሉ።',
    closeExample: 'ምሳሌ',
    closeRows: [
      { label: 'የጥሬ ገንዘብ ሽያጭ', value: '12,480.00' },
      { label: 'በሳጥኑ የተቆጠረ', value: '12,300.00' },
      { label: 'ጎደለ', value: '180.00' },
    ],
  },
  how: {
    eyebrow: 'ኦርደር እንዴት ይንቀሳቀሳል',
    title: 'አራት ደረጃ፤ አንድ ኦርደር።',
    body: 'ደንበኛው ይጀምረው አስተናጋጁ ይያዘው — ኦርደሩ አንድ ነው።',
    // Labels only — the panel under each step shows what its sentence used to
    // describe. See the note in en.ts.
    steps: [{ label: 'ስካን' }, { label: 'ኦርደር' }, { label: 'ኩሽና' }, { label: 'ደረሰኝ' }],

    // The demonstration. Figures identical to the English — they are the same
    // order — and the note says plainly that it is drawn, not photographed.
    demo: {
      note: 'ምሳሌ ነው፤ ከማሽኑ የተነሳ ፎቶ አይደለም።',
      panels: [
        {
          caption: 'የደንበኛው ስልክ',
          rows: [
            { left: 'ሽሮ', right: '2 × 240' },
            { left: 'ቡና', right: '1 × 60' },
          ],
          foot: 'ኦርደር · ጠረጴዛ 7',
          state: '',
        },
        {
          caption: 'የኩሽና ስክሪን',
          rows: [
            { left: 'ጠረጴዛ 7 · #1042', right: '19:12' },
            { left: '2 × ሽሮ', right: 'ኩሽና' },
            { left: '1 × ቡና', right: 'ባር' },
          ],
          foot: 'ተዘጋጅቷል · 4 ደቂቃ',
          state: '',
        },
        {
          caption: 'ካሽ ሬጅስተር · ክፍያ',
          rows: [
            { left: 'ጠቅላላ', right: '540.00' },
            { left: 'የተቀበለው ጥሬ ገንዘብ', right: '600.00' },
            { left: 'ተመላሽ', right: '60.00' },
          ],
          foot: 'ካሸር · አበበ',
          state: 'ተከፍሏል',
        },
        {
          caption: 'ደረሰኝ',
          rows: [
            { left: 'ቲን', right: '0012345678' },
            { left: 'FS / MRC', right: '04121 / 882401' },
            { left: 'ተእታ 15% ጨምሮ', right: '70.43' },
            { left: 'ጥቅምት 4, 2019', right: '19:24' },
          ],
          foot: 'ጠቅላላ 540.00 ብር',
          state: '',
        },
      ],
    },
  },
  compliance: {
    eyebrow: 'መመሪያ ቁጥር 1142/2026',
    // "“There was no network” does not become a defence." The English headline
    // turns the outage story into the legal argument; the Amharic does the same
    // with the phrase an owner would actually reach for as an excuse.
    title: 'ለመመሪያ ቁጥር 1142/2026 ተብሎ የተሠራ ነው።',
    // Two short sentences, same as the English, and the directive number is
    // left to the eyebrow above rather than repeated here. Amharic runs longer,
    // so this is cut to the two facts that matter: the receipt is a legal
    // document, and the obligation is the restaurant's.
    lede: 'ደረሰኙ አሁን ሕጋዊ ሰነድ ነው። ኃላፊነቱም የእርስዎ ነው — የሶፍትዌሩ አይደለም።',

    // Empty on purpose — see the note in en.ts. Do not guess a date or a fine.
    deadline: '',
    deadlineLine: 'ሕጉን የሚያሟላ ደረሰኝ ከ{{deadline}} ጀምሮ ይጠየቃል።',
    penalty: '',
    penaltyLine: 'ሕጉን የማያሟላ ደረሰኝ {{penalty}} ቅጣት ያስከትላል።',

    facts: [
      {
        title: 'በየደረሰኙ ላይ መረጃዎ',
        body: 'ቲን፣ የተእታ ቁጥር፣ FS እና MRC — በወረቀትም በስልክም፣ በኢትዮጵያ ዘመን አቆጣጠር ተቀምጦ።',
      },
      {
        title: 'ተቆጣጣሪ የሚያነበው መዝገብ',
        body: 'እያንዳንዱ ደረሰኝ፣ ስረዛና ተመላሽ ተመዝግቦ ይቀመጣል፤ ማውጣትም ይቻላል።',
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
    body: 'እያንዳንዱ ሠራተኛ የሚሠራበትን ክፍል ብቻ ነው የሚያየው።',
    items: [
      { name: 'ባለቤት', body: 'ሪፖርት፣ ሜኑ፣ ዋጋ፣ የሠራተኛ አካውንት።' },
      { name: 'ካሸር', body: 'ክፍያ ይቀበላል፣ ደረሰኝ ያትማል፣ ሬጅስተሩን ይዘጋል።' },
      { name: 'አስተናጋጅ', body: 'ጠረጴዛ ላይ ኦርደር ይይዛል፣ የትኞቹ ወንበሮች ባዶ እንደሆኑም ያያል።' },
      { name: 'ኩሽና', body: 'የኩሽና ስክሪኑን ይሠራል፣ የተዘጋጀውን ያመለክታል።' },
    ],
    language: {
      title: 'አማርኛ ኋላ የተጨመረ ትርጉም አይደለም።',
      body: 'ሜኑ፣ ካሽ ሬጅስተር፣ ደረሰኝና ሪፖርት — ሁሉም በሁለቱም ቋንቋ።',
    },
  },
  plans: {
    eyebrow: 'ዋጋ',
    title: 'ወጪው በሙሉ።',
    body: 'የወሩ ዋጋ ነው፤ ለ3፣ ለ6 ወይም ለ12 ወር በቅድሚያ ይከፈላል። ወር በወር የሚከፈልበት አማራጭ የለም።',
    perMonth: 'በወር',
    perMonthPerLocation: 'በየቅርንጫፉ፣ በወር',
    termsLabel: 'የመጀመሪያው ክፍያ',
    terms: 'አጭሩ ጊዜ ሦስት ወር ነው፦ ለProfessional 69,000 ብር። Enterprise በየሬስቶራንቱ 61,500 ብር ሲሆን ቢያንስ ሁለት ይሸፍናል፣ ስለዚህ 123,000 ብር። ማንኛውም ጊዜ የወሩ ዋጋ በወሮቹ ብዛት ተባዝቶ ነው — ረዘም ላለው ቅናሽ የለም፣ ላጠረውም ተጨማሪ የለም።',
    // The earn-back, and no invented leakage figure — see the note in en.ts.
    // Both sums are multiplication the reader can check: 23,000 ÷ 30, and
    // 400 × 2 × 30.
    roiLabel: 'ምን መመለስ አለበት',
    roi: '23,000 ብር በወር ማለት በቀን ከ800 ብር በታች ነው። በየምሽቱ ሁለት የ400 ብር ጠረጴዛ ወደ ካሽ ሬጅስተሩ ካልደረሰ በወር 24,000 ብር ነው። ሁለቱም ስሌት ናቸው፤ ቃል አይደሉም።',
    setupLabel: 'አንድ ጊዜ፣ ከመጀመርዎ በፊት',
    setup: 'መሣሪያውና ተከላው በአንድ ክፍያ ነው፤ ለምግብ ቤትዎ ተለክቶ ይነገርዎታል፦ ማሽኑ፣ የ80 ሚሜ ደረሰኝ ማተሚያ፣ የገንዘብ ሳጥንና ዩፒኤስ — ተጠንቶ፣ ተተክሎና ተፈትሾ ይሰጥዎታል። ከተከላው በፊት ይከፈላል፤ ተመላሽ አይደለም። ራውተር፣ ኬብልና ዋይፋይ የእርስዎ ናቸው።',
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
        price: '23,000',
        // Explicit rather than absent: the dictionary's type is inferred from this
        // literal, and a field on only one plan makes the two plans different shapes.
        perLocation: false,
        forWho: 'ኩሽና ላለው ምግብ ቤት።',
        features: [
          'ለደንበኛ የQR ሜኑ',
          'ካሽ ሬጅስተር ላይ ኦርደር መያዝ',
          'የሞባይል ክፍያ',
          'ያለ ገደብ ምግብ ማስገባት',
          'የሽያጭ ሪፖርት',
          'ደረሰኝ ማተም',
          'ለአስተናጋጅና ለካሸር አካውንት',
          'ያለ ገደብ ጠረጴዛና ሠራተኛ',
          'የኩሽና ስክሪን',
          'ለኩሽና ሠራተኛ አካውንት',
          'ጠረጴዛ መመደብ',
          'የዘገዩ ኦርደሮች ማሳወቂያ',
        ],
        users: 'ያለ ገደብ',
        locations: '1',
      },
      {
        name: 'Enterprise',
        price: '20,500',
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
  contact: {
    eyebrow: 'ቀጣዩ እርምጃ',
    title: 'ምግብ ቤትዎን ዛሬ ማታ ያዘጋጁ።',
    body: 'የወረቀት ሜኑዎን ፎቶ ያንሱ፤ ኢዚማዝ ምድቦቹን፣ ምግቦቹንና ዋጋውን በአማርኛና በእንግሊዝኛ አንብቦ ያወጣዋል። ቀጥሎ ጠረጴዛዎችዎና ሠራተኞችዎ። አንድ ምሽት ይበቃል።',
    primary: 'ኢዚማዝን ያስገጥሙ',
    emailLabel: 'ወይም ሰው ያናግሩ',
    email: 'info@easymaz.com',
    subject: 'ኢዚማዝ ለምግብ ቤቴ',
  },
  callback: {
    title: 'እንዲደውልልዎ ይጠይቁ።',
    body: 'ስምዎንና ስልክ ቁጥርዎን ይተዉ። ደውለን ለሱቅዎ ስንት እንደሚሆን እንነግርዎታለን። የምንደውለው ከሰኞ እስከ ቅዳሜ፣ ከ2፡00 እስከ 14፡00 ነው።',
    name: 'ሙሉ ስም',
    phone: 'ስልክ ቁጥር',
    plan: 'የሚፈልጉት',
    planAny: 'እስካሁን አልወሰንኩም',
    submit: 'ይደውሉልኝ',
    sending: 'እየተላከ ነው…',
    done: 'ተቀብለናል። ከሰኞ እስከ ቅዳሜ፣ ከ2፡00 እስከ 14፡00 ባለው ጊዜ በ{{phone}} እንደውልልዎታለን።',
    failed: 'አልተላከም። በዚህ ያግኙን፦',
    errName: 'እባክዎ ስምዎን ያስገቡ።',
    errPhone: 'ስልክ ቁጥሩን እንደ 0912 345 678 ያስገቡ።',
  },
  footer: {
    rights: '© 2026 ኢዚማዝ። ለኢትዮጵያ ካፌዎችና ምግብ ቤቶች የተሠራ የሽያጭ መመዝገቢያ።',
    compliance: 'ደረሰኞቹ መመሪያ ቁጥር 1142/2026ን ያከብራሉ።',
  },
};

export default am;
