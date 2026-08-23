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
    title: 'ኢዚማዝ — ኔትወርክ ሲጠፋም የሚሠራ የምግብ ቤት POS ሲስተም | ኢትዮጵያ',
    description:
      'ኢዚማዝ ለኢትዮጵያ ምግብ ቤቶችና ካፌዎች የተሠራ የPOS (ካሽ ሬጅስተር) ሲስተም ነው። የQR ሜኑ፣ የኩሽና ስክሪን፣ የቻፓ ክፍያና መመሪያ ቁጥር 1142/2026ን የሚያሟላ ደረሰኝ — ሁሉም በምግብ ቤትዎ ውስጥ ባለ ማሽን ላይ ይሠራል። አዲስ አበባም ሆነ የትም ኔትወርክ ቢጠፋ ወደ ወረቀት አይመለሱም።',
  },
  nav: {
    offline: 'ኔትወርክ ሲጠፋ',
    how: 'እንዴት ይሠራል',
    compliance: 'ደረሰኝና ሕግ',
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
    productOf: 'ለኢትዮጵያ ምግብ ቤቶችና ካፌዎች የተሠራ ካሽ ሬጅስተር',
  },
  hero: {
    eyebrow: 'የምግብ ቤት POS · አዲስ አበባ፣ ኢትዮጵያ',
    // "Even with the network down, the receipt is legal." Five words to the
    // English six, and the same proposition — see the long note in en.ts — but
    // built as Amharic rather than mirrored from it.
    //
    // Two choices worth a native speaker's eye. It is declarative where the
    // English is imperative: "ሕጉን ያሟሉ" would mirror "stay legal" but reads as
    // an instruction to obey the law, which hectors the reader; a promise about
    // ደረሰኙ — the receipt, the single most charged word for this buyer right
    // now — lands harder and is concrete. And ጠፍቶም keeps ጠፋ, the verb the rest
    // of the page already uses for an outage (nav: 'ኔትወርክ ሲጠፋ'), so the
    // headline sounds like the page it opens.
    title: 'ኔትወርክ ጠፍቶም ደረሰኙ ሕጋዊ ነው።',
    body: 'ኢዚማዝ የሚሠራው በምግብ ቤትዎ ውስጥ ባለ ማሽን ላይ ነው፤ ስለዚህ ኔትወርክ መጥፋቱ በሩ ላይ ይቆማል። ኦርደሩ ኩሽና ይደርሳል፣ ደረሰኝ ይወጣል፣ ጥሬ ገንዘብ ወደ ሳጥን ይገባል፣ የተሸጠውም ሁሉ ተመዝግቦ ይቀመጣል። ካርድና የሞባይል ክፍያ ኔትወርክ ይፈልጋሉ፤ ከዚያ ውጪ ያለው ግን አይፈልግም።',
    primary: 'አሁን ይጀምሩ',
    secondary: 'ዋጋውን ይዩ',
    posAlt: 'የኢዚማዝ POS ሲስተም፦ የመነካካት ስክሪን፣ ደረሰኝ ማተሚያ፣ ባርኮድ ስካነርና የገንዘብ ሳጥን',
    facts: [
      { label: 'ሕጋዊ ደረሰኝ', detail: 'መመሪያ ቁጥር 1142/2026' },
      { label: 'የወረቀት ሂሳብ የለም', detail: 'እንደገና የሚተየብ የለም' },
      { label: 'አማርኛና እንግሊዝኛ', detail: 'ለሠራተኛውም ለደንበኛውም' },
    ],
  },
  offline: {
    eyebrow: 'ኔትወርክ ሲጠፋ',
    title: 'ኔትወርክ መጥፋቱ እስከ በሩ ነው፤ ወደ ሳሎን አይገባም።',
    body: 'ማሽኑ ሕንፃው ውስጥ ነው። በሚቀጥለው ደቂቃ መሆን ያለበት ነገር ኔትወርክ አይጠብቅም።',
    items: [
      {
        title: 'ማንም ኦርደር እየጠበቀ አይቀርም',
        body: 'ካሽ ሬጅስተሩና ስልኮቹ በራስዎ ዋይፋይ ኩሽና ስክሪን ላይ ይደርሳሉ።',
        state: 'local',
      },
      {
        title: 'ደንበኛው ደረሰኙን ይዞ ይወጣል',
        body: 'የግብር ከፋይ መረጃዎን ይዞ፣ ወዲያውኑ ይታተማል።',
        state: 'local',
      },
      {
        title: 'ሳጥኑ መሙላቱን ይቀጥላል',
        body: 'ጥሬ ገንዘብ እንደተለመደው። ካርድና ሞባይል ኔትወርክ ይጠብቃሉ።',
        state: 'local',
      },
      {
        title: 'የነገው ሒሳብ ከዛሬ ልክ ነው',
        body: 'ደብተር ላይ የለም። መስመሩ ሲመለስ ራሱ ወደ ገቢዎች ይመዘገባል።',
        state: 'queue',
      },
    ],
  },
  how: {
    eyebrow: 'ኦርደር እንዴት ይንቀሳቀሳል',
    title: 'አራት ደረጃ፤ አንድ ኦርደር።',
    body: 'ደንበኛው ይጀምረው አስተናጋጅ ይያዘው — ኦርደሩ አንድ ነው።',
    steps: [
      {
        label: 'ስካን',
        body: 'ሜኑው በደንበኛው ስልክ ላይ፣ በአማርኛ ወይም በእንግሊዝኛ።',
      },
      {
        label: 'ኦርደር',
        body: 'ከስልኩ ወይም ከካሽ ሬጅስተሩ። ሁለቱም አንድ ኦርደር።',
      },
      {
        label: 'ኩሽና',
        body: 'ኩሽና ስክሪን ላይ ይታያል። የዘገየ ይታወቃል።',
      },
      {
        label: 'ደረሰኝ',
        body: 'የግብር ከፋይ መረጃዎን ይዞ ይታተማል። ጠረጴዛው ይዘጋጃል።',
      },
    ],
  },
  compliance: {
    eyebrow: 'መመሪያ ቁጥር 1142/2026',
    // "“There was no network” does not become a defence." The English headline
    // turns the outage story into the legal argument; the Amharic does the same
    // with the phrase an owner would actually reach for as an excuse.
    title: '“ኔትወርክ አልነበረም” መከላከያ አይሆንም።',
    // One sentence, same as the English. Amharic runs longer, so this is cut
    // to the two facts that matter: the receipt is a legal document, and the
    // obligation is the restaurant's.
    lede: 'መመሪያ ቁጥር 1142/2026 ደረሰኙን ሕጋዊ ሰነድ አድርጎታል፤ ግዴታውም የምግብ ቤቱ ነው — የሶፍትዌሩ አይደለም።',

    // Empty on purpose — see the note in en.ts. Do not guess a date or a fine.
    deadline: '',
    deadlineLine: 'ሕጉን የሚያሟላ ደረሰኝ ከ{{deadline}} ጀምሮ ይጠየቃል።',
    penalty: '',
    penaltyLine: 'ሕጉን የማያሟላ ደረሰኝ {{penalty}} ቅጣት ያስከትላል።',

    facts: [
      {
        title: 'በየሽያጩ ላይ መረጃዎ',
        body: 'በወረቀቱ ደረሰኝም በደንበኛው ስልክም ላይ፤ በየሽያጩ።',
      },
      {
        title: 'ኔትወርክ በሌለበት የተሸጠውም ይመዘገባል',
        body: 'ማሽኑ ላይ ተይዞ፣ መስመሩ ሲመለስ ራሱ ወደ ገቢዎች ይመዘገባል።',
      },
      {
        title: 'መዝገቡ ሕጉ በሚጠብቀው ቦታ',
        body: 'እያንዳንዱ ሽያጭ በተሠራበት ካሽ ሬጅስተር ስም፣ በአንድ መዝገብ።',
      },
    ],

    askLabel: 'ከማንም ጋር ከመፈረም በፊት',
    ask: 'ሌላ ሲስተም ኔትወርክ በሌለበት ምሽት 2 ሰዓት ላይ የተደረገ ሽያጭ ምን እንደሚያደርግ ይጠይቁ። መልሱ በእጅ የተጻፈ ሂሳብ ከሆነ — ያንን ክፍተት የሚጠየቁት እርስዎ ነዎት።',
  },
  roles: {
    eyebrow: 'ካሽ ሬጅስተሩን ማን ይጠቀማል',
    title: 'አራት ሰው፤ አንድ ምግብ ቤት።',
    body: 'እያንዳንዱ ሠራተኛ የሚሠራበትን ክፍል ብቻ ያያል።',
    items: [
      { name: 'ባለቤት', body: 'ሪፖርት፣ ሜኑ፣ ዋጋ፣ ተጠቃሚዎች።' },
      { name: 'ካሸር', body: 'ክፍያ ይቀበላል፣ ደረሰኝ ያትማል፣ ሬጅስተሩን ይዘጋል።' },
      { name: 'አስተናጋጅ', body: 'ጠረጴዛ ላይ ኦርደር ይይዛል፣ ወደ ኩሽና ይልካል።' },
      { name: 'ኩሽና', body: 'ስክሪኑን ይሠራል፣ የተዘጋጀውን ያመለክታል።' },
    ],
    language: {
      title: 'አማርኛ ኋላ የተጨመረ ትርጉም አይደለም።',
      body: 'ሜኑ፣ ካሽ ሬጅስተር፣ ደረሰኝና ሪፖርት — ሁሉም በሁለቱም።',
    },
  },
  plans: {
    eyebrow: 'ዋጋ',
    title: 'በወር፣ በብር። የተደበቀ ክፍያ የለም።',
    body: 'ለ3፣ ለ6 ወይም ለ12 ወር በቅድሚያ ይከፈላል።',
    perMonth: 'በወር',
    currency: 'ብር',
    includesLabel: 'በ{{plan}} ያለው ሁሉ፣ ተጨማሪ',
    limitUsers: 'ተጠቃሚ',
    limitTables: 'ጠረጴዛ',
    popular: 'አብዛኛው ምግብ ቤት የሚመርጠው',
    choose: 'ስለ {{plan}} ይጠይቁ',
    proOnly: 'Professional',
    items: [
      {
        name: 'Starter',
        price: '2,500',
        forWho: 'ለአንድ ካፌ ወይም ለትንሽ ምግብ ቤት።',
        features: [
          'የQR ሜኑ ለደንበኛ',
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
        forWho: 'ኩሽና ላለው ሙሉ ምግብ ቤት።',
        features: [
          'የኩሽና ስክሪን',
          'ለኩሽና ሠራተኛ አካውንት',
          'ጠረጴዛ መመደብ',
          'የዘገዩ ኦርደሮችን ማሳወቅ',
        ],
        users: '12',
        tables: '40',
      },
      {
        name: 'Enterprise',
        price: '14,900',
        forWho: 'በአንድ አካውንት ለሚተዳደሩ ብዙ ምግብ ቤቶች።',
        features: [
          'ብዙ ምግብ ቤት በአንድ አካውንት',
          'ያለ ገደብ ተጠቃሚ',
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
    body: 'አካውንት ይክፈቱ፣ ሜኑዎንና ጠረጴዛዎችዎን ያስገቡ፣ ሠራተኞችዎን ይመዝግቡ።',
    primary: 'አሁን ይጀምሩ',
    emailLabel: 'ወይም ሰው ያናግሩ',
    email: 'info@easymaz.com',
    subject: 'ኢዚማዝ ለምግብ ቤቴ',
  },
  footer: {
    rights: '© 2026 ኢዚማዝ። ለኢትዮጵያ ምግብ ቤቶችና ካፌዎች የተሠራ ካሽ ሬጅስተር።',
    compliance: 'ደረሰኞቹ መመሪያ ቁጥር 1142/2026ን ያከብራሉ።',
  },
};

export default am;
