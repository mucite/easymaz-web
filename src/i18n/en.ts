/**
 * English copy. This file is the source of truth for the page's shape:
 * src/i18n/am.ts is typed against it, so a missing Amharic string is a build error.
 */
const en = {
  meta: {
    langName: 'English',
    langShort: 'EN',
    title: 'Easymaz — Sales Register and POS for Cafés and Restaurants in Ethiopia',
    description:
      'A complete sales register for cafés and restaurants in Ethiopia. QR menu, table service, kitchen tickets, cash and mobile payment, and a report that says who took what. From 23,000 ETB a month.',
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
    reports: 'Reports',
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
    eyebrow: 'Sales register for cafés and restaurants · Ethiopia',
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
    body: 'A QR menu or a waiter at the table, a ticket in the kitchen, cash or mobile payment, and a receipt that satisfies the law. One system, in both languages.',
    /**
     * Install-framed, not signup-framed.
     *
     * "Get Started" is the verb a SaaS trial uses, and what is being bought
     * here is a machine surveyed, installed and tested in a dining room, with a
     * six-figure commissioning charge attached. A visitor who reads the button
     * as a free trial meets that charge later and feels sold to. `nav.getStarted`
     * stays short because a header button of this length wraps at 360px; the
     * two places with room to say it say it.
     */
    primary: 'Get Easymaz installed',
    secondary: 'See pricing',
    /**
     * A capture now, so the alt describes a screen rather than the furniture it runs on. The image
     * it replaced was a render of a generic till whose screen priced milk in dollars.
     */
    shotAlt: 'The Easymaz register: five orders for the day with what each was paid in, and 3,450.00 ETB taken.',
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
      { label: 'አማርኛ and English', detail: 'menu, register and receipts' },
      { label: 'Legal receipts', detail: 'Directive 1142/2026' },
      { label: 'From 23,000 ETB', detail: 'per month, 3-month terms' },
    ],
  },
  /**
   * What replaced the outage section.
   *
   * That section argued that the till keeps working without internet, which is
   * true — the whole stack runs on a machine in the restaurant — and which
   * nobody is impressed by: a notebook works without internet too. It spent the
   * page's second screen on a non-difference.
   *
   * This is the other half of the headline instead, and it is the half an owner
   * cannot get any other way. Every figure named here is one the report
   * actually returns.
   */
  reports: {
    eyebrow: 'At closing time',
    title: 'Know who took what, before you go home.',
    body: 'Every sale is attributed to whoever rang it. The day’s figures are ready when you are.',
    items: [
      {
        title: 'Per waiter, per cashier',
        body: 'Orders taken, cash taken, mobile payment taken — and what is still owed.',
      },
      {
        title: 'What sold, and when',
        body: 'Top items, your busiest hours, the average order.',
      },
      {
        // The old cell said "Cash and mobile payment", which is a list of the
        // two ways money arrives and the least interesting true thing on the
        // page — the metrics rail below already names both, side by side. What
        // an owner cannot get from a notebook is a payment *state* attached to
        // the order rather than held in somebody's head.
        title: 'Every order carries its payment',
        body: 'Paid or unpaid, cash or mobile — on the order, not in somebody’s memory.',
      },
      {
        title: 'Nothing left to add up',
        body: 'Export any period to Excel when your accountant asks.',
      },
    ],
    /** The figures on the report itself, named as it names them. */
    metricsLabel: 'On the report',
    /**
     * Six, and it was eight. "Revenue: paid, unpaid, total" and "Cash against
     * mobile payment" came off because the register capture above this rail
     * prints both of them, item by item, with the tendered and the change — a
     * list that names what the picture beside it already shows reads as padding.
     * What is left is the six figures a screenshot cannot show at a glance.
     */
    metrics: [
      'Average order value',
      'Collection rate',
      'Top-selling items',
      'Busiest hours',
      'Average time to ready',
      'VAT and service charge',
    ],

    /**
     * The close, which is the one figure on this page a notebook cannot produce
     * at all: an expected number to hold a counted one against.
     *
     * It is stated as the two-step it is — Easymaz knows the cash sales, a
     * person counts the drawer — because software that claimed to know what is
     * physically in a drawer would be claiming something it cannot see. The
     * variance and the name attached to it are the product.
     *
     * The three figures are an illustration and are labelled as one, but they
     * are the same day as the register capture above them — 3,450.00 taken in
     * cash — so a reader who reads down the section is not handed two unrelated
     * takings. They must stay arithmetically true: cash sales minus counted is
     * the variance, and the cash sales must match what the screenshot shows.
     */
    /** The register itself, captured with the day's takings on it. */
    shotAlt: 'The Easymaz register: five orders for the day, each showing cash taken, what was tendered and the change given, and 3,450.00 ETB of takings.',
    closeLabel: 'When the register closes',
    close: 'Easymaz knows what the cash sales come to. Your cashier counts the drawer; the difference, and who closed, is on the report.',
    closeExample: 'Example',
    closeRows: [
      { label: 'Cash sales', value: '3,450.00' },
      { label: 'Counted in the drawer', value: '3,270.00' },
      { label: 'Short', value: '180.00' },
    ],
  },
  how: {
    eyebrow: 'How an order moves',
    title: 'Four steps, one order.',
    /**
     * Four labels and no prose.
     *
     * Each of these used to carry a sentence describing what happens at that
     * step — "it appears on the kitchen screen, food prints in the kitchen,
     * drinks at the bar" — and the screenshot below it now shows exactly that,
     * on the kitchen screen, in the order's own figures. Keeping both meant the
     * page said everything twice: once as a claim and once as evidence.
     */
    steps: [{ label: 'Scan' }, { label: 'Order' }, { label: 'Kitchen' }, { label: 'Receipt' }],

    /**
     * The four screens under the steps, and they are photographs of the product
     * rather than a drawing of it.
     *
     * They replaced a set of panels built out of type and rules in this file —
     * an honest illustration, labelled as one, but an illustration, and a
     * restaurant owner deciding whether to spend 173,000 birr wants to see the
     * thing running. These are captures of Easymaz serving one order: a customer
     * orders shiro and a coffee on table 7, it reaches the kitchen board, the
     * cashier settles it in cash, and the receipt carries the pair of names.
     *
     * Both languages exist for every screen — `/shots/<name>-en.webp` and
     * `-am.webp` — because a page that claims Amharic throughout and then shows
     * only English screenshots has disproved itself in its own illustration.
     *
     * The figures agree with each other and with the receipt, because they came
     * from one order rather than from four mockups: 2 × 240 + 1 × 60 = 540.00
     * subtotal, 15% VAT of 81.00 added on top, 621.00 total. Note **on top**:
     * the product computes VAT exclusive, which is what these captures show, and
     * the illustration they replaced wrongly showed a VAT-inclusive total.
     *
     * `scripts/shots/` regenerates all ten from a local box. Do that rather than
     * editing an image when a screen changes, and keep the order the same one.
     */
    shots: {
      note: 'Screens from Easymaz in use. One order, from the phone to the receipt — our demonstration restaurant, real software.',
      items: [
        {
          name: 'menu',
          alt: 'A customer’s phone showing the Enkoy Café menu: shiro, doro wet, kitfo and tibs with their prices in birr.',
        },
        {
          name: 'order',
          alt: 'The same phone, order ready to send: two shiro at 480.00, one coffee at 60.00, 540.00 plus 15% VAT, 621.00 ETB total.',
        },
        {
          name: 'kitchen',
          alt: 'The Easymaz kitchen screen: five orders across To approve, Accepted, Preparing and Ready, each with its table number.',
        },
        {
          name: 'receipt',
          alt: 'The receipt for table 7: TIN, VAT number, FS number and MRC, dated in the Ethiopian calendar, cashier Abebe, waiter Hanna, 621.00 ETB paid in cash.',
        },
      ],
    },
  },
  compliance: {
    eyebrow: 'Directive 1142/2026',
    title: 'Built for Directive 1142/2026, not patched for it.',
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
        body: 'TIN, VAT number, FS and MRC — on the printed slip and on the customer’s phone, dated in the Ethiopian calendar.',
      },
      {
        title: 'A record an inspector can read',
        body: 'Every receipt, cancellation and refund is logged, and the log exports.',
      },
      {
        title: 'A register for the days it goes down',
        body: 'Paper invoices entered and tracked against the 72 hours the law gives you to file them.',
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
      { name: 'Waiter', body: 'Takes orders at the table and sees which seats are free.' },
      { name: 'Kitchen', body: 'Works the kitchen screen, marks orders ready.' },
    ],
  },
  plans: {
    eyebrow: 'Pricing',
    title: 'What it costs, in full.',
    body: 'The monthly rate, paid up front for a term of 3, 6 or 12 months.',
    perMonth: 'per month',
    perMonthPerLocation: 'per location, per month',
    /**
     * The two numbers a monthly rate does not tell you, and which a buyer finds out on the call
     * otherwise. "No setup fee" stood here and was simply untrue: commissioning is a real charge,
     * and the shortest term is three months paid as one sum, so nobody's first payment is 2,500.
     */
    termsLabel: 'The first payment',
    terms: 'Three months is the shortest term: 69,000 ETB for Professional. Enterprise is 61,500 for each restaurant and covers two at least, so 123,000. Every term is the monthly rate times its months — no discount for going longer, no surcharge for going short.',
    /**
     * The question the two numbers above provoke and nobody was answering:
     * 69,000 for the shortest term plus 104,000 to commission is 173,000 birr
     * before a single order is rung, and a buyer meeting that total does the
     * arithmetic whether or not the page does it with them.
     *
     * So it is done here, and it is done honestly. There is no industry
     * leakage figure quoted, no "restaurants lose 8%" — we have measured
     * nothing, and an invented statistic in the same column as a real price is
     * the fastest way to lose a reader who can check. What is here is
     * multiplication the reader can do in their head, on a number they supply
     * themselves: 23,000 ÷ 30 is under 800 a day, and 400 × 2 × 30 is 24,000.
     * Both sums are true; neither is a claim about their restaurant.
     */
    roiLabel: 'What it has to earn back',
    roi: '23,000 ETB a month is under 800 birr a day. Two 400 ETB tables an evening that never reach the till is 24,000 a month. Both sums are arithmetic, not a promise.',
    setupLabel: 'Once, before you start',
    /**
     * The figure is here now, and it was not before.
     *
     * This slot deliberately said nothing while Schedule 3 of the supply
     * agreement read "at [amount]" — a price that exists only in a comment in
     * the plan seeder is not a price anybody can be held to. Schedule 3 names
     * 104,000 now, so the number belongs on the page: a buyer meeting a
     * six-figure charge for the first time on a phone call is a buyer who has
     * been sold to.
     *
     * Quoted rather than fixed, because the equipment is imported and the birr
     * moves. Schedule 3 holds a quotation for thirty days and this says so.
     */
    setup: 'The equipment and its commissioning are one charge of 104,000 ETB: the machine, an 80 mm receipt printer, a cash drawer and a UPS — surveyed, installed and tested before we hand it over. Quoted on the day and held for thirty days, since the equipment is imported. Payable before commissioning and not refundable. Your router, cabling and wifi stay yours.',
    currency: 'ETB',
    includesLabel: 'Everything in {{plan}}, plus',
    limitUsers: 'staff',
    // Restaurants, not tables. With no cap on tables or staff the only figure that separates the
    // two plans is how many restaurants each covers, and a stat that reads the same on both cards
    // tells a reader nothing about which to choose.
    limitLocations: 'restaurants',
    popular: 'Most restaurants',
    choose: 'Request a callback',
    proOnly: 'Professional',
    items: [
      {
        name: 'Professional',
        price: '23,000',
        // Explicit rather than absent: the dictionary's type is inferred from this
        // literal, and a field on only one plan makes the two plans different shapes.
        perLocation: false,
        forWho: 'A restaurant with a kitchen.',
        // The whole list, not the difference. It used to name only what it added to Starter,
        // which was right while Starter sat above it on the page and is a half-described
        // product now that it is the first thing a buyer reads.
        features: [
          'QR menu for customers',
          'Order taking on the register',
          'Mobile payments',
          'Unlimited menu items',
          'Sales reports',
          'Receipt printing',
          'Waiter and cashier accounts',
          'Unlimited tables and staff',
          'Kitchen screen',
          'Kitchen staff accounts',
          'Table assignment',
          'Late order alerts',
        ],
        users: 'Unlimited',
        locations: '1',
      },
      {
        name: 'Enterprise',
        price: '20,500',
        perLocation: true,
        forWho: 'A chain, on one account.',
        // Not "unlimited staff" and "unlimited tables" — those are the two figures printed
        // directly above, and a card that lists its own stats back as features reads as padding.
        // What the tier adds is the branches and how they are run.
        features: [
          'Every branch on one account, however many',
          'Switch between branches from one login',
          'Each branch keeps its own till, menu and staff',
          'One payment for all of them, priced per restaurant',
          'Add a branch without opening a new account',
        ],
        users: 'Unlimited',
        // Two at least, and no most: each restaurant pays for itself, so a ceiling would only
        // refuse a chain that arrives with its own costs covered. The floor is the part that has to
        // be said, or the cheaper per-location rate is the cheap way to run one restaurant.
        locations: '2+',
      },
    ],
  },
  contact: {
    eyebrow: 'Next step',
    title: 'Set your restaurant up tonight.',
    body: 'Photograph your paper menu and Easymaz reads it back — categories, items and prices, in Amharic and English. Then your tables and your staff. One evening is enough.',
    primary: 'Get Easymaz installed',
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
    body: 'Leave a name and a number. We call you back and tell you the price for your shop. We call Monday to Saturday, 8:00 to 20:00.',
    name: 'Full name',
    phone: 'Phone number',
    plan: 'Interested in',
    planAny: 'Not sure yet',
    submit: 'Request a callback',
    sending: 'Sending…',
    /** Says what happens next and when, because "thanks" answers nothing. */
    done: 'Got it. We will call you on {{phone}}, Monday to Saturday between 8:00 and 20:00.',
    /** Only when both the chat and the mail client are unreachable. */
    failed: 'That did not send. Call or write to us instead:',
    errName: 'Please enter your name.',
    errPhone: 'Enter a phone number like 0912 345 678.',
  },
  /**
   * One line. It carried a second — "Receipts follow Directive 1142/2026." —
   * which was the page's third statement of that fact after the hero rail and a
   * section headed with the number itself.
   */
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
