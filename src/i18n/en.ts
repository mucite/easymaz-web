/**
 * English copy. This file is the source of truth for the page's shape: src/i18n/am.ts is typed
 * against it, so a missing Amharic string is a build error.
 *
 * Rules for this file:
 *  - No figure from the price list is typed here. Use a placeholder such as {$licence}; see
 *    `tokens()` in src/pricing.ts for the list. They are filled in at build from prices.json.
 *  - No em dashes or en dashes in visible text. Sentence case. Short plain sentences.
 *  - Easymaz is not a sales register and never says it is. It takes orders, runs the kitchen
 *    and keeps the table's bill. The restaurant's own register issues the receipt.
 */
const en = {
  meta: {
    langName: 'English',
    langShort: 'EN',
    title: 'Restaurant order and kitchen system in Ethiopia | Easymaz',
    description:
      'Easymaz records every order at the table, under the name of whoever took it, prints the kitchen ticket and keeps the table’s bill. At closing your total sits beside what your register rang. Bought, not rented.',
  },
  nav: {
    reports: 'Reports',
    how: 'How it works',
    compliance: 'Your register',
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
    language: 'Language',
  },
  hero: {
    eyebrow: 'Orders, kitchen and tables for cafés and restaurants in Ethiopia',
    title: 'Every order on record, before the money moves.',
    points: ['See who took every order.', 'The kitchen cooks from a ticket, never a shout.', 'At closing, your total beside what your register rang.', 'Yours to keep. No rent.'],
    primary: 'Ask for a call',
    secondary: 'See prices',
    tour: 'How it works',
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
    title: 'Four steps, one order on record.',
    steps: [
      { label: 'Order', body: 'The waiter takes the order at the table, under their own name.' },
      { label: 'Kitchen', body: 'It prints in the kitchen and at the bar. Nothing is made without a ticket.' },
      { label: 'Bill', body: 'The table’s bill adds up as it goes. Combine it or split it at the end.' },
      { label: 'Closing', body: 'You ring the sale on your own register as you do today. Easymaz shows both totals side by side.' },
    ],
  },
  compliance: {
    eyebrow: 'Directive 1142/2026',
    guideLink: 'Read the guide to Directive 1142/2026',
    title: 'Your receipts stay where they are.',
    lede: 'Easymaz does not issue receipts. You keep the register you have, and Easymaz gives you a second record to check it against.',
    /** Empty on purpose: nothing renders until a real date or fine is known. Never guess. */
    deadline: '',
    deadlineLine: 'Compliant receipts are required from {{deadline}}.',
    penalty: '',
    penaltyLine: 'A non-compliant receipt carries a penalty of {{penalty}}.',
    facts: [
      {
        title: 'Your register still issues the receipt',
        body: 'It prints the legal receipt exactly as it does today. Easymaz prints the table’s bill, marked clearly as not a fiscal document.',
      },
      {
        title: 'A second record, kept apart',
        body: 'Every order is recorded at the table, before the cashier rings it. At closing you see both totals and any difference between them.',
      },
      {
        title: 'VAT shown only when you are registered',
        body: 'With a VAT number, {$vatRate} VAT is broken out on every bill. Without one, none is shown.',
      },
    ],
  },
  plans: {
    eyebrow: 'Pricing',
    title: 'You buy it. You own it.',
    body: 'A licence for each premises, the mini PC it runs on, and support if you want it.',
    link: 'See every price and work out yours',
    vatNote: 'The price is the price. Easymaz is not registered for VAT, so nothing is added to these figures.',
    currency: 'ETB',
    perPremises: 'per premises',
  },
  support: {
    label: 'Support',
    fallbackPhone: '0987-510240',
    fallbackHours: 'Monday to Saturday, 8:30 to 18:30',
    fallbackHoursCritical: 'If Easymaz stops working: every day, 8:00 to 22:00',
    answerWithin: 'A fault reported by phone is answered within two hours.',
  },
  /**
   * The status page.
   *
   * <p>Article 14(1)(e)'s field visit looks on the supplier's own website for a page indicating
   * uptime, scheduled maintenance or known issues. Two of those three are published here; the
   * third is refused in writing, and the refusal is the honest part.
   */
  status: {
    title: 'Service status',
    description:
      'Whether Easymaz is working, what maintenance is planned, and what is known to be broken.',
    heading: 'Service status',
    lede: 'What we know about our own service, published as we know it.',
    checking: 'Checking…',
    checkedAt: 'Checked',
    states: {
      OPERATIONAL: 'No known problems',
      DEGRADED: 'Working, but not as it should',
      DOWN: 'Not working',
    },
    unreachable:
      'This page could not reach the status service. That is itself worth knowing — but the telephone below is answered either way.',
    noticesTitle: 'Known issues and planned work',
    noticesNone: 'Nothing open. When something is wrong we put it here, with the time it started.',
    kinds: { INCIDENT: 'Known issue', MAINTENANCE: 'Planned work' },
    severities: { MINOR: 'Working, but not as it should', MAJOR: 'Not working' },
    started: 'Started',
    until: 'Until',
    ongoing: 'Still open',
    maintenanceTitle: 'The nightly window',
    maintenanceBody:
      'Updates install only between {from} and {to}, your own local time. A restart interrupts the till for about thirty seconds, which is why it happens then and not during service.',
    uptimeTitle: 'Why there is no uptime percentage here',
    uptimeBody:
      'Easymaz runs on a machine in your building, on your electricity and your network. A percentage covering those would be a figure about somebody else\'s premises, so we do not publish one. What we publish is what we control: whether our own service is answering, what we have planned, and what we know is broken. Your till keeps taking orders and recording sales with the internet down — that is not an outage of the register.',
    supportTitle: 'If something is wrong and it is not here',
    supportBody: 'Ring us. A fault reported by telephone is answered within two hours.',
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
    title: 'Easymaz price in Ethiopia',
    description:
      'Easymaz price in Ethiopia: Core {$core}, bought not rented, no VAT added, every line itemised. Print the price list or save it as a PDF.',
    lede: 'Pay once and Easymaz is yours. Easymaz is not registered for VAT, so the figure you see is the figure you pay.',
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
        printer: 'Thermal printer, 80 mm',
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
        forWho: 'Already have a thermal printer, cash drawer and UPS? Take Core.',
        priceNote: 'Licence and mini PC, paid once',
        we: ['Easymaz licence, yours for good', 'Mini PC with Easymaz set up', 'Installation and test'],
        you: ['POS terminal, 15-inch', 'Thermal printer, 80 mm ESC/POS', 'Cash drawer, plugs into the printer', 'UPS'],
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
    tableHead: { item: 'What', price: 'Price', note: 'Terms' },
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
      title: 'Easymaz price list, Ethiopia',
      description: 'The Easymaz price list for Ethiopia, every line itemised, no VAT added. Print it or save it as a PDF.',
      issued: 'Prices as of',
      contact: 'Call or write',
      print: 'Print or save as PDF',
      back: 'Back to pricing',
      net: 'Net',
      vat: 'VAT',
      total: 'Price',
    },
  },
  qrMenu: {
    eyebrow: 'QR menu',
    title: 'A QR menu that takes the order',
    description:
      'A code on every table, the menu in Amharic and English, the order straight to the kitchen. Part of Easymaz, not a separate bill.',
    lede: 'Diners scan the code on the table, order in Amharic or English, and the order goes straight to the kitchen. Included, not a separate bill.',
    flowLabel: 'From the table to the kitchen',
    flow: [
      { name: 'Scan', body: 'The code on the table opens the menu in the phone’s browser.' },
      { name: 'Order', body: 'The diner picks dishes in Amharic or English and sends the order.' },
      { name: 'Kitchen', body: 'It prints in the kitchen and joins the table’s bill, ready to settle.' },
    ],
    howLink: 'How an order moves, step by step',
    photoLabel: 'Your menu, from a photograph',
    photoBody:
      'Photograph the paper menu and Easymaz reads in the categories, items and prices, in Amharic and English. No typing.',
    notLabel: 'A menu is not a sales register, and neither is this',
    notBody:
      'A digital menu shows what you sell. A sales register records the sale and prints your tax details on the receipt, as Directive 1142/2026 requires. Easymaz takes the order and keeps the bill; your own register issues the receipt.',
    notLink: 'Read why a QR menu is not a sales register',
    faqLabel: 'What diners and owners ask',
    faq: [
      { q: 'Does the diner need to install anything?', a: 'No. The menu opens in the phone’s browser from the code on the table.' },
      { q: 'Is the menu in Amharic?', a: 'Amharic and English. The diner chooses; you keep one menu.' },
    ],
    fromHome: 'Diners can also order from a QR code on the table',
  },
  register: {
    eyebrow: 'What arrives',
    navLabel: 'The system',
    // The supplier query, not the price one: the price guide answers "price", and two pages
    // competing for one query split the ranking between them.
    title: 'Restaurant order and kitchen system, supplied in Ethiopia',
    description:
      'Easymaz supplies, installs and supports the order, kitchen and table system in Addis Ababa. Every order is recorded under the person who took it, and the day’s total sits beside what your own register rang.',
    lede: 'Five pieces on your counter, installed and tested with you: what arrives, who sees what, and what it does the evening the power goes.',
    arrivesNote: 'Mini PC: Intel N100 or N150, 16GB, 512GB NVMe, 2.5GbE.',
    rolesLabel: 'What each person sees',
    roles: [
      { name: 'Owner', body: 'Reports, the menu, prices and staff accounts.' },
      { name: 'Cashier', body: 'Settles the table’s bill, records what was paid, closes the day.' },
      { name: 'Waiter', body: 'Takes orders at the table and sees which seats are free.' },
      { name: 'Kitchen', body: 'Works the kitchen screen and marks orders ready.' },
    ],
    rolesNote: 'Nobody shares a login, so nobody shares the blame.',
    printsLink: 'What the table’s bill carries',
    outageLabel: 'The evening the power goes',
    outage: [
      'With a UPS on the counter, it keeps taking orders through a power cut.',
      'Orders taken during an outage are on the system when the power returns, so nothing is reconstructed from memory.',
    ],
    faqLabel: 'What owners ask',
    faq: [
      {
        q: 'Is Easymaz a machine or software?',
        a: 'Both, bought separately. The licence is permanent. The mini PC has a list price; the rest of the equipment, with Turnkey, is quoted on the day.',
      },
      {
        q: 'Does it work without the internet?',
        a: 'Yes. Orders are recorded in the restaurant, not in the cloud, so it keeps taking orders and printing kitchen tickets.',
      },
    ],
    priceLink: 'What it costs',
    guideLink: 'What a restaurant system costs, compared',
    menuLink: 'The QR menu it comes with',
    fromHome: 'What arrives, and what each person sees',
  },
  venues: {
    eyebrow: 'By the room',
    faqLabel: 'What owners ask',
    otherLabel: 'Other rooms',
    registerLink: 'What arrives, and what each person sees',
    priceLink: 'What it costs',
    fromRegister: 'What it looks like in your room',
    fromRegisterNote:
      'A bar, a hotel and a counter buy this for three different reasons. Each has a page that says which one, and what Easymaz does not do there.',
  },
  addis: {
    eyebrow: 'Addis Ababa',
    navLabel: 'Addis Ababa',
    title: 'Restaurant order system installed in Addis Ababa',
    description:
      'Orders, kitchen and table bills, installed at your restaurant in Addis Ababa: we survey, install, test with you and come back when it breaks.',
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
    ctaBody: 'Easymaz takes the orders, runs the kitchen and keeps the bill, in Amharic and English. Your own register issues the receipt.',
    ctaLink: 'See what it does',
  },
  faq: {
    eyebrow: 'Questions',
    title: 'What a restaurant asks first.',
    items: [
      {
        q: 'What does Easymaz do?',
        a: 'It runs the floor of a café or restaurant in Ethiopia. It takes the order at the table or from a QR code, prints in the kitchen, keeps the table’s bill, records what was paid and reports who took what. It does not issue receipts: your own register does that.',
      },
      {
        q: 'Does Easymaz issue receipts under Directive 1142/2026?',
        a: 'No. Easymaz is not an accredited sales register system and does not issue receipts. You keep issuing them on the register you have. The bill Easymaz prints is marked as not a fiscal document. Accreditation is being pursued; until it is granted nothing changes for your receipts.',
      },
      {
        q: 'Which payments does Easymaz support?',
        a: 'Cash, and Chapa for cards and mobile money.',
      },
      {
        q: 'Is Easymaz available in Amharic?',
        a: 'Yes. The menu, the order screens and the reports are in Amharic and English. Slip printers have no Amharic letters, so a printed bill spells Amharic item names in Latin letters.',
      },
      {
        q: 'How much does a restaurant POS cost in Ethiopia?',
        a: 'Easymaz Core is {$core} for the licence and mini PC. Turnkey is the same licence, {$licence}, plus equipment and installation quoted on the day. No VAT is added: Easymaz is not registered for it.',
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
    rights: '© 2026 Easymaz. Orders, kitchen and tables for cafés and restaurants in Ethiopia.',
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
