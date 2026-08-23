/**
 * English copy. This file is the source of truth for the page's shape:
 * src/i18n/am.ts is typed against it, so a missing Amharic string is a build error.
 */
const en = {
  meta: {
    langName: 'English',
    langShort: 'EN',
    title: 'Easymaz — Restaurant POS System in Ethiopia That Works Offline',
    description:
      'Easymaz is a restaurant POS system for Ethiopia. QR code menu ordering, kitchen display, Chapa payments and Directive 1142/2026 receipts, all running on a box in your restaurant in Addis Ababa — so an outage never puts you back on paper.',
  },
  nav: {
    offline: 'Offline',
    how: 'How it works',
    compliance: 'Receipts & the law',
    plans: 'Plans',
    contact: 'Contact',
    /** The primary action everywhere. Leaves the site for the app. */
    getStarted: 'Get Started',
    menuLabel: 'Open the menu',
    closeLabel: 'Close the menu',
    skip: 'Skip to main content',
  },
  chrome: {
    toDark: 'Use the dark theme',
    toLight: 'Use the light theme',
    language: 'Language',
    productOf: 'Point of sale for restaurants and cafés in Ethiopia',
  },
  hero: {
    eyebrow: 'Restaurant POS · Addis Ababa, Ethiopia',
    /**
     * The proposition, and it took two wrong turns to find it.
     *
     * "Sell without the internet" was rejected, correctly: every restaurant in
     * Ethiopia has always been able to sell without the internet — a notebook, a
     * pen and a cash drawer. Selling offline is the status quo, so promising it
     * promises nothing. What a notebook cannot do is keep the operation *legal
     * and digital*: a receipt carrying the taxpayer's identifiers, the sale
     * registered with the Tax Authority, a ticket in the kitchen, books that
     * reconcile in the morning without anybody re-typing an evening.
     *
     * So the headline leads with the half paper cannot replicate, and names the
     * moment it matters. It is also deliberately in the same register as the
     * compliance headline ("'The line was down' is not a defence"), so the two
     * strongest lines on the page rhyme.
     *
     * The body then makes the comparison explicit — against paper, which is the
     * real alternative, and never against another product.
     */
    title: 'Stay legal when the line drops.',
    body: 'A notebook and a cash drawer can take the order. They can’t print a Directive 1142/2026 receipt, send the ticket to the kitchen, or register the sale with the Tax Authority. Easymaz does all three on a box inside your restaurant, and registers the sale the moment the line is back. Card and mobile money need the line; nothing else does.',
    primary: 'Get Started',
    secondary: 'See the plans',
    posAlt: 'The Easymaz point of sale: touchscreen terminal, receipt printer, barcode scanner and cash drawer',
    facts: [
      'Receipts that meet Directive 1142/2026',
      'No hand-written bills to re-key in the morning',
      'Amharic and English, for your staff and your diners',
    ],
  },
  offline: {
    eyebrow: 'When the line drops',
    title: 'An outage stops at your front door.',
    body: 'The box is in the building. Nothing your staff have to do in the next sixty seconds depends on a connection you don’t control.',
    items: [
      {
        title: 'Nobody waits for a ticket',
        body: 'Waiters send orders from the POS, diners send them from their phones, and both land on the kitchen screen over your own wifi. Service carries on at the speed it always does.',
        state: 'local',
      },
      {
        title: 'Diners leave with a receipt in hand',
        body: 'Every sale prints on the spot with the taxpayer’s identifiers on it. Nobody is asked to wait, and nobody is asked to come back tomorrow for it.',
        state: 'local',
      },
      {
        title: 'The drawer keeps filling',
        body: 'Cash is taken and recorded against the order as usual. Card and mobile money through Chapa need the line, so those wait — the rest of the evening does not.',
        state: 'local',
      },
      {
        title: 'Tomorrow’s books are already right',
        body: 'Everything sold during the outage is on the box, not on a notepad. When the line comes back the sales register with the Tax Authority on their own, with nobody re-typing anything.',
        state: 'queue',
      },
    ],
  },
  how: {
    eyebrow: 'How an order moves',
    title: 'Four steps, one order.',
    body: 'The same order, whether the diner starts it on their phone or a waiter takes it at the table.',
    steps: [
      {
        label: 'Scan',
        body: 'The diner scans the QR code on the table and reads the menu on their own phone, in Amharic or English.',
      },
      {
        label: 'Order',
        body: 'They order and pay from the phone, or a waiter takes the order on the POS. One order, one box.',
      },
      {
        label: 'Kitchen',
        body: 'The order lands on the kitchen display and orders that are running late are flagged.',
      },
      {
        label: 'Receipt',
        body: 'The receipt prints with the taxpayer’s identifiers, and the table is cleared for the next sitting.',
      },
    ],
  },
  compliance: {
    eyebrow: 'Directive 1142/2026',
    title: '“The line was down” is not a defence.',
    // One sentence of context and no more. The headline already makes the
    // argument; the three facts below are what gets skimmed. Everything that
    // used to sit between them restated one of the two.
    lede: 'Directive 1142/2026 makes the receipt a legal document, and the obligation is the restaurant’s — not its software’s.',

    /**
     * Two figures this section would be sharper with, and which we do not have.
     *
     * Both are empty, and while they are empty nothing is rendered in their
     * place: the sentences that used to stand in for them only repeated the
     * lede. Put a real value in either and the matching `*Line` appears above
     * the three facts. Do not guess — an invented enforcement date or fine in
     * a section about tax law is the one error that loses the deal, and a buyer
     * can check both in a minute.
     */
    deadline: '',
    deadlineLine: 'Compliant receipts are required from {{deadline}}.',
    penalty: '',
    penaltyLine: 'A non-compliant receipt carries a penalty of {{penalty}}.',

    facts: [
      {
        title: 'Identifiers on every sale',
        body: 'On the printed slip and on the diner’s phone, every time.',
      },
      {
        title: 'Outage sales still register',
        body: 'Held on the box, registered with the Tax Authority when the line returns.',
      },
      {
        title: 'Records where the law expects them',
        body: 'Each sale kept against the register that made it, in one record.',
      },
    ],

    askLabel: 'Before you sign with anyone',
    ask: 'Ask any other system what happens to an eight o’clock sale with the line down. If the answer is a hand-written bill, that gap is yours to explain — not theirs.',
  },
  roles: {
    eyebrow: 'Who is on the POS',
    title: 'Four roles, one restaurant.',
    body: 'Each person signs in to the part of the restaurant they work in, and sees nothing else.',
    items: [
      { name: 'Owner', body: 'Reads the reports, sets the menu and the prices, manages the users.' },
      { name: 'Cashier', body: 'Takes payment, prints receipts and closes the register at the end of the day.' },
      { name: 'Waiter', body: 'Takes orders at the table and sends them to the kitchen.' },
      { name: 'Kitchen', body: 'Works the kitchen display and marks orders ready.' },
    ],
    language: {
      title: 'አማርኛ is not a setting we added later.',
      body: 'The customer menu, the POS, the receipts and the reports are all in Amharic and English. Your staff and your diners each read the one they read best.',
    },
  },
  plans: {
    eyebrow: 'Plans',
    title: 'Priced per month in birr.',
    body: 'Subscriptions are billed for a term of 3, 6 or 12 months.',
    perMonth: 'per month',
    currency: 'ETB',
    includesLabel: 'Everything in {{plan}}, plus',
    limitUsers: 'users',
    limitTables: 'tables',
    popular: 'Most restaurants',
    choose: 'Ask about {{plan}}',
    proOnly: 'Professional',
    footnote: 'Every plan is billed in advance for a 3, 6 or 12 month term.',
    items: [
      {
        name: 'Starter',
        price: '2,500',
        forWho: 'One café or one small dining room.',
        features: [
          'QR customer menu',
          'Order taking on the POS',
          'Chapa payments',
          'Unlimited menu items',
          'Basic reports',
          'Receipt printing',
          'Waiter and cashier accounts',
        ],
        users: '3',
        tables: '8',
      },
      {
        name: 'Professional',
        price: '5,900',
        forWho: 'A full restaurant with a working kitchen line.',
        features: [
          'Kitchen display',
          'Kitchen staff accounts',
          'Table assignment',
          'Delayed order tracking',
        ],
        users: '12',
        tables: '40',
      },
      {
        name: 'Enterprise',
        price: '14,900',
        forWho: 'Several restaurants run from one account.',
        features: [
          'Several restaurants from one account',
          'Unlimited users',
          'Unlimited tables',
        ],
        users: 'Unlimited',
        tables: 'Unlimited',
      },
    ],
  },
  contact: {
    eyebrow: 'Next step',
    title: 'Set your restaurant up tonight.',
    body: 'Create your account, add your menu and your tables, and set up your staff. If you would rather have a person walk you through it, or you want to work out what the box needs for your dining room, write to us instead.',
    primary: 'Get Started',
    emailLabel: 'Or talk to a person',
    email: 'info@easymaz.com',
    subject: 'Easymaz for my restaurant',
  },
  footer: {
    rights: '© 2026 Easymaz. Point of sale for restaurants and cafés in Ethiopia.',
    compliance: 'Receipts follow Directive 1142/2026.',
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
