/**
 * English copy. This file is the source of truth for the page's shape: src/i18n/am.ts is typed
 * against it, so a missing Amharic string is a build error.
 *
 * Rules for this file:
 *  - No figure from the price list is typed here. Use a placeholder such as {$licence}; see
 *    `tokens()` in src/pricing.ts for the list. They are filled in at build from prices.json.
 *  - No em dashes or en dashes in visible text. Sentence case. Short plain sentences.
 *  - It is a "sales register", never a "till".
 */
const en = {
  meta: {
    langName: 'English',
    langShort: 'EN',
    title: 'Restaurant POS and Cash Register in Ethiopia | Easymaz',
    description:
      'Cash register for cafés and restaurants in Ethiopia. Shows who took every birr, prints your TIN, VAT, FS and MRC on receipts, keeps selling when the internet drops. Bought, not rented. Directive 1142/2026 registration built in for when the Ministry opens it.',
  },
  nav: {
    reports: 'Reports',
    how: 'How it works',
    compliance: 'Receipts',
    plans: 'Pricing',
    contact: 'Call us',
    /** The one primary action, everywhere: the callback form. */
    cta: 'Ask for a call',
    signIn: 'Owner sign in',
    menuLabel: 'Open the menu',
    closeLabel: 'Close the menu',
    navLabel: 'Main',
    skip: 'Skip to main content',
  },
  chrome: {
    toDark: 'Use the dark theme',
    toLight: 'Use the light theme',
    language: 'Language',
  },
  hero: {
    eyebrow: 'Sales register for cafés and restaurants in Ethiopia',
    title: 'Every birr counted. Every receipt on record.',
    points: ['See who took the money.', 'Your TIN, VAT, FS and MRC on every receipt.', 'Sells on when the internet drops.', 'Yours to keep. No rent.'],
    primary: 'Ask for a call',
    secondary: 'See prices',
    tour: 'How it works',
    /** The product beside the headline: the phone switches between three diner screens. */
    stage: { label: 'Show on the phone', menu: 'Menu', order: 'Order', receipt: 'Receipt', live: 'Order 042 sent to the kitchen' },
  },
  reports: {
    eyebrow: 'At closing time',
    title: 'Know who took what, before you go home.',
    body: 'Every sale is recorded under the person who rang it. The day’s figures are ready when you are.',
    items: [
      {
        title: 'Per waiter, per cashier',
        body: 'Orders taken, cash taken, mobile payment taken, and what is still owed.',
      },
      {
        title: 'What sold, and when',
        body: 'Top items, your busiest hours and the average order.',
      },
      {
        title: 'Every order carries its payment',
        body: 'Paid or unpaid, cash or mobile. On the order, not in somebody’s memory.',
      },
      {
        title: 'Nothing left to add up',
        body: 'Any period up to a year, to Excel, with your TIN on the sheet.',
      },
    ],
  },
  how: {
    eyebrow: 'How an order moves',
    title: 'Four steps, one order.',
    steps: [
      { label: 'Scan', body: 'A diner scans the code on the table and reads the menu in Amharic or English.' },
      { label: 'Order', body: 'They send it themselves, or a waiter takes the order on the sales register.' },
      { label: 'Kitchen', body: 'It prints in the kitchen and at the bar, and the board shows what is still to make.' },
      { label: 'Receipt', body: 'The cashier settles it in cash or by mobile money, and the receipt prints.' },
    ],
    shots: {
      note: 'A receipt Easymaz printed. The café on it is our demonstration restaurant.',
      receiptAlt:
        'The receipt for table 7: TIN, VAT number, FS number and MRC, dated in the Ethiopian calendar, cashier Abebe, waiter Hanna, 621.00 ETB paid in cash.',
    },
  },
  compliance: {
    eyebrow: 'Directive 1142/2026',
    guideLink: 'Read the guide to Directive 1142/2026',
    title: 'Built for Directive 1142/2026, not patched for it.',
    lede: 'The receipt is now a legal document. The responsibility is yours, not your software’s.',
    /** Empty on purpose: nothing renders until a real date or fine is known. Never guess. */
    deadline: '',
    deadlineLine: 'Compliant receipts are required from {{deadline}}.',
    penalty: '',
    penaltyLine: 'A non-compliant receipt carries a penalty of {{penalty}}.',
    facts: [
      {
        title: 'Your details on every receipt',
        body: 'TIN, VAT number, FS and MRC on the slip and the diner’s phone, in the Ethiopian calendar.',
      },
      {
        title: 'A record an inspector can read',
        body: 'Every receipt, cancellation and refund is logged and can be exported.',
      },
      {
        title: 'VAT only when you are registered',
        body: 'With a VAT number, {$vatRate} VAT is shown on every bill. Without one, none is charged.',
      },
    ],
  },
  plans: {
    eyebrow: 'Pricing',
    title: 'You buy it. You own it.',
    body: 'A licence for each premises, the mini PC it runs on, and support if you want it.',
    link: 'See every price and work out yours',
    vatNote: 'Every price includes {$vatRate} VAT. The net price and the VAT are shown under each total.',
    currency: 'ETB',
    perPremises: 'per premises',
  },
  support: {
    label: 'Support',
    fallbackPhone: '0712-689272',
    fallbackHours: 'Monday to Saturday, 8:30 to 18:30',
    fallbackHoursCritical: 'If Easymaz stops working: every day, 8:00 to 22:00',
    answerWithin: 'A fault reported by phone is answered within two hours.',
  },
  contact: {
    eyebrow: 'Next step',
    title: 'Tell us where your restaurant is.',
    body: 'We survey, install and support in person, so the first question is where you are. Leave a number and we will call you back with the price for your shop.',
    emailLabel: 'Or write to us',
    email: 'info@easymaz.app',
    subject: 'Easymaz for my restaurant',
  },
  callback: {
    title: 'Ask us to call you',
    body: 'Leave a name and a number. We call Monday to Saturday, 8:30 to 18:30.',
    name: 'Full name',
    phone: 'Phone number',
    plan: 'About',
    planAny: 'Not sure yet',
    submit: 'Ask for a call',
    sending: 'Sending…',
    done: 'Got it. We will call you on {{phone}}, Monday to Saturday between 8:30 and 18:30.',
    failed: 'That did not send. Call or write to us instead:',
    errName: 'Please enter your name.',
    errPhone: 'Enter a phone number like 0912 345 678.',
  },
  pricing: {
    eyebrow: 'Pricing',
    title: 'Easymaz cash register price in Ethiopia',
    description:
      'Cash register price in Ethiopia: Core from {$core} with VAT, bought not rented. Turnkey equipment quoted on the day.',
    lede: 'Pay once and Easymaz is yours. Every price includes VAT, with the net price and VAT underneath.',
    supportNote: 'Phone help every day, 8:00 to 22:00. Paid 3, 6 or 12 months up front at the same monthly rate.',
    setup: {
      label: 'What goes on your counter',
      legend: 'Core brings the mini PC. Turnkey brings everything drawn here.',
      both: 'In Core and Turnkey',
      turnkeyOnly: 'In Turnkey, or your own',
      pick: 'Show what each package brings',
      we: 'We bring it',
      you: 'You bring it',
      items: {
        terminal: 'POS terminal, 15-inch',
        minipc: 'Mini PC, runs Easymaz',
        drawer: 'Cash drawer',
        printer: 'Receipt printer, 80 mm',
        ups: 'UPS, backup power',
      },
    },
    packagesLabel: 'What each package includes',
    packagesWeLabel: 'We provide',
    packagesYouLabel: 'You provide',
    packagesPayLabel: 'Payment',
    packages: [
      {
        name: 'Core',
        forWho: 'Already have a receipt printer, cash drawer and UPS? Take Core.',
        priceNote: 'Licence and mini PC, paid once',
        we: ['Easymaz licence, yours for good', 'Mini PC with Easymaz set up', 'Installation and test'],
        you: ['POS terminal, 15-inch', 'Receipt printer, 80 mm ESC/POS', 'Cash drawer, plugs into the printer', 'UPS'],
      },
      {
        name: 'Turnkey',
        forWho: 'Starting from nothing? We bring and install everything.',
        priceNote: 'Licence once. Equipment quoted on the day',
        we: ['Easymaz licence, yours for good', 'Mini PC and all the equipment above', 'Room survey, installation and test'],
        you: ['Nothing but the counter'],
      },
    ],
    tableLabel: 'Prices',
    tableHead: { item: 'What', price: 'Price with VAT', note: 'Terms' },
    /** `k` names the price list item a row shows; rows without one print `price` as written. */
    /** `k` names the price list item; an item without one is quoted on the day. */
    buyLabel: 'Buy once',
    buy: [
      { k: 'LICENCE', icon: 'licence', item: 'Licence', note: 'Per premises, yours for good' },
      { k: 'MINI_PC', icon: 'minipc', item: 'Mini PC', note: 'Core. Price held until {$miniPcValidUntil}' },
      { k: '', icon: 'install', item: 'Installation', note: 'Core' },
      { k: '', icon: 'equipment', item: 'Equipment and installation', note: 'Turnkey' },
    ],
    quoted: 'Quoted on the day',
    firstPayment: 'First payment with Core',
    firstPaymentNote: 'Licence and mini PC, plus installation quoted on the day',
    supportLabel: 'Optional support, a month',
    support: [
      { k: 'SUPPORT_PROFESSIONAL', plan: 'professional', icon: 'headset', item: 'Professional', note: 'For one premises' },
      { k: 'SUPPORT_ENTERPRISE', plan: 'enterprise', icon: 'chain', item: 'Enterprise', note: 'Per premises, {$enterpriseMin} or more' },
    ],
    updates: 'Updates: free for as long as you have Easymaz.',
    faqLabel: 'Questions',
    faq: [
      {
        q: 'What is the licence?',
        a: 'Your right to use Easymaz at one premises. You pay once and it is yours for good.',
      },
      {
        q: 'Do I pay again to renew the licence or get updates?',
        a: 'No. There is no renewal fee. Tax Authority changes, security and bug fixes are free for as long as you have Easymaz, with or without support. New features may come later at a one-off price, which you can decline.',
      },
      {
        q: 'What if I stop paying for support?',
        a: 'Easymaz keeps working. Support is phone and on-site help, not the software.',
      },
      {
        q: 'Can I pay in parts?',
        a: 'No. The licence is paid once, in full, at signing, under both Core and Turnkey. Equipment is always paid before we order it.',
      },
      {
        q: 'What if my printer is not supported?',
        a: 'We check it before we quote. Easymaz prints to 80 mm ESC/POS printers over USB or Ethernet, and the drawer opens through the printer. If yours will not work, we quote a supported one.',
      },
    ],
    calculator: {
      title: 'Work out your price',
      lede: 'Choose how many premises and the support term. The plan follows the number of premises.',
      premises: 'Premises',
      premisesHint: 'Each premises has its own licence.',
      fewer: 'One fewer premises',
      more: 'One more premises',
      plan: 'Support plan',
      professional: 'Professional',
      enterprise: 'Enterprise',
      enterpriseNeeds: 'From {$enterpriseMin} premises',
      professionalOnly: 'For one premises',
      term: 'Support term',
      months: 'months',
      miniPc: 'Mini PC from us',
      yes: 'Yes, one per premises',
      no: 'No',
      miniPcHint: 'Without it, the equipment is quoted on the day.',
      dayOne: 'Paid on day one',
      dayOneNote: 'Licences, mini PCs and the first support term',
      monthly: 'Support works out at',
      monthlyNote: 'a month, paid as one term up front',
      firstYear: 'First year in total',
      firstYearNote: 'Licences, mini PCs and 12 months of support',
      install: 'Installation is quoted on the day, after we see the room.',
      cta: 'Ask for this quote',
    },
    sheet: {
      link: 'Printable price list',
      title: 'Easymaz cash register price list, Ethiopia',
      description: 'The Easymaz price list for Ethiopia, every price with VAT and its net and VAT parts. Print it or save it as a PDF.',
      issued: 'Prices as of',
      contact: 'Call or write',
      print: 'Print or save as PDF',
      back: 'Back to pricing',
      net: 'Net',
      vat: 'VAT',
      total: 'With VAT',
    },
  },
  qrMenu: {
    eyebrow: 'QR menu',
    title: 'A QR menu that takes the order',
    description:
      'A code on every table, the menu in Amharic and English, the order straight to the kitchen and the sales register. Part of the sales register, not a separate bill.',
    lede: 'Diners scan the code on the table, order in Amharic or English, and the order goes straight to the kitchen and the sales register. Included, not a separate bill.',
    shotsLabel: 'What the diner holds',
    shotsNote: 'Easymaz in use. The café on these screens is our demonstration restaurant.',
    menuAlt: 'The QR menu on a phone: categories and dishes with prices, in the language the diner chose.',
    orderAlt: 'An order on a phone: two shiro and a coffee for table 7, with the total before it is sent.',
    receiptAlt: 'The receipt for table 7: TIN, VAT, FS and MRC at the top, total 621.00.',
    kitchenAlt: 'The kitchen board: the order for table 7 on a ticket, with what is still to make beside it.',
    kitchenLabel: 'Where the order goes',
    howLink: 'How an order moves, step by step',
    photoLabel: 'Your menu, from a photograph',
    photoBody:
      'Photograph the paper menu and Easymaz reads in the categories, items and prices, in Amharic and English. No typing.',
    notLabel: 'A menu is not a sales register',
    notBody:
      'A digital menu shows what you sell. A sales register records the sale and prints your tax details on the receipt, as Directive 1142/2026 requires.',
    notLink: 'Read why a QR menu is not a sales register',
    faqLabel: 'What diners and owners ask',
    faq: [
      { q: 'Does the diner need to install anything?', a: 'No. The menu opens in the phone’s browser from the code on the table.' },
      { q: 'Is the menu in Amharic?', a: 'Amharic and English. The diner chooses; you keep one menu.' },
    ],
    fromHome: 'What the QR menu does',
  },
  register: {
    eyebrow: 'The sales register',
    navLabel: 'Sales register',
    title: 'Cash register machine in Ethiopia: what arrives',
    description:
      'Cash register machine for restaurants in Ethiopia: prints TIN, VAT, FS and MRC on every receipt, records each sale by cashier. Installed in Addis Ababa.',
    lede: 'Five pieces on your counter, installed and tested with you: what arrives, who sees what, and what it does the evening the power goes.',
    arrivesNote: 'Mini PC: Intel N100 or N150, 16GB, 512GB NVMe, 2.5GbE.',
    rolesLabel: 'What each person sees',
    roles: [
      { name: 'Owner', body: 'Reports, the menu, prices and staff accounts.' },
      { name: 'Cashier', body: 'Takes payment, prints receipts, closes the sales register.' },
      { name: 'Waiter', body: 'Takes orders at the table and sees which seats are free.' },
      { name: 'Kitchen', body: 'Works the kitchen screen and marks orders ready.' },
    ],
    rolesNote: 'Nobody shares a login, so nobody shares the blame.',
    printsLink: 'What every receipt carries',
    outageLabel: 'The evening the power goes',
    outage: [
      'With a UPS on the counter, it keeps selling through a power cut.',
      'Paper invoices from an outage are entered later and tracked against the 72 hours the law allows.',
    ],
    faqLabel: 'What owners ask',
    faq: [
      {
        q: 'Is Easymaz a machine or software?',
        a: 'Both, bought separately. The licence is permanent. The mini PC has a list price; the rest of the equipment, with Turnkey, is quoted on the day.',
      },
      {
        q: 'Does it work without the internet?',
        a: 'Yes. Sales are recorded in the restaurant, not in the cloud, so it keeps taking orders and printing receipts.',
      },
    ],
    priceLink: 'What it costs',
    guideLink: 'Cash register machine prices, compared',
    menuLink: 'The QR menu it comes with',
    fromHome: 'What arrives, and what each person sees',
  },
  venues: {
    eyebrow: 'The sales register, by the room',
    faqLabel: 'What owners ask',
    otherLabel: 'Other rooms',
    registerLink: 'What arrives, and what each person sees',
    priceLink: 'What it costs',
    fromRegister: 'What it looks like in your room',
    fromRegisterNote:
      'A bar, a hotel and a counter buy this for three different reasons. Each has a page that says which one, and what the sales register does not do there.',
  },
  addis: {
    eyebrow: 'Addis Ababa',
    navLabel: 'Addis Ababa',
    title: 'Cash register installed in Addis Ababa',
    description:
      'Cash register for cash and mobile payment, installed at your restaurant in Addis Ababa: we survey, install, test with you and come back when it breaks.',
    lede: 'We come to your restaurant, measure the room, install and test with you, and come back when something breaks.',
    visitLabel: 'What happens, in order',
    visit: [
      'Tell us where you are and what you sell.',
      'We visit and look at the counter, the kitchen and the power.',
      'We quote the equipment on the day. The quote holds 30 days.',
      'We build your menu from a photo of the paper one, in Amharic and English.',
      'We install, test with you and set up an account for each person. One evening.',
    ],
    localLabel: 'What being in the city changes',
    local: [
      'No call-out fee inside Addis.',
      'If a fault needs a person, a person comes.',
    ],
    outsideLabel: 'Outside Addis',
    outside: 'We install outside the city too. Travel is quoted on top, and we tell you the cost before you commit.',
    faqLabel: 'What owners here ask',
    faq: [
      { q: 'Do you install in Addis yourselves, or through a reseller?', a: 'Ourselves. The same people survey, install and answer the phone.' },
      { q: 'How long does the installation take?', a: 'One evening for one restaurant, menu and staff accounts included.' },
    ],
    registerLink: 'What arrives, and what each person sees',
    priceLink: 'What it costs',
  },
  guides: {
    eyebrow: 'Guide',
    navLabel: 'Guides',
    updated: 'Updated',
    indexTitle: 'Guides to the rules a restaurant sells under',
    indexLede:
      'Plain explanations of the directives and duties that apply to a café or restaurant in Ethiopia, written from the instruments themselves.',
    related: 'The other guides',
    ctaLabel: 'Where this comes from',
    ctaBody: 'Easymaz is a sales register built for these rules rather than adapted to them, in Amharic and English.',
    ctaLink: 'See what it does',
  },
  faq: {
    eyebrow: 'Questions',
    title: 'What a restaurant asks first.',
    items: [
      {
        q: 'What does Easymaz do?',
        a: 'It is a sales register for cafés and restaurants in Ethiopia. It takes orders, prints in the kitchen, takes payment, prints the receipt and reports who took what.',
      },
      {
        q: 'Are Easymaz receipts compliant with Directive 1142/2026?',
        a: 'Not yet. The Ministry of Revenues has not published how receipts are registered in real time. Easymaz already prints your TIN, VAT number, FS and MRC and logs every sale; registration switches on when the rules are out.',
      },
      {
        q: 'Which payments does Easymaz support?',
        a: 'Cash, and Chapa for cards and mobile money.',
      },
      {
        q: 'Is Easymaz available in Amharic?',
        a: 'Yes. The menu, the sales register and the reports are in Amharic and English. Receipt printers have no Amharic letters, so the printed receipt spells Amharic item names in Latin letters.',
      },
      {
        q: 'How much does a restaurant POS cost in Ethiopia?',
        a: 'Easymaz Core is {$core} for the licence and mini PC. Turnkey is the same licence, {$licence}, plus equipment and installation quoted on the day. VAT included.',
      },
    ],
  },
  notFound: {
    code: '404',
    title: 'That page is not here.',
    body: 'The address may have changed, or it may never have existed. Everything this site publishes is below.',
    home: 'Home',
  },
  footer: {
    rights: '© 2026 Easymaz. Sales register for cafés and restaurants in Ethiopia.',
  },
} as const;

export default en;
export type Dictionary = typeof en;

/** Widen the literal types from `as const` so translations only have to match shape. */
type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : T extends object
      ? { -readonly [K in keyof T]: Widen<T[K]> }
      : T;

export type Resources = Widen<Dictionary>;
