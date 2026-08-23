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
    body: 'ደብተርና የገንዘብ ሳጥን ኦርደር መያዝ ይችላሉ። መመሪያ ቁጥር 1142/2026ን የሚያሟላ ደረሰኝ ማተም፣ ኦርደሩን ኩሽና ማድረስ፣ ሽያጩን ወደ ገቢዎች መመዝገብ ግን አይችሉም። ኢዚማዝ ሦስቱንም በምግብ ቤትዎ ውስጥ ባለ ማሽን ላይ ይሠራል፤ መስመሩ ሲመለስም ሽያጩን ራሱ ይመዘግባል። ካርድና የሞባይል ክፍያ ኔትወርክ ይፈልጋሉ፤ ከዚያ ውጪ ያለው ግን አይፈልግም።',
    primary: 'አሁን ይጀምሩ',
    secondary: 'ዋጋውን ይዩ',
    posAlt: 'የኢዚማዝ POS ሲስተም፦ የመነካካት ስክሪን፣ ደረሰኝ ማተሚያ፣ ባርኮድ ስካነርና የገንዘብ ሳጥን',
    facts: [
      'መመሪያ ቁጥር 1142/2026ን የሚያሟላ ደረሰኝ',
      'በእጅ ተጽፎ ጠዋት እንደገና የሚገባ ሂሳብ የለም',
      'ለሠራተኛዎም ለደንበኛዎም በአማርኛና በእንግሊዝኛ',
    ],
  },
  offline: {
    eyebrow: 'ኔትወርክ ሲጠፋ',
    title: 'ኔትወርክ መጥፋቱ እስከ በሩ ነው፤ ወደ ሳሎን አይገባም።',
    body: 'ማሽኑ ሕንፃው ውስጥ ነው። በሚቀጥሉት ስልሳ ሰከንዶች ሠራተኛዎ የሚሠራው ሥራ ሁሉ እርስዎ በማይቆጣጠሩት መስመር ላይ አይመሠረትም።',
    items: [
      {
        title: 'ማንም ኦርደር እየጠበቀ አይቀርም',
        body: 'አስተናጋጅ ከካሽ ሬጅስተሩ፣ ደንበኛው ከስልኩ ኦርደር ይልካሉ፤ ሁለቱም በራስዎ ዋይፋይ ኩሽና ስክሪን ላይ ይደርሳሉ። አገልግሎቱ በተለመደው ፍጥነት ይቀጥላል።',
        state: 'local',
      },
      {
        title: 'ደንበኛው ደረሰኙን ይዞ ይወጣል',
        body: 'እያንዳንዱ ሽያጭ የግብር ከፋይ መረጃዎን የያዘ ደረሰኝ ወዲያውኑ ያገኛል። ማንም እንዲጠብቅ ወይም “ነገ ተመልሰው ይምጡ” አይባልም።',
        state: 'local',
      },
      {
        title: 'ሳጥኑ መሙላቱን ይቀጥላል',
        body: 'ጥሬ ገንዘብ እንደተለመደው ተቀብለው ከኦርደሩ ጋር ይመዘገባል። በቻፓ የሚሠሩ የካርድና የሞባይል ክፍያዎች ኔትወርክ ይፈልጋሉ፤ እነሱ ይጠብቃሉ — ምሽቱ ግን አይጠብቅም።',
        state: 'local',
      },
      {
        title: 'የነገው ሒሳብ ከዛሬ ልክ ነው',
        body: 'ኔትወርክ በሌለበት የተሸጠው ሁሉ ማሽኑ ላይ ነው፤ ደብተር ላይ አይደለም። መስመሩ ሲመለስ ራሱ ወደ ገቢዎች ይመዘገባል፤ ማንም እንደገና አይተይብም።',
        state: 'queue',
      },
    ],
  },
  how: {
    eyebrow: 'ኦርደር እንዴት ይንቀሳቀሳል',
    title: 'አራት ደረጃ፤ አንድ ኦርደር።',
    body: 'ደንበኛው በስልኩ ይጀምረው በአስተናጋጅ ይሰጠው — ኦርደሩ አንድ ነው፤ ሁለት ቦታ አይጻፍም።',
    steps: [
      {
        label: 'ስካን',
        body: 'ደንበኛው ጠረጴዛው ላይ ያለውን QR ኮድ ስካን ያደርጋል፤ ሜኑውን በስልኩ በአማርኛ ወይም በእንግሊዝኛ ያያል።',
      },
      {
        label: 'ኦርደር',
        body: 'ከስልኩ አዞ ይከፍላል፤ ወይም አስተናጋጅዎ ካሽ ሬጅስተሩ ላይ ይይዝለታል። ሁለቱም ወደ አንድ ማሽን ይገባሉ።',
      },
      {
        label: 'ኩሽና',
        body: 'ኦርደሩ ኩሽና ውስጥ ባለው ስክሪን ላይ ይታያል፤ የዘገየ ካለ ወዲያውኑ ይታወቃል።',
      },
      {
        label: 'ደረሰኝ',
        body: 'ደረሰኙ የግብር ከፋይ መረጃዎን ይዞ ይወጣል፤ ጠረጴዛውም ለሚቀጥለው ደንበኛ ይዘጋጃል።',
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
    body: 'እያንዳንዱ ሠራተኛ የሚሠራበትን ክፍል ብቻ አይቶ ይገባል፤ ከዚያ ውጪ ማየትም መንካትም አይችልም።',
    items: [
      {
        name: 'ባለቤት',
        body: 'የቀኑን ሽያጭ ከየትም ሆነው ያያሉ፤ ሜኑና ዋጋ ያስተካክላሉ፤ ሠራተኛ ይጨምራሉ ወይም ያነሳሉ።',
      },
      { name: 'ካሸር', body: 'ገንዘብ ይቀበላል፤ ደረሰኝ ያወጣል፤ ቀኑ ሲያልቅ ሒሳብ ይዘጋል።' },
      { name: 'አስተናጋጅ', body: 'ጠረጴዛ ላይ ኦርደር ይይዛል፤ ወደ ኩሽና ይልካል።' },
      { name: 'ኩሽና', body: 'የኩሽናውን ስክሪን ይሠራል፤ ያለቀውን ምግብ ዝግጁ ብሎ ያመለክታል።' },
    ],
    language: {
      title: 'አማርኛ ኋላ የተጨመረ ትርጉም አይደለም።',
      body: 'የደንበኛው ሜኑ፣ ካሽ ሬጅስተሩ፣ ደረሰኙም ሪፖርቱም በአማርኛ አሉ። አንዱ ሠራተኛ በአማርኛ፣ ሌላው በእንግሊዝኛ — እያንዳንዱ የሚመቸውን ይመርጣል።',
    },
  },
  plans: {
    eyebrow: 'ዋጋ',
    title: 'በወር፣ በብር። የተደበቀ ክፍያ የለም።',
    body: 'ክፍያው ለ3፣ ለ6 ወይም ለ12 ወር በአንድ ጊዜ ይፈጸማል።',
    perMonth: 'በወር',
    currency: 'ብር',
    includesLabel: 'በ{{plan}} ያለው ሁሉ፣ ተጨማሪ',
    limitUsers: 'ተጠቃሚ',
    limitTables: 'ጠረጴዛ',
    popular: 'አብዛኛው ምግብ ቤት የሚመርጠው',
    choose: 'ስለ {{plan}} ይጠይቁ',
    proOnly: 'Professional',
    footnote: 'ሁሉም ጥቅሎች ለ3፣ ለ6 ወይም ለ12 ወር በቅድሚያ ይከፈላሉ።',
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
    body: 'አካውንት ይክፈቱ፣ ሜኑዎንና ጠረጴዛዎችዎን ያስገቡ፣ ሠራተኞችዎን ይመዝግቡ። አንድ ሰው አብሮዎት እንዲሠራ ከፈለጉ፣ ወይም ለሳሎንዎ ምን ማሽን እንደሚያስፈልግ ማወቅ ከፈለጉ — ይጻፉልን።',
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
