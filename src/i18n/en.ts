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
      'Restaurant POS for Ethiopia. QR menu, kitchen display, Chapa payments and Directive 1142/2026 receipts — all on a box in your restaurant, so an outage never puts you back on paper. From 2,500 ETB a month.',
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
    eyebrow: 'Restaurant POS · Addis Ababa, Ethiopia',
    /**
     * The proposition, and it took three wrong turns to find it.
     *
     * "Sell without the internet" was rejected, correctly: every restaurant in
     * Ethiopia has always been able to sell without the internet — a notebook, a
     * pen and a cash drawer. Selling offline is the status quo, so promising it
     * promises nothing.
     *
     * "Stay legal when the line drops" was rejected too, and for a better
     * reason: it sells fear, and it sells the wrong half. Nobody buys a till in
     * order to comply with something. They buy it because service is slow,
     * because the evening has to be re-typed, and because they cannot say at
     * closing time who took which money. Compliance is what makes it *possible*
     * to sell them one this year; it is not the thing they want.
     *
     * So the headline names what an owner actually wants and cannot get from a
     * notebook: nothing lost between the table and the drawer. Two clauses, same
     * shape, so it scans in one pass — and "on the books" carries the legal half
     * without hectoring anybody about the law.
     *
     * The body then does the work the headline is not spending words on: where
     * the box sits, what happens in the next minute, whose takings are whose,
     * and the one honest limit.
     */
    title: 'Every order in. Every birr on the books.',
    body: 'Easymaz runs on a box inside your restaurant. Orders reach the kitchen, receipts print with your taxpayer details, and at closing time the day’s takings are already counted — per waiter, per cashier. Only card and mobile money need the line.',
    primary: 'Get Started',
    secondary: 'See pricing',
    posAlt: 'The Easymaz point of sale: touchscreen terminal, receipt printer and cash drawer',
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
      { label: 'Works through an outage', detail: 'on your own box' },
      { label: 'Compliant receipts', detail: 'Directive 1142/2026' },
      { label: 'From 2,500 ETB', detail: 'per month, all in' },
    ],
  },
  offline: {
    eyebrow: 'When the line drops',
    title: 'An outage stops at your front door.',
    body: 'The box is in the building. Nothing in the next minute waits for a connection.',
    items: [
      {
        title: 'Nobody waits for a ticket',
        body: 'POS and phones reach the kitchen screen over your own wifi.',
        state: 'local',
      },
      {
        title: 'Diners leave with a receipt',
        body: 'Printed on the spot, with the taxpayer’s identifiers on it.',
        state: 'local',
      },
      {
        title: 'The drawer keeps filling',
        body: 'Cash as usual. Card and mobile money wait for the line.',
        state: 'local',
      },
      {
        title: 'Tomorrow’s books are already right',
        body: 'Nothing on a notepad. The sales register themselves when the line is back.',
        state: 'queue',
      },
    ],
  },
  how: {
    eyebrow: 'How an order moves',
    title: 'Four steps, one order.',
    body: 'One order, whether the diner starts it or a waiter does.',
    steps: [
      {
        label: 'Scan',
        body: 'Menu on the diner’s own phone, in Amharic or English.',
      },
      {
        label: 'Order',
        body: 'From the phone, or from the POS. One order either way.',
      },
      {
        label: 'Kitchen',
        body: 'Lands on the kitchen display. Late orders are flagged.',
      },
      {
        label: 'Receipt',
        body: 'Prints with the taxpayer’s identifiers. Table cleared for the next sitting.',
      },
    ],
  },
  compliance: {
    eyebrow: 'Directive 1142/2026',
    title: '“The line was down” is not a defence.',
    // Two short sentences and no more. The headline already makes the argument
    // and the eyebrow already carries the number; the three facts below are
    // what actually gets skimmed.
    lede: 'The receipt is a legal document now. The obligation is yours — not your software’s.',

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
        body: 'On the printed slip and on the diner’s phone.',
      },
      {
        title: 'Outage sales still register',
        body: 'Held on the box, sent to the Tax Authority when the line is back.',
      },
      {
        title: 'Records the law can follow',
        body: 'Every sale kept against the POS that rang it.',
      },
    ],

    /**
     * The one qualification in the pitch, and it is here rather than in the hero on purpose.
     *
     * The hero says only card and mobile money need the line, which is true today and will invert on
     * a day nobody can date yet: the Directive permits a receipt to be issued only once the sale has
     * been transmitted and a reference number and QR code returned, and that transmission is not
     * possible until the Authority publishes how. A buyer reading this section is already thinking
     * about the Directive, so this is where the asterisk belongs — and saying it before a competitor
     * does is worth more than the sentence costs.
     */
    timingLabel: 'One thing to know',
    timing: 'Real-time transmission is not live yet — the Authority has not published how to send. Until it does, receipts print with or without a line. When it goes live a receipt will need the connection; the sale is still taken offline, and you get 30 days’ notice before anything changes on your box.',

    askLabel: 'Before you sign with anyone',
    ask: 'Ask any other system what happens to an eight o’clock sale with the line down. If the answer is a hand-written bill, that gap is yours to explain — not theirs.',
  },
  roles: {
    eyebrow: 'Who is on the POS',
    title: 'Four roles, one restaurant.',
    body: 'Each person sees their part of the restaurant, and nothing else.',
    items: [
      { name: 'Owner', body: 'Reports, menu, prices, users.' },
      { name: 'Cashier', body: 'Takes payment, prints receipts, closes the register.' },
      { name: 'Waiter', body: 'Orders at the table, straight to the kitchen.' },
      { name: 'Kitchen', body: 'Works the display, marks orders ready.' },
    ],
    language: {
      title: 'አማርኛ is not a setting we added later.',
      body: 'Menu, POS, receipts and reports — all of it, in both.',
    },
  },
  plans: {
    eyebrow: 'Pricing',
    title: 'Per month, in birr. No hidden fees.',
    body: 'Billed in advance for 3, 6 or 12 months. No setup fee.',
    perMonth: 'per month',
    currency: 'ETB',
    includesLabel: 'Everything in {{plan}}, plus',
    limitUsers: 'users',
    limitTables: 'tables',
    popular: 'Most restaurants',
    choose: 'Request a callback',
    proOnly: 'Professional',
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
    body: 'Create your account, add your menu and tables, set up your staff. One evening is enough.',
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
    body: 'Leave a name and a number. We call within one working day and price it for your restaurant.',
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
