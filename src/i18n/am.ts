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
    title: 'ኢዚማዝ — ለካፌና ለምግብ ቤት የሚሆን ካሽ ሬጅስተር | ኢትዮጵያ',
    description:
      'ለኢትዮጵያ ካፌዎችና ምግብ ቤቶች የተሠራ ሙሉ ካሽ ሬጅስተር። የQR ሜኑ፣ ጠረጴዛ ላይ አገልግሎት፣ የኩሽና ትኬት፣ ቻፓና ጥሬ ገንዘብ፣ እና ማን ስንት እንደተቀበለ የሚነግር ሪፖርት። ከ2,500 ብር በወር ጀምሮ።',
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
    // scan in one pass. ተመዝግቧል for the order and ተቆጥሯል for the money keep the
    // pair parallel without repeating a verb, and both are the plain words a
    // restaurant owner would use for a ledger rather than accounting register.
    //
    // Still wants a native speaker's eye, along with the rest of this file.
    title: 'እያንዳንዱ ኦርደር ይመዘገባል። እያንዳንዱ ብር ይቆጠራል።',
    body: 'ኢዚማዝ ለካፌዎና ለምግብ ቤትዎ የሚሆን ሙሉ ካሽ ሬጅስተር ነው። ደንበኛው በQR ሜኑ ያዛል፣ ወይም አስተናጋጁ ጠረጴዛ ላይ ይይዛል። ኩሽና ውስጥ ይታተማል፣ በጥሬ ገንዘብ ወይም በቻፓ ይከፈላል፣ ቀኑ ሲዘጋም ማን ስንት እንደተቀበለ ያያሉ።',
    primary: 'አሁን ይጀምሩ',
    secondary: 'ዋጋውን ይዩ',
    posAlt: 'የኢዚማዝ ካሽ ሬጅስተር፦ የመነካካት ስክሪን፣ ደረሰኝ ማተሚያና የገንዘብ ሳጥን',
    facts: [
      { label: 'አማርኛና እንግሊዝኛ', detail: 'ሜኑ፣ ካሽ ሬጅስተር፣ ደረሰኝ' },
      { label: 'ሕጋዊ ደረሰኝ', detail: 'መመሪያ ቁጥር 1142/2026' },
      { label: 'ከ2,500 ብር ጀምሮ', detail: 'በወር፣ ሁሉን ጨምሮ' },
    ],
  },
  reports: {
    eyebrow: 'ቀኑ ሲዘጋ',
    title: 'ማን ስንት እንደተቀበለ ሳያውቁ አይሂዱ።',
    body: 'እያንዳንዱ ሽያጭ በሠራው ሰው ስም ይመዘገባል። የቀኑ ሂሳብ እርስዎ ሲፈልጉ ዝግጁ ነው።',
    items: [
      {
        title: 'በየአስተናጋጁ፣ በየካሸሩ',
        body: 'የያዘው ኦርደር፣ የተቀበለው ጥሬ ገንዘብ፣ ቻፓ — ያልተከፈለውም።',
      },
      {
        title: 'ምን ተሸጠ፣ መቼ',
        body: 'በብዛት የተሸጠው፣ የሚጨናነቁ ሰዓቶች፣ አማካይ የኦርደር ዋጋ።',
      },
      {
        title: 'ጥሬ ገንዘብና ቻፓ ጎን ለጎን',
        body: 'በየትኛው ስንት እንደገባ፣ ያልተከፈለውም ስንት እንደሆነ።',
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
      'ጥሬ ገንዘብ ከቻፓ',
    ],
  },
  how: {
    eyebrow: 'ኦርደር እንዴት ይንቀሳቀሳል',
    title: 'አራት ደረጃ፤ አንድ ኦርደር።',
    body: 'ደንበኛው ይጀምረው አስተናጋጁ ይያዘው — ኦርደሩ አንድ ነው።',
    steps: [
      {
        label: 'ስካን',
        body: 'ደንበኛው ሜኑዎን በስልኩ ይከፍታል፣ በአማርኛ ወይም በእንግሊዝኛ።',
      },
      {
        label: 'ኦርደር',
        body: 'ከስልኩ ያዛል፣ ወይም አስተናጋጁ በካሽ ሬጅስተሩ ይይዛል።',
      },
      {
        label: 'ኩሽና',
        body: 'በኩሽና ስክሪን ላይ ይታያል። የዘገየ ኦርደር ይለያል።',
      },
      {
        label: 'ደረሰኝ',
        body: 'የግብር ከፋይ መረጃዎን ይዞ ይታተማል። ጠረጴዛው ይለቀቃል።',
      },
    ],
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
        body: 'በወረቀቱ ደረሰኝም በደንበኛው ስልክም ላይ።',
      },
      {
        title: 'ተቆጣጣሪ የሚያነበው መዝገብ',
        body: 'እያንዳንዱ ደረሰኝ፣ ስረዛና ተመላሽ ተመዝግቦ ይቀመጣል፤ ማውጣትም ይቻላል።',
      },
      {
        title: 'ሕጉ የሚከተለው መዝገብ',
        body: 'እያንዳንዱ ሽያጭ በተሠራበት ካሽ ሬጅስተር ስም ይቀመጣል።',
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
      { name: 'አስተናጋጅ', body: 'ጠረጴዛ ላይ ኦርደር ይይዛል፣ ወደ ኩሽና ይልካል።' },
      { name: 'ኩሽና', body: 'የኩሽና ስክሪኑን ይሠራል፣ የተዘጋጀውን ያመለክታል።' },
    ],
    language: {
      title: 'አማርኛ ኋላ የተጨመረ ትርጉም አይደለም።',
      body: 'ሜኑ፣ ካሽ ሬጅስተር፣ ደረሰኝና ሪፖርት — ሁሉም በሁለቱም ቋንቋ።',
    },
  },
  plans: {
    eyebrow: 'ዋጋ',
    title: 'በወር፣ በብር። የተደበቀ ክፍያ የለም።',
    body: 'ለ3፣ ለ6 ወይም ለ12 ወር በቅድሚያ ይከፈላል። የመግቢያ ክፍያ የለም።',
    perMonth: 'በወር',
    currency: 'ብር',
    includesLabel: 'በ{{plan}} ያለው ሁሉ፣ ተጨማሪ',
    limitUsers: 'ሠራተኛ',
    limitTables: 'ጠረጴዛ',
    popular: 'አብዛኛው ምግብ ቤት የሚመርጠው',
    choose: 'ይደውሉልኝ',
    proOnly: 'Professional',
    items: [
      {
        name: 'Starter',
        price: '2,500',
        forWho: 'ለአንድ ካፌ ወይም ለትንሽ ምግብ ቤት።',
        features: [
          'ለደንበኛ የQR ሜኑ',
          'ካሽ ሬጅስተር ላይ ኦርደር መያዝ',
          'የቻፓ ክፍያ',
          'ያለ ገደብ ምግብ ማስገባት',
          'የሽያጭ ሪፖርት',
          'ደረሰኝ ማተም',
          'ለአስተናጋጅና ለካሸር አካውንት',
        ],
        users: '3',
        tables: '8',
      },
      {
        name: 'Professional',
        price: '5,900',
        forWho: 'ኩሽና ላለው ምግብ ቤት።',
        features: [
          'የኩሽና ስክሪን',
          'ለኩሽና ሠራተኛ አካውንት',
          'ጠረጴዛ መመደብ',
          'የዘገዩ ኦርደሮች ማሳወቂያ',
        ],
        users: '12',
        tables: '40',
      },
      {
        name: 'Enterprise',
        price: '14,900',
        forWho: 'በአንድ አካውንት ለሚተዳደሩ ቅርንጫፎች።',
        features: [
          'ብዙ ቅርንጫፍ በአንድ አካውንት',
          'ያለ ገደብ የሠራተኛ አካውንት',
          'ያለ ገደብ ጠረጴዛ',
        ],
        users: 'ያለ ገደብ',
        tables: 'ያለ ገደብ',
      },
    ],
  },
  contact: {
    eyebrow: 'ቀጣዩ እርምጃ',
    title: 'ምግብ ቤትዎን ዛሬ ማታ ያዘጋጁ።',
    body: 'አካውንት ይክፈቱ፣ ሜኑዎንና ጠረጴዛዎችዎን ያስገቡ፣ ሠራተኞችዎን ይመዝግቡ። አንድ ምሽት ይበቃል።',
    primary: 'አሁን ይጀምሩ',
    emailLabel: 'ወይም ሰው ያናግሩ',
    email: 'info@easymaz.com',
    subject: 'ኢዚማዝ ለምግብ ቤቴ',
  },
  callback: {
    title: 'እንዲደውልልዎ ይጠይቁ።',
    body: 'ስምዎንና ስልክ ቁጥርዎን ይተዉ። በአንድ የሥራ ቀን ውስጥ ደውለን ለሱቅዎ ስንት እንደሚሆን እንነግርዎታለን።',
    name: 'ሙሉ ስም',
    phone: 'ስልክ ቁጥር',
    plan: 'የሚፈልጉት',
    planAny: 'እስካሁን አልወሰንኩም',
    submit: 'ይደውሉልኝ',
    sending: 'እየተላከ ነው…',
    done: 'ተቀብለናል። በአንድ የሥራ ቀን ውስጥ በ{{phone}} እንደውልልዎታለን።',
    failed: 'አልተላከም። በዚህ ያግኙን፦',
    errName: 'እባክዎ ስምዎን ያስገቡ።',
    errPhone: 'ስልክ ቁጥሩን እንደ 0912 345 678 ያስገቡ።',
  },
  footer: {
    rights: '© 2026 ኢዚማዝ። ለኢትዮጵያ ካፌዎችና ምግብ ቤቶች የተሠራ ካሽ ሬጅስተር።',
    compliance: 'ደረሰኞቹ መመሪያ ቁጥር 1142/2026ን ያከብራሉ።',
  },
};

export default am;
