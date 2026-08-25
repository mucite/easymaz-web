/**
 * English copy. This file is the source of truth for the page's shape:
 * src/i18n/am.ts is typed against it, so a missing Amharic string is a build error.
 */
const en = {
  meta: {
    langName: 'English',
    langShort: 'EN',
    title: 'Easymaz — Cash Register and POS for Cafés and Restaurants in Ethiopia',
    description:
      'A complete cash register for cafés and restaurants in Ethiopia. Take orders, print legal receipts and see the day’s sales — with or without internet. From 2,500 ETB a month.',
  },
  /**
   * Five labels, each a short noun phrase, so the bar scans as one row rather
   * than as a sentence with an ampersand in the middle of it. "Receipts & the
   * law" became "Receipts": the section's own eyebrow names the Directive, and
   * a nav item only has to get somebody there. "Plans" became "Pricing", which
   * is the word the hero's second button uses and the word the Amharic nav has
   * always used.
   */
  nav: {
    offline: 'Offline',
    how: 'How it works',
    compliance: 'Receipts',
    plans: 'Pricing',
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
  },
  hero: {
    eyebrow: 'Cash register for cafés and restaurants · Ethiopia',
    /**
     * The proposition, in the plainest words that still carry it.
     *
     * Two earlier versions were rejected. "Sell without the internet" promises
     * nothing — every restaurant in Ethiopia has always been able to sell
     * without the internet, with a notebook and a cash drawer. "Stay legal when
     * the line drops" sells fear, and it sells the wrong half: nobody buys a
     * till in order to comply with something. Compliance is what makes it
     * possible to sell one this year; it is not the thing they want.
     *
     * A third named the want but said it in idiom — "every birr on the books" —
     * which is a phrase an English speaker feels and a second-language reader
     * has to decode. "Recorded" and "counted" are the two things an owner
     * cannot get from a notebook, and they mean exactly what they say.
     *
     * The body then does the work the headline is not spending words on: what
     * the thing is, what it does in the next minute, where it runs, and the one
     * honest limit.
     */
    title: 'Every order recorded. Every birr counted.',
    body: 'Easymaz is a complete cash register for your café or restaurant. Take the order, send it to the kitchen, print a legal receipt, and see the day’s sales for each member of staff. It runs on a machine in your shop, so it keeps working when the internet is down — only card and mobile money need a connection.',
    primary: 'Get Started',
    secondary: 'See pricing',
    posAlt: 'The Easymaz register: touchscreen, receipt printer and cash drawer',
    /**
     * The rail under the hero is scanned, not read: three short facts, each with
     * a quieter qualifier under it, so the eye takes in three things in one pass
     * and drops into the detail only if it wants to.
     *
     * They are the three questions an owner asks in order — does it work when
     * the line goes, is the receipt legal, what does it cost — and the price is
     * one of them on purpose. It used to appear for the first time three
     * sections down, which is three scrolls of a visitor wondering whether this
     * is priced for their dining room at all.
     */
    facts: [
      { label: 'Works without internet', detail: 'runs in your shop' },
      { label: 'Legal receipts', detail: 'Directive 1142/2026' },
      { label: 'From 2,500 ETB', detail: 'per month, all in' },
    ],
  },
  offline: {
    eyebrow: 'When the internet is down',
    title: 'No internet? The register keeps working.',
    body: 'Easymaz runs on a machine inside your shop, not on a website. Nothing you do in the next minute waits for a connection.',
    items: [
      {
        title: 'Orders still reach the kitchen',
        body: 'The register and your staff’s phones connect over your own wifi.',
        state: 'local',
      },
      {
        title: 'Customers still get a receipt',
        body: 'Printed on the spot, with your taxpayer details on it.',
        state: 'local',
      },
      {
        title: 'You still take money',
        body: 'Cash as usual. Card and mobile money wait for the connection.',
        state: 'local',
      },
      {
        title: 'Nothing to re-enter later',
        body: 'Every sale is saved, then sent to the Tax Authority when the internet returns.',
        state: 'queue',
      },
    ],
  },
  how: {
    eyebrow: 'How an order moves',
    title: 'Four steps, one order.',
    body: 'One order, whether the customer starts it or a waiter does.',
    steps: [
      {
        label: 'Scan',
        body: 'The customer opens your menu on their phone, in Amharic or English.',
      },
      {
        label: 'Order',
        body: 'They order from the phone, or a waiter orders on the register.',
      },
      {
        label: 'Kitchen',
        body: 'It appears on the kitchen screen. Late orders are flagged.',
      },
      {
        label: 'Receipt',
        body: 'Prints with your taxpayer details. The table is free again.',
      },
    ],
  },
  compliance: {
    eyebrow: 'Directive 1142/2026',
    title: '“The internet was down” is not an excuse.',
    // Two short sentences and no more. The headline already makes the argument
    // and the eyebrow already carries the number; the three facts below are
    // what actually gets skimmed.
    lede: 'The receipt is now a legal document. The responsibility is yours — not your software’s.',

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
        title: 'Your details on every receipt',
        body: 'On the printed slip and on the customer’s phone.',
      },
      {
        title: 'Offline sales still count',
        body: 'Saved on your machine, sent to the Tax Authority when the internet returns.',
      },
      {
        title: 'Records the law can follow',
        body: 'Every sale kept against the register that made it.',
      },
    ],

  },
  roles: {
    eyebrow: 'Who uses it',
    title: 'Four roles, one restaurant.',
    body: 'Each person sees only the part of the shop they work in.',
    items: [
      { name: 'Owner', body: 'Reports, menu, prices, staff accounts.' },
      { name: 'Cashier', body: 'Takes payment, prints receipts, closes the register.' },
      { name: 'Waiter', body: 'Takes orders at the table, sends them to the kitchen.' },
      { name: 'Kitchen', body: 'Works the kitchen screen, marks orders ready.' },
    ],
    language: {
      title: 'አማርኛ is not a setting we added later.',
      body: 'Menu, register, receipts and reports — all of it, in both languages.',
    },
  },
  plans: {
    eyebrow: 'Pricing',
    title: 'Per month, in birr. No hidden fees.',
    body: 'Billed in advance for 3, 6 or 12 months. No setup fee.',
    perMonth: 'per month',
    currency: 'ETB',
    includesLabel: 'Everything in {{plan}}, plus',
    limitUsers: 'staff',
    limitTables: 'tables',
    popular: 'Most restaurants',
    choose: 'Request a callback',
    proOnly: 'Professional',
    items: [
      {
        name: 'Starter',
        price: '2,500',
        forWho: 'One café or a small dining room.',
        features: [
          'QR menu for customers',
          'Order taking on the register',
          'Chapa payments',
          'Unlimited menu items',
          'Sales reports',
          'Receipt printing',
          'Waiter and cashier accounts',
        ],
        users: '3',
        tables: '8',
      },
      {
        name: 'Professional',
        price: '5,900',
        forWho: 'A restaurant with a kitchen.',
        features: [
          'Kitchen screen',
          'Kitchen staff accounts',
          'Table assignment',
          'Late order alerts',
        ],
        users: '12',
        tables: '40',
      },
      {
        name: 'Enterprise',
        price: '14,900',
        forWho: 'Several branches on one account.',
        features: [
          'Several branches on one account',
          'Unlimited staff accounts',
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
    body: 'Create your account, add your menu and your tables, and set up your staff. One evening is enough.',
    primary: 'Get Started',
    emailLabel: 'Or talk to a person',
    email: 'info@easymaz.com',
    subject: 'Easymaz for my restaurant',
  },
  /**
   * The callback form. It replaced three "Ask about Starter/Professional/Enterprise"
   * mailto buttons, which asked an owner to compose an email in order to buy
   * something — the highest-friction way to answer an interested visitor.
   *
   * Two fields, because two is what is needed to phone somebody back. Anything
   * else is a question better asked on the call.
   */
  callback: {
    title: 'Ask us to call you.',
    body: 'Leave a name and a number. We call within one working day and tell you the price for your shop.',
    name: 'Full name',
    phone: 'Phone number',
    plan: 'Interested in',
    planAny: 'Not sure yet',
    submit: 'Request a callback',
    sending: 'Sending…',
    /** Says what happens next and when, because "thanks" answers nothing. */
    done: 'Got it. We will call you on {{phone}} within one working day.',
    /** Only when both the chat and the mail client are unreachable. */
    failed: 'That did not send. Call or write to us instead:',
    errName: 'Please enter your name.',
    errPhone: 'Enter a phone number like 0912 345 678.',
  },
  footer: {
    rights: '© 2026 Easymaz. Cash register for cafés and restaurants in Ethiopia.',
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
