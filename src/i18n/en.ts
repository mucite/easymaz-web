/**
 * English copy. This file is the source of truth for the page's shape:
 * src/i18n/am.ts is typed against it, so a missing Amharic string is a build error.
 */
const en = {
  meta: {
    langName: 'English',
    langShort: 'EN',
    /**
     * Seventy characters, which is ten past where a result truncates — and the word it was losing
     * was "Ethiopia", on the one page that has to carry the country. Now fifty-four: the query
     * first, because a domain with no authority ranks on the words somebody typed rather than on a
     * name nobody has searched for yet, and the brand last, which is the shape the price page
     * already uses. "Cafés" comes out because "restaurant" is the larger query and the description
     * directly below still says both.
     */
    title: 'Restaurant POS and Cash Register in Ethiopia | Easymaz',
    /**
     * What a search result gets, so the first clause has to be the reason rather than the feature.
     *
     * It opened on the QR menu. A dozen Ethiopian companies give that away — Zmenu, Menu.et, Menu
     * Addis, YeneMenu, DineDash — so a searcher read "QR menu" and priced a 23,000 birr register
     * against a free menu builder before reaching the second clause. The hero was fixed for exactly
     * this reason and this was left behind, which is the copy Google actually shows.
     *
     * Now: the money, the law, the outage, then the menu as the included thing it is. The first
     * 155 characters, which is all most results display, carry all three arguments.
     */
    description:
      'Cash register for cafés and restaurants in Ethiopia. Shows who took every birr, prints your TIN, VAT, FS and MRC on receipts, runs through outages. Bought, not rented. Directive 1142/2026 registration built in for when the Ministry opens it.',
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
     * register in order to comply with something. Compliance is what makes it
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
    /*
     * Tightened from "Every order recorded. Every birr counted." Same shape — two clauses, one
     * pass — but both halves now name a reason to buy rather than a mechanism. "Order recorded" is
     * what the software does; "receipt on record" is what the owner is exposed on. (It said "receipt
     * legal", which no register can promise until the Ministry opens Directive 1142/2026 registration.) Two mechanisms in a
     * headline leaves the reader to work out the consequence, and a headline is the one line on a
     * page that cannot afford to be worked out.
     *
     * Six words, and it survives the switch to Amharic without a change of register, which an
     * imperative — "Take the money. Keep the record." — does not: imperative marketing copy is not
     * idiomatic Amharic, and half of this audience reads the Amharic document.
     */
    title: 'Every birr counted. Every receipt on record.',
    /**
     * Three sentences, in the order an Ethiopian restaurant owner decides.
     *
     * It was one sentence of twenty words carrying all three claims — the money, the receipt, the
     * outage — and a reader took none of them in a single pass. Broken into three beats with the
     * verb first, each claim lands on its own.
     *
     * The order is the market's, not the product's:
     *
     *  1. **Who took the money.** Cash is most of the revenue in this trade and leakage is the
     *     daily wound. This is what an owner actually wants and what no menu app touches.
     *  2. **What the law asks for.** Directive 1142/2026 is the deadline that forces the decision
     *     rather than the reason for it — and its commencement date is not even set yet, so a page
     *     that leads on the law is selling to a date nobody has been given.
     *  3. **When the power and the line go.** Both fail here, routinely, and a register that stops is a
     *     shop that stops. "Internet up or down" understated it: the power is the commoner failure
     *     and the UPS in the commissioning charge is bought for it.
     *
     * Ordered so the first thing read is the thing nobody else here sells.
     *
     * This led with the QR menu, which is the one part of the product that a dozen Ethiopian
     * companies give away — Zmenu, Menu.et, Menu Addis, YeneMenu, DineDash and more. Opening on it
     * invited a visitor to price a 23,000 birr register against a free menu builder and conclude we
     * are expensive, when the menu is one of five screens and the least of them.
     *
     * What a menu app cannot do is what now leads: take the cash that is most of an Ethiopian
     * restaurant's revenue, put a name against every sale, print a receipt that satisfies the law,
     * and keep working when the line drops. The QR menu is still named, last, as the included thing
     * it is.
     */
    /*
     * Four short sentences, because this is read by somebody standing up.
     *
     * It ran to three long ones — the middle listing the TIN, the VAT number, the Ethiopian date
     * and both languages in a single breath — and a line that has to be re-read has already lost.
     * Each beat is one idea in the words an owner would use, and each is still a reason to choose
     * this over what else is sold here:
     *
     *  1. Cash, with a name against it. What a QR menu app cannot touch, and most of the takings.
     *     "The money", not "every birr": the headline one line above already spends that word, and
     *     hearing it twice in two lines reads as a slogan rather than a sentence.
     *  2. A receipt that is right. The detail — TIN, VAT number, Ethiopian date — belongs further
     *     down the page where there is room to be believed; up here it is enough to name the four
     *     identifiers. It said "the receipt the law asks for", which it is not until Directive
     *     1142/2026 registration is live. It used to add "in Amharic", which the printed receipt is not:
     *     receipt printers have no Amharic characters, so easymaz-print spells item names in Latin
     *     letters. The menu, the register and the reports are in Amharic, and say so elsewhere.
     *  3. Power and internet both fail, routinely. A register that stops is a shop that stops.
     *  4. Yours outright. Every competing register here is rented by the month, and this is the
     *     fact that most changes what a buyer thinks they are comparing.
     */
    body: 'Shows who took the money. Puts your TIN, VAT, FS and MRC on every receipt. Keeps selling when the power and the internet go. Yours outright — no monthly rent.',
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
    /*
     * There was a strip of three tracked-capital facts here — "Amharic and English", "Directive
     * 1142/2026", "From 23,000 ETB a month" — and it is gone.
     *
     * Each was already answered somewhere a reader would believe it more. The language switch in
     * the masthead is Amharic support, demonstrated rather than claimed. The directive has a
     * section of its own and a guide behind it. The price has a pricing section and a button in
     * this very hero pointing at it. A hero that lists what the page contains is a hero competing
     * with the page.
     *
     * What it cost was the last thing above the fold: a line of small capitals under the buttons,
     * read as a footnote by anyone who reached it, skipped by everyone else.
     */
  },
  /**
   * What replaced the outage section.
   *
   * That section argued that the system keeps working without internet, which is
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
        body: 'Orders taken, cash taken, mobile payment taken, and what is still owed.',
      },
      {
        title: 'What sold, and when',
        body: 'Top items, your busiest hours, the average order.',
      },
      {
        // The old cell said "Cash and mobile payment", which is a list of the
        // two ways money arrives and the least interesting true thing on the
        // page. What an owner cannot get from a notebook is a payment *state*
        // attached to the order rather than held in somebody's head.
        title: 'Every order carries its payment',
        body: 'Paid or unpaid, cash or mobile. On the order, not in somebody’s memory.',
      },
      {
        /*
         * "Any period" is true again, and only because the picker was built rather than because the
         * sentence was rewritten.
         *
         * It said "any period" once before while the screen offered four presets and nothing else,
         * which is the kind of line that survives on a page for a year because nobody who writes it
         * ever opens the product. It was narrowed to the four, the date range was added to the
         * dashboard, and the claim came back. "Up to a year at a time" is the real ceiling and is
         * said rather than discovered: the export pulls every order into memory on a mini PC, and a
         * quarter or a fiscal year — which is what is actually asked for — sits well inside it.
         *
         * The identifiers are worth the words. A spreadsheet of takings with no TIN on it is a
         * spreadsheet an accountant has to annotate before it is evidence of anything.
         */
        title: 'Nothing left to add up',
        body: 'Any period to Excel, up to a year at a time, with your TIN and licence numbers on the sheet.',
      },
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
    /**
     * A line each, because the steps used to be labels with a screenshot under every one.
     *
     * Three of those four captures proved nothing: a menu list, a cart and a kitchen board look the
     * same in every product in this category, so showing them argued only that we have the same
     * screens as everybody else. A sentence says what happens at that step in less room and without
     * pretending to be evidence.
     */
    steps: [
      { label: 'Scan', body: 'A diner scans the code on the table and reads the menu in Amharic or English.' },
      { label: 'Order', body: 'They send it themselves, or a waiter takes the order on the register.' },
      { label: 'Kitchen', body: 'It prints in the kitchen and at the bar, and the board shows what is still to make.' },
      { label: 'Receipt', body: 'The cashier settles it in cash or by mobile payment, and this is what prints.' },
    ],

    /**
     * The four screens under the steps, and they are photographs of the product
     * rather than a drawing of it.
     *
     * They replaced a set of panels built out of type and rules in this file —
     * an honest illustration, labelled as one, but an illustration, and a
     * restaurant owner deciding whether to spend 224,200 birr wants to see the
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
      /**
       * A disclosure, not a caption.
       *
       * It used to read "Screens from Easymaz in use. One order, from the phone to the receipt."
       * — written when four captures ran under four steps. Three of those are gone, so two thirds
       * of the sentence described things that are no longer on the page.
       *
       * What survives is the part that has to: Enkoy Café is not a customer, and the TIN, VAT
       * number, FS number and MRC on that slip are invented. Without a line saying so, a page
       * about tax compliance shows a named café with tax identifiers, which reads as a reference
       * we have not got.
       */
      note: 'A receipt Easymaz printed. The café on it is our demonstration restaurant.',
      /** The one capture left on this page. The other three showed screens every product has. */
      receiptAlt: 'The receipt for table 7: TIN, VAT number, FS number and MRC, dated in the Ethiopian calendar, cashier Abebe, waiter Hanna, 621.00 ETB paid in cash.',
    },
  },
  compliance: {
    eyebrow: 'Directive 1142/2026',
    guideLink: 'Read the guide to Directive 1142/2026',
    title: 'Built for Directive 1142/2026, not patched for it.',
    // Two short sentences and no more. The headline already makes the argument
    // and the eyebrow already carries the number; the three facts below are
    // what actually gets skimmed.
    lede: 'The receipt is now a legal document. The responsibility is yours, not your software’s.',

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
        body: 'TIN, VAT number, FS and MRC, on the printed slip and on the customer’s phone, dated in the Ethiopian calendar.',
      },
      {
        title: 'A record an inspector can read',
        body: 'Every receipt, cancellation and refund is logged, and the log exports.',
      },
      {
        /*
         * The one claim on this page a reader can check without trusting us.
         *
         * It is placed third on purpose: two sections above it there is a photograph of a receipt
         * this software printed, and that receipt shows 540.00, 81.00, 621.00. So the sentence
         * below is not an assertion about arithmetic, it is a caption for arithmetic already on
         * the page. Naming the figures is what makes it checkable rather than reassuring.
         *
         * The second half matters more than it reads. Getting VAT wrong in the other direction —
         * charging 15% on a shop that is not registered for it — is the error a general-purpose
         * register makes, and it is the taxpayer who answers for it.
         */
        title: 'VAT that adds up',
        body: '15% on top of the subtotal, never inside it. The receipt above shows it: 540.00, then 81.00, then 621.00. A restaurant that is not VAT-registered charges nothing.',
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
    /*
     * Named as the control it is. "Each person sees only the part of the shop they work in" is true
     * and sounds like a permissions matrix; what an owner is buying is the sentence after it. A
     * shared login is the normal state of a small restaurant here, and it is exactly what makes a
     * day's figures unattributable.
     */
    body: 'Each person sees only the part of the shop they work in. Nobody shares a login, so nobody shares the blame.',
    items: [
      { name: 'Owner', body: 'Reports, menu, prices, staff accounts.' },
      { name: 'Cashier', body: 'Takes payment, prints receipts, closes the register.' },
      { name: 'Waiter', body: 'Takes orders at the table and sees which seats are free.' },
      { name: 'Kitchen', body: 'Works the kitchen screen, marks orders ready.' },
    ],
  },
  plans: {
    eyebrow: 'Pricing',
    title: 'You buy it. You own it.',
    /*
     * Written for somebody who has never bought a register. The price section used to carry two
     * support tiers with feature lists, three notes and an earn-back sum, which repeated the same
     * figures four times. It now says three things: what goes on the counter, the two ways to buy
     * it, and what support costs after that.
     */
    body: 'Pay once and Easymaz is yours. Pick the package that fits your counter.',
    vatNote: 'All prices include 15% VAT. If you are VAT-registered you reclaim it.',
    currency: 'ETB',
    choose: 'Request a callback',
    support: {
      label: 'Support after you open',
      tag: 'Optional',
      items: [
        { price: '17,250 ETB', unit: 'a month', who: 'One restaurant' },
        { price: '15,525 ETB', unit: 'a month, each', who: 'Two or more restaurants' },
      ],
      note: 'Phone help every day, 8:00 to 22:00. Stop any time: Easymaz keeps working.',
    },
  },
  support: {
    label: 'Support',
    /*
     * Shown only if the live figures cannot be fetched. A stale number still connects a caller to
     * somebody; an empty space connects them to nothing, and this is the screen a person opens when
     * something has already gone wrong.
     */
    fallbackPhone: '0712-689272',
    fallbackHours: 'Mon–Sat, 8:30–18:30',
    /** The longer band, its own field now — see SupportContact on the API. */
    fallbackHoursCritical: 'If Easymaz stops working: every day, 8:00–22:00',
    answerWithin: 'A fault reported by phone is answered within two hours.',
  },
  contact: {
    eyebrow: 'Next step',
    /*
     * The menu-photograph line moved up into the closing section, where it answers the objection
     * it exists for. What belongs here is the question somebody asks with a phone in their hand:
     * do you come to where I am, and what will it cost me.
     */
    title: 'Tell us where your restaurant is.',
    body: 'We survey, install and support in person, so the first question is where you are. Tell us that and what you sell, and we will tell you what it costs.',
    primary: 'Get Easymaz installed',
    emailLabel: 'Or talk to a person',
    email: 'info@easymaz.app',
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
    /*
     * Sales callback hours, not support hours, but they were the same over-promise: one person sells
     * here, and Monday to Saturday 8:00 to 20:00 is seventy-two hours a week. It matches the
     * ordinary support band in Schedule 1 §4.1 now — a callback that arrives when promised is worth
     * more than a wider window that does not.
     */
    body: 'Leave a name and a number. We call you back and tell you the price for your shop. We call Monday to Saturday, 8:30 to 18:30.',
    name: 'Full name',
    phone: 'Phone number',
    plan: 'Interested in',
    planAny: 'Not sure yet',
    submit: 'Request a callback',
    sending: 'Sending…',
    /** Says what happens next and when, because "thanks" answers nothing. */
    done: 'Got it. We will call you on {{phone}}, Monday to Saturday between 8:30 and 18:30.',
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
  /** The guides section: its own chrome, in both languages. The articles live in content/guides.ts. */
  /**
   * The price page, which is not the pricing section.
   *
   * <p>The section on the home page is a summary a reader meets on the way past. This is the page
   * somebody arrives at, having typed what a register costs into Google, and it has to answer that
   * in the first line rather than after a paragraph about why owning beats renting.
   *
   * <p>Every figure here already exists in `plans` and in the schema on the home page. Nothing new
   * is priced here and nothing may disagree: if a number changes it changes in all three places.
   */
  pricing: {
    eyebrow: 'Pricing',
    /**
     * The h1, and the query it is for.
     *
     * <p>What a restaurant types is close to "how much does a POS cost in Ethiopia", so the
     * heading keeps the thing and the place. What it cannot do is stop there: "What a sales
     * register costs in Ethiopia" is the headline of a market survey, and this page is one
     * vendor's price list. A reader who came for the first and found the second has been
     * answered, but not by the page they thought they were on.
     *
     * <p>So the brand goes in as the adjective rather than the subject. The query words survive
     * intact, the promise matches what follows, and the heading is still about the price rather
     * than about us — which is what "What Easymaz costs" would have made it.
     *
     * <p>If the market survey is ever worth writing, it is a guide and not this page, and it
     * needs competitors' prices that somebody has actually verified.
     */
    title: 'Easymaz cash register price in Ethiopia',
    /**
     * The search result's snippet, in the words the query uses. The lede runs past 155 characters
     * and a result would cut it mid-price, so the result gets its own sentence.
     */
    description:
      'Cash register price in Ethiopia: Core from 224,200 ETB, bought not rented. Turnkey equipment quoted on the day. VAT included.',
    lede: 'Pay once and Easymaz is yours. Choose Core or Turnkey. All prices include VAT.',
    /**
     * The counter, drawn, with a line to each thing on it. The switch shows which of them we bring
     * and which the restaurant brings, because that is the only difference between the packages.
     */
    setup: {
      label: 'What goes on your counter',
      switchLabel: 'Package',
      we: 'We provide',
      you: 'You provide',
      items: {
        terminal: 'POS terminal, 15-inch',
        minipc: 'Mini PC, runs Easymaz',
        drawer: 'Cash drawer',
        printer: 'Receipt printer, 80 mm',
        ups: 'UPS, backup power',
      },
    },
    /**
     * The two packages. Core first: it is the recommendation, since most restaurants already own a
     * printer and a drawer. The Core mini PC is one model, so it has a fixed price with a validity
     * date; Turnkey equipment varies by room and is quoted on the day.
     */
    packagesLabel: 'Two packages',
    packagesRecommended: 'Recommended',
    packagesWeLabel: 'We provide',
    packagesYouLabel: 'You provide',
    packagesPayLabel: 'Payment',
    packages: [
      {
        name: 'Core',
        forWho: 'Already have a receipt printer, cash drawer and UPS? Take Core.',
        price: '224,200 ETB',
        priceNote: 'Licence and mini PC, paid once',
        summary: 'We bring the mini PC. You bring the terminal, printer, drawer and UPS.',
        we: ['Easymaz licence, yours for good', 'Mini PC with Easymaz set up', 'Installation, quoted on the day'],
        you: ['POS terminal, 15-inch', 'Receipt printer: 80 mm, ESC/POS, USB or Ethernet', 'Cash drawer that plugs into the printer (RJ11)', 'UPS'],
        pay: ['Licence: 124,200, paid in full at signing', 'Mini PC: 100,000, before we order it'],
      },
      {
        name: 'Turnkey',
        forWho: 'Starting from nothing? We bring and install everything.',
        price: '124,200 ETB',
        priceNote: 'The same licence. Equipment and installation quoted on the day',
        summary: 'We bring and install all the equipment.',
        we: ['Easymaz licence, yours for good', 'Mini PC, 15-inch POS terminal, receipt printer, cash drawer, UPS', 'Room survey, installation and test'],
        you: ['Nothing but the counter'],
        pay: ['Licence: 124,200, paid in full at signing', 'Equipment and installation: quoted on the day, before we order it'],
      },
    ],
    packagesSpec: 'Mini PC: Intel N100 or N150, 16GB, 512GB NVMe, 2.5GbE. Price valid until 31 January 2027. With Core, we check your printer and drawer before we quote.',
    tableLabel: 'All prices',
    tableHead: { item: 'What', price: 'Price', note: 'Terms' },
    rows: [
      { item: 'Licence, Core or Turnkey', price: '124,200 ETB', note: 'Once, paid in full at signing. The same licence either way.' },
      { item: 'Mini PC, Core', price: '100,000 ETB', note: 'Once. Valid until 31 January 2027.' },
      { item: 'Installation, Core', price: 'Quoted', note: 'On the day. Not in the licence.' },
      { item: 'Equipment and installation, Turnkey', price: 'Quoted', note: 'On the day, installed and tested. Not in the licence.' },
      { item: 'Support, one restaurant', price: '17,250 ETB', note: 'A month. Optional. Paid 3, 6 or 12 months ahead.' },
      { item: 'Support, two or more', price: '15,525 ETB', note: 'A month, each restaurant. Optional.' },
      { item: 'Updates', price: 'Free', note: 'Tax Authority changes, security fixes and bug fixes, for as long as you have Easymaz. No renewal fee.' },
    ],
    faqLabel: 'Questions',
    /** The questions a first-time buyer asks, one or two sentences each. The schema carries them. */
    faq: [
      {
        q: 'What is the licence?',
        a: 'Your right to use Easymaz. You pay once and it is yours for good.',
      },
      {
        q: 'Do I pay again to renew the licence or get updates?',
        a: 'No. There is no renewal fee. Tax Authority changes, security fixes and bug fixes are free for as long as you have Easymaz, with or without support. New features may be offered later for a one-off price; you can say no and keep everything you have.',
      },
      {
        q: 'What if I stop paying for support?',
        a: 'Easymaz keeps working. Support is phone and on-site help, not the software.',
      },
      {
        q: 'Can I pay in parts?',
        a: 'No. The licence is paid once, in full, at signing, under both Core and Turnkey. Equipment is always paid before we order it. Support is paid a term ahead, and is optional.',
      },
      {
        q: 'What if my printer is not supported?',
        a: 'We check it before we quote. Easymaz prints to 80 mm ESC/POS printers over USB or Ethernet, and the drawer opens through the printer. If yours will not work, we quote a supported one.',
      },
      {
        q: 'Is the POS terminal included?',
        a: 'With Turnkey, yes: a 15-inch touchscreen. With Core you bring your own, and we check it before we install.',
      },
    ],
    /** The link from the home page's pricing section to this page. */
    fromHome: 'See the full price',
    /** The PDF of this page's prices. See priceSheetPath() in routes.ts. */
    sheet: {
      link: 'Download this price list (PDF)',
      title: 'Easymaz cash register price list, Ethiopia',
      issued: 'Issued',
      contact: 'Call or write',
    },
  },
  /**
   * The QR menu page.
   *
   * <p>Written against a market rather than against a feature list. The menu products in Addis are
   * free or nearly free, and they are good at the thing they do, so a page claiming Easymaz has a
   * better QR menu would be both unconvincing and beside the point. What it says instead is what
   * the menu is wired to: the order reaches the kitchen and the sale reaches the register, which
   * is the sentence none of them can write.
   *
   * <p>Nothing here is a new claim. The four steps, the photographed menu and the receipt are all
   * on the home page already; this page is the one place they are told as a single story about the
   * menu, for a reader who searched for a menu.
   */
  qrMenu: {
    eyebrow: 'QR menu',
    title: 'A QR menu that takes the order',
    // The lede runs past 160 characters, so the search result gets its own sentence.
    description:
      'A code on every table, the menu in Amharic and English, the order straight to the kitchen and the register. Part of the register, not a separate bill.',
    lede:
      'Diners scan the code on the table, order in Amharic or English, and the order goes straight to the kitchen and the register. Included, not a separate bill.',
    shotsLabel: 'What the diner holds',
    shotsNote: 'Easymaz in use. The café on these screens is our demonstration restaurant.',
    menuAlt:
      'The QR menu on a phone: categories and dishes with prices, in the language the diner chose.',
    orderAlt:
      'An order on a phone: two shiro and a coffee for table 7, with the total before it is sent.',
    receiptAlt: 'The receipt for table 7: TIN, VAT, FS and MRC at the top, VAT on top of the subtotal, total 621.00.',
    kitchenAlt:
      'The kitchen board: the order for table 7 on a ticket, with what is still to make beside it.',
    dinerLabel: 'What the diner does',
    diner: [
      'Scans the code on the table.',
      'Reads the menu in Amharic or English.',
      'Sends the order, or gives it to a waiter.',
    ],
    kitchenLabel: 'Where the order goes',
    kitchen: [
      'It prints in the kitchen and at the bar.',
      'The board shows what is still to make.',
      'The cashier takes cash or mobile payment and prints the receipt, with your TIN, VAT, FS and MRC.',
    ],
    photoLabel: 'Your menu, from a photograph',
    photoBody:
      'Photograph the paper menu and Easymaz reads in the categories, items and prices, in Amharic and English. No typing.',
    /**
     * The distinction, on the page most likely to be read by somebody who has not made it.
     *
     * <p>It is the guide's argument in three sentences, with the guide linked rather than
     * summarised away: a reader who wants the reasoning should get the page that has it, and a
     * crawler should see the commercial page and the explainer pointing at each other.
     */
    notLabel: 'A menu is not a register',
    notBody:
      'A digital menu shows what you sell. A sales register records the sale, shows who took the money and prints a receipt with your tax details. A menu alone does not meet Directive 1142/2026.',
    notLink: 'Read why a QR menu is not a sales register',
    faqLabel: 'What diners and owners ask',
    faq: [
      {
        q: 'Does the diner need to install anything?',
        a: 'No. The menu opens in the phone’s browser from the code on the table.',
      },
      {
        q: 'Is the menu in Amharic?',
        a: 'Amharic and English. The diner chooses; you keep one menu.',
      },
      {
        q: 'Is the QR menu a separate monthly fee?',
        a: 'No. It comes with Easymaz, which you buy once.',
      },
    ],
    /** The link from the home page's four steps to the page about step one. */
    fromHome: 'What the QR menu does',
    priceLink: 'What a sales register costs',
  },
  /**
   * The register itself, as a page.
   *
   * <p>The second query this market types after the menu — "ካሽ ሬጅስተር", "cash register", "POS
   * machine" — and the one the home page was answering by being the home page. That is a problem:
   * a document answering a generic query with a brand argument competes with itself, and the
   * reader typing the generic query has not heard of Easymaz yet.
   *
   * <p>So the home page keeps the argument — why counting every birr is worth 124,200 — and this
   * page answers the question underneath it: what the thing is, what physically arrives, what each
   * person in the restaurant sees, what it prints, and what it does on the evening the power goes.
   * Facts, in the order somebody deciding would ask for them. Every one of them is already claimed
   * somewhere on this site; nothing new is asserted here.
   */
  register: {
    eyebrow: 'The register',
    /** The footer's label. A footer is a signpost, and a signpost is one or two words. */
    navLabel: 'Register',
    title: 'Cash register machine in Ethiopia: what arrives',
    description:
      'Cash register machine for restaurants in Ethiopia: prints TIN, VAT, FS and MRC on every receipt, records each sale by cashier. Installed in Addis Ababa.',
    lede:
      'Five pieces on your counter, installed and tested with you. It records every sale under the name of whoever took the money, and prints your TIN, VAT, FS and MRC on every receipt. Registration under Directive 1142/2026 is built in and switches on when the Ministry of Revenues publishes its specification.',
    arrivesNote:
      'Mini PC: Intel N100 or N150, 16GB, 512GB NVMe, 2.5GbE. We build your menu from a photo of the paper one, and install in one evening.',
    rolesLabel: 'What each person sees',
    roles: [
      { name: 'Owner', body: 'Reports, the menu, prices and staff accounts.' },
      { name: 'Cashier', body: 'Takes payment, prints receipts, closes the register.' },
      { name: 'Waiter', body: 'Takes orders at the table and sees which seats are free.' },
      { name: 'Kitchen', body: 'Works the kitchen screen and marks orders ready.' },
    ],
    rolesNote: 'Nobody shares a login, so nobody shares the blame.',
    printsLabel: 'What it prints',
    prints: [
      'Your TIN, your VAT number, the FS number and the machine registration code, on the slip and on the customer’s phone.',
      'The date in the Ethiopian calendar.',
      '15% VAT on top of the subtotal, never inside it. A restaurant that is not VAT-registered charges nothing.',
      'Every receipt, cancellation and refund into a log that exports for an inspection.',
    ],
    outageLabel: 'The evening the power goes',
    outage: [
      'It keeps selling. The UPS carries the machine and the printer.',
      'Paper invoices are entered and tracked against the 72 hours the law gives you to file them.',
      'A fault reported by phone is answered within two hours.',
    ],
    closingLabel: 'What it tells you at closing time',
    closing: [
      'Orders taken, cash taken, mobile payment taken and what is still owed, per waiter and per cashier.',
      'Top items, your busiest hours, the average order.',
      'Any period exported to Excel, up to a year at a time, with your TIN and licence numbers on the sheet.',
    ],
    faqLabel: 'What owners ask',
    faq: [
      {
        q: 'Is Easymaz a machine or software?',
        a: 'Both, bought separately. The licence is permanent. The equipment is quoted on the day: the mini PC alone with Core, everything with Turnkey.',
      },
      {
        q: 'Does it work without the internet?',
        a: 'Yes. Sales are recorded in the restaurant, not in the cloud, so it keeps taking orders and printing receipts.',
      },
      {
        q: 'How long before staff can use it?',
        a: 'One evening. We build the menu from a photo and set up every account while we install.',
      },
    ],
    priceLink: 'What it costs',
    /** To the guide, whose title is the query this page also collects. */
    guideLink: 'Cash register machine prices, compared',
    menuLink: 'The QR menu it comes with',
    /** The link from the home page's section about who uses the register. */
    fromHome: 'What arrives, and what each person sees',
  },
  /**
   * The labels a venue page is framed with. The argument itself lives in src/content/venues.ts,
   * because it differs per room; these are the parts that do not.
   */
  venues: {
    eyebrow: 'The register, by the room',
    faqLabel: 'What owners ask',
    otherLabel: 'Other rooms',
    registerLink: 'What arrives, and what each person sees',
    priceLink: 'What it costs',
    /** The label over the set, on the register page that the set hangs under. */
    fromRegister: 'What it looks like in your room',
    fromRegisterNote:
      'A bar, a hotel and a counter buy this for three different reasons. Each has a page that says which one, and what the register does not do there.',
  },
  /**
   * Addis Ababa, where the survey and the installation actually happen.
   *
   * <p>"ካሽ ሬጅስተር አዲስ አበባ" and "POS system Addis Ababa" are the two highest-intent searches this
   * business can answer, and until this page every answer the site gave was national: a product
   * sold in Ethiopia, by nobody in particular, from nowhere in particular. What closes a sale here
   * is that somebody drives to the restaurant. That is a claim about a place and it needed a page.
   *
   * <p>Nothing on it is new. Every fact is one the price page, the register page or the contact
   * section already carries — this page's work is to say them in the order somebody asks them when
   * the question is "will you come to me".
   */
  addis: {
    eyebrow: 'Addis Ababa',
    navLabel: 'Addis Ababa',
    title: 'Cash register installed in Addis Ababa',
    description:
      'Cash register for cash and mobile payment, installed at your restaurant in Addis Ababa: we survey, install, test with you and come back when it breaks.',
    lede:
      'We come to your restaurant, measure the room, install and test with you, and come back when something breaks.',
    visitLabel: 'What happens, in order',
    visit: [
      'Tell us where you are and what you sell. We call back Monday to Saturday, 8:30 to 18:30.',
      'We visit and look at the counter, the kitchen and the power.',
      'We quote the equipment on the day. The quote holds 30 days.',
      'We build your menu from a photo of the paper one, in Amharic and English.',
      'We install, test with you and set up an account for each person. One evening.',
    ],
    visitNote: 'A fault reported by phone is answered within two hours.',
    localLabel: 'What being in the city changes',
    local: [
      'No call-out fee inside Addis.',
      'If a fault needs a person, a person comes.',
      'Menu, register and reports in Amharic and English.',
      'Payment in cash, and Chapa for cards and mobile money.',
    ],
    outsideLabel: 'Outside Addis',
    outside: 'We install outside the city too. Travel is quoted on top, and we tell you the cost before you commit.',
    faqLabel: 'What owners here ask',
    faq: [
      {
        q: 'Do you install in Addis yourselves, or through a reseller?',
        a: 'Ourselves. The same people survey, install and answer the phone.',
      },
      {
        q: 'How long does the installation take?',
        a: 'One evening for one restaurant, menu and staff accounts included.',
      },
      {
        q: 'Is there a charge for the visit inside Addis?',
        a: 'No. Outside Addis, travel is quoted on top.',
      },
    ],
    registerLink: 'What arrives, and what each person sees',
    priceLink: 'What it costs',
  },
  guides: {
    eyebrow: 'Guide',
    /** The footer's label. `indexTitle` is a sentence and was being used as a link. */
    navLabel: 'Guides',
    updated: 'Updated',
    indexTitle: 'Guides to the rules a restaurant sells under',
    indexLede:
      'Plain explanations of the directives and duties that apply to a café or restaurant in Ethiopia, written from the instruments themselves.',
    /**
     * The label over the other guides, at the foot of one.
     *
     * <p>A reader who finished a guide is the reader most likely to want the next one, and a
     * crawler following the set learns that these three pages are about one subject rather than
     * three unrelated pages that happen to share a folder.
     */
    related: 'The other guides',
    ctaLabel: 'Where this comes from',
    ctaBody:
      'Easymaz is a sales register built for these rules rather than adapted to them, in Amharic and English.',
    ctaLink: 'See what it does',
  },
  /**
   * The mid-page call to action. It says what happens next rather than repeating what the product
   * is: a buyer at this point on the page knows what it does and wants to know how it arrives.
   */
  /**
   * The switching cost, answered where it is felt.
   *
   * This said "Somebody comes, measures the room, and installs it", which is true and answers a
   * question nobody was asking. What stops a restaurant changing register is not the visit; it is the
   * evening somebody imagines spending typing two hundred dishes into a machine in two languages.
   * That is the real adoption barrier in this trade, and the answer to it — photograph the paper
   * menu and it reads itself back — was buried at the bottom of the page in the contact block,
   * where it read as a nicety rather than as the reason the switch is survivable.
   *
   * "One evening, not one week" is the whole claim, and it is the one a competitor cannot copy by
   * writing it down.
   */
  /**
   * The questions a restaurant asks before it asks anything else, answered on the page.
   *
   * <p>The home page has carried a FAQPage graph since it was written and not one of its answers
   * appeared on the page. Structured data that a reader cannot find is the one kind Google takes
   * a result away over, and an Amharic visitor got no graph at all, because the graph was English
   * prose typed into index.html and the build stripped it rather than serve English answers to an
   * Amharic query. Both problems have the same fix: the answers live here, in both languages, the
   * page renders them, and the graph is built from the same list.
   *
   * <p>Every question is a query. What the thing does, whether it satisfies the directive, which
   * payments it takes, whether it speaks Amharic, what it costs and whether it survives an outage
   * are what an owner types before they have a brand to type, and this is the document with the
   * standing to answer them.
   */
  faq: {
    eyebrow: 'Questions',
    title: 'What a restaurant asks first.',
    /** One or two sentences each. The FAQPage schema carries these words. */
    items: [
      {
        q: 'What does Easymaz do?',
        a: 'It is a sales register for cafés and restaurants in Ethiopia. It takes orders, prints in the kitchen, takes payment, prints the receipt and reports who took what.',
      },
      {
        q: 'Are Easymaz receipts compliant with Directive 1142/2026?',
        a: 'Not yet. A Directive receipt is registered with the Ministry of Revenues in real time, and the Ministry has not yet published how. Every Easymaz receipt carries your TIN, VAT number, FS and MRC and every sale is logged; registration is built in and switches on when the specification is out.',
      },
      {
        q: 'Does Easymaz keep working when the power or the line goes down?',
        a: 'Yes. It runs in the restaurant, and the UPS keeps it going through a power cut.',
      },
      {
        q: 'Which payments does Easymaz support?',
        a: 'Cash, and Chapa for cards and mobile money.',
      },
      {
        q: 'Is Easymaz available in Amharic?',
        a: 'Yes. The menu, the register and the reports are in Amharic and English. Receipt printers have no Amharic letters, so the printed receipt spells Amharic item names in Latin letters.',
      },
      {
        q: 'How much does a restaurant POS cost in Ethiopia?',
        a: 'Easymaz Core is 224,200 ETB for the licence and mini PC. Turnkey is the same licence, 124,200 ETB, plus equipment and installation quoted on the day. VAT included.',
      },
    ],
  },
  cta: {
    eyebrow: 'What happens next',
    title: 'Your menu, from a photograph.',
    body: 'Photograph the paper menu and Easymaz reads it back: categories, items and prices, in Amharic and English. Then somebody comes, measures the room, installs the machine and tests it with you. One evening, not one week.',
  },
  /**
   * The page a mistyped or retired URL lands on.
   *
   * <p>Vercel answered those with its own 404 — a correct status code and a dead end. A visitor who
   * followed a stale link to this site left it, and a crawler that found one learned nothing about
   * what else is here. This is the same status code with the four documents named on it.
   */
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
