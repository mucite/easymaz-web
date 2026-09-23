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
      'Cash register for cafés and restaurants in Ethiopia. Names who took every birr, prints Directive 1142/2026 receipts, runs through outages. Bought, not rented.',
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
     * what the software does; "receipt legal" is what the owner is exposed on. Two mechanisms in a
     * headline leaves the reader to work out the consequence, and a headline is the one line on a
     * page that cannot afford to be worked out.
     *
     * Six words, and it survives the switch to Amharic without a change of register, which an
     * imperative — "Take the money. Keep the record." — does not: imperative marketing copy is not
     * idiomatic Amharic, and half of this audience reads the Amharic document.
     */
    title: 'Every birr counted. Every receipt legal.',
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
     *  2. A receipt that is right here, in Amharic. The detail — TIN, VAT number, Ethiopian date —
     *     belongs further down the page where there is room to be believed; up here it is enough
     *     that it is the receipt the law asks for and it is not in English only.
     *  3. Power and internet both fail, routinely. A register that stops is a shop that stops.
     *  4. Yours outright. Every competing register here is rented by the month, and this is the
     *     fact that most changes what a buyer thinks they are comparing.
     */
    body: 'Names who took the money. Prints the receipt the law asks for, in Amharic. Keeps selling when the power and the internet go. Yours outright — no monthly rent.',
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
     * restaurant owner deciding whether to spend 171,350 birr wants to see the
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
     * The page used to open on "the monthly rate" because the product was a subscription. It is a
     * sale now — the system is sold outright and the fee buys support — and the heading has to say
     * so before the reader meets a figure with "per month" under it, or they will read the monthly
     * number as the whole price.
     *
     * This said the change followed from Easymaz being "licensed under Directive 1142/2026 as a
     * supplier". It does not, and Easymaz is not: a submission is being prepared. The sentence was
     * in a comment rather than in copy, which is the only reason it never shipped — and a comment
     * is where next year's copy gets written from. See the accreditation section in the README for
     * what may be said and when.
     */
    /*
     * The word "till" is the one thing on this page allowed to say it, because it is the rule:
     * British, technical, and it names one thing in a product that also takes mobile
     * money, cards and QR orders. The sentence also buried its own point in a subordinate clause:
     * what a reader needs is that stopping the fee does not stop the system, said in that order.
     */
    body: 'The system is yours outright for one payment. The monthly fee is support — stop paying it and Easymaz keeps working.',
    perMonth: 'per month, support',
    perMonthPerLocation: 'per branch, per month, support',
    /*
     * This line sits under the rate on every card and it is not optional.
     *
     * A card reading "15,000 / per month" beside a competitor's subscription is a card that has
     * quietly hidden a 138,000 licence, and a buyer who finds it on the phone call has been sold
     * to. The rate and the thing the rate does not include are one thought, so they are printed as
     * one.
     */
    licenceNote: 'plus the licence once, from 124,200 ETB',
    /*
     * The same sentence is wrong on the Enterprise card, which is why there are two.
     *
     * The licence is per premises: each branch is its own Box, its own FS number and machine
     * registration code, its own installation. A chain buying three branches buys three systems.
     * "Plus 138,000 once" beside a per-branch rate reads as one licence covering the whole chain,
     * which understates a three-branch purchase by 276,000 — the largest number on the page, wrong,
     * on the card belonging to the customer who spends the most.
     */
    licenceNotePerLocation: 'plus a licence once per branch, from 124,200 ETB',
    /*
     * VAT, said once and said plainly.
     *
     * Every figure on this page is exclusive of it, and a page that quotes six-figure sums without
     * saying so is inviting the reader to work out the wrong total — the same omission the licence
     * note above exists to close. It carries the answer to the objection with it: nearly every
     * restaurant the Directive reaches is VAT-registered, and a registered buyer recovers the tax,
     * so the fifteen per cent is a cash-flow question for them rather than a cost.
     */
    vatNote: 'Every figure on this page includes 15% VAT. If you are VAT-registered you reclaim it in the normal way.',
    /**
     * A figure and then the short lines that qualify it, rather than a paragraph. A price is
     * scanned before it is read, so each note leads with its figure and the sentences are cut to
     * one clause each. Keep the em dashes out of these: a dash inside a sentence about money makes
     * a reader stop to work out whether what follows is an aside or a condition.
     */
    /*
     * Three numbers, in the order a buyer meets them.
     *
     * The licence leads, because it is the whole difference between this and every subscription in
     * Addis and it is the reason the monthly figure is low. Then what they actually hand over on
     * day one, which is the number that decides whether the conversation continues. Then what it
     * has to earn back.
     *
     * No invented statistic anywhere here. What is offered is multiplication the reader can do on a
     * figure they supply themselves: 15,000 / 30 is 500 a day, and 400 x 2 x 30 is 24,000. Both
     * sums are true; neither is a claim about their restaurant.
     */
    termsLabel: 'Support, if you want it',
    termsFigure: '17,250 ETB',
    termsFigureNote: 'A month, and optional',
    /*
     * One price, and a discount described as one.
     *
     * This read "Pay it at signing for 108,000, or spread it over twelve months at 10,000", which
     * puts two numbers in front of a reader without saying which is the price. The answer is that
     * 138,000 is the price and 13,800 is what comes off for paying at signing, so the line says
     * that in that order.
     */
    termsLines: [
      '15,525 a month for each restaurant, once you have two or more.',
      'Bought three, six or twelve months at a time, paid in advance.',
      'Take none, or stop later. Easymaz goes on registering sales either way.',
    ],
    setupLabel: 'What it costs to open',
    setupFigure: 'From 199,200 ETB',
    setupFigureNote: 'Core: licence and mini PC',
    /*
     * What it takes to open, and support is not in it.
     *
     * This led with 171,350 — equipment plus a first quarter of support — which quietly made support
     * part of the price of starting. It is not: the equipment and the licence are what commission a
     * restaurant, and a customer may take no support at all and still trade, which is the whole
     * meaning of a perpetual licence. Quoting a figure that bundles support describes a subscription
     * with a deposit, and that is the thing this model exists not to be.
     *
     * The figure is the licence, not a total: equipment is imported, so it is quoted on the day.
     */
    setupLines: [
      'Core: licence 124,200 and mini PC 75,000. You bring the rest.',
      'Turnkey: licence 138,000 and all equipment, installed.',
      'Licence in full, or two payments of 69,000 six months apart.',
      'Turnkey equipment quoted on the day. Equipment is paid before we order it.',
    ],
    /*
     * The earn-back, set against what they actually pay rather than the smallest part of it.
     *
     * This said "under 500 a day, on 15,000 a month" and offered two 400 ETB tables an evening —
     * 24,000 a month, 800 a day — as the thing that covers it. The comparison was true of the old
     * 23,000 subscription and is not true of the first year here: licence instalment and support
     * together are 25,000 a month, which is 833 a day, and 800 does not cover 833. Quoting the
     * support fee alone would have hidden that behind the smallest of the three sums a restaurant
     * pays, on the one note whose whole purpose is to be checkable.
     *
     * So both figures are given, and the tables go from two to three: 400 x 3 x 30 is 36,000 a
     * month, which covers the first year and the years after it. Still multiplication the reader
     * can do on a number they supply themselves, and still no leakage statistic anywhere.
     */
    roiLabel: 'What it has to earn back',
    roiFigure: 'Under 975 ETB',
    roiFigureNote: 'A day, in the first year',
    roiLines: [
      'Year one is 28,750 a month: the licence spread across twelve, and 17,250 of support.',
      'Over thirty days that is the figure above. After year one only support is left: under 600.',
      'Three 400 ETB tables an evening that never reach the register is 36,000 a month.',
      'Arithmetic, not a promise.',
    ],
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
        price: '17,250',
        // Explicit rather than absent: the dictionary's type is inferred from this
        // literal, and a field on only one plan makes the two plans different shapes.
        perLocation: false,
        forWho: 'A restaurant with a kitchen.',
        // The whole list, not the difference. It used to name only what it added to Starter,
        // which was right while Starter sat above it on the page and is a half-described
        // product now that it is the first thing a buyer reads.
        /*
         * Ordered by what a menu app cannot do, not by what is easiest to say.
         *
         * This opened on "QR menu for customers" and "Unlimited menu items" — the two lines every
         * free competitor in Addis also prints. A reader comparing lists met the commodity first
         * and the register second. The register, the named accounts and the printed receipt lead now;
         * the menu is last, where an included extra belongs.
         */
        features: [
          'Order taking on the register',
          'Waiter and cashier accounts',
          'Receipt printing',
          'Sales reports',
          'Kitchen screen',
          'Kitchen staff accounts',
          'Table assignment',
          'Late order alerts',
          'Mobile payments',
          'Unlimited tables and staff',
          'QR menu for customers',
          'Unlimited menu items',
        ],
        users: 'Unlimited',
        locations: '1',
      },
      {
        name: 'Enterprise',
        price: '15,525',
        perLocation: true,
        forWho: 'A chain, on one account.',
        // Not "unlimited staff" and "unlimited tables" — those are the two figures printed
        // directly above, and a card that lists its own stats back as features reads as padding.
        // What the tier adds is the branches and how they are run.
        features: [
          'Every branch on one account, however many',
          'Switch between branches from one login',
          'Each branch keeps its own register, menu and staff',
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
    answerWithin: 'A fault reported by telephone is answered within two hours.',
    /*
     * The article, in the order a restaurant meets it: what the answer gets them first, the
     * citation second. It read as one sentence ending "the confirmation Directive 1142/2026
     * Article 22(1)(b)(1) turns on", which asks somebody to hold a clause number in their head
     * before being told what it buys them — and what it buys them is the whole point of the line.
     */
    answerWithinNote: 'Where we cannot fix it in that time, what you get is a confirmation saying so — and under Article 22(1)(b)(1) of Directive 1142/2026 that confirmation is what lets you invoice on paper until the system is back.',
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
      'Cash register price in Ethiopia: Core from 199,200 ETB, bought not rented. Turnkey equipment quoted on the day. VAT included.',
    lede:
      'Bought, not rented. Two packages: Core if you have your own printer, drawer and UPS, Turnkey if you want everything installed. Core is 199,200 with the mini PC. Turnkey equipment is quoted on the day. All prices include VAT.',
    /**
     * The two packages. Core first: it is the recommendation, since most restaurants already own a
     * printer and a drawer. The Core mini PC is one model, so it has a fixed price with a validity date; Turnkey equipment varies by room and is quoted on the day.
     */
    packagesLabel: 'Two packages',
    packagesRecommended: 'Recommended',
    packagesWeLabel: 'We provide',
    packagesYouLabel: 'You provide',
    packagesPayLabel: 'Payment',
    packages: [
      {
        name: 'Core',
        forWho: 'You have a printer, drawer and UPS, or will buy them.',
        price: '199,200 ETB',
        priceNote: 'Licence and mini PC, at signing',
        we: [
          'Licence, permanent',
          'Mini PC with Easymaz installed',
          'Installation, quoted on the day',
        ],
        you: ['Tablet and stand', '80 mm thermal printer', 'Cash drawer', 'UPS'],
        pay: ['Licence: 124,200 at signing, or 2 × 69,000', 'Mini PC: 75,000, paid before we order it'],
      },
      {
        name: 'Turnkey',
        forWho: 'We survey, import, install and test everything.',
        price: '138,000 ETB',
        priceNote: 'Licence, plus equipment quoted on the day',
        we: [
          'Licence, permanent',
          'Mini PC, tablet stand, 80 mm thermal printer, cash drawer, UPS',
          'Survey, installation and test',
        ],
        you: ['Tablet'],
        pay: ['Licence: 138,000 at signing, or 2 × 69,000', 'Equipment: quoted on the day, paid before we order it'],
      },
    ],
    packagesSpec: 'Mini PC: Intel N100 or N150, 16GB, 512GB NVMe, 2.5GbE. Mini PC price valid until 31 January 2027. Quotes hold 30 days.',
    /** The table: one line per thing a restaurant is actually charged for. */
    tableLabel: 'Every charge, in one table',
    tableHead: { item: 'What', price: 'Price', note: 'Terms' },
    rows: [
      {
        item: 'Licence, Core',
        price: '124,200 ETB',
        note: 'Once, permanent. At signing, or 2 × 69,000 six months apart.',
      },
      {
        item: 'Licence, Turnkey',
        price: '138,000 ETB',
        note: 'Once, permanent. At signing, or 2 × 69,000 six months apart.',
      },
      {
        item: 'Mini PC, Core',
        price: '75,000 ETB',
        note: 'Once. Valid until 31 January 2027. Paid before we order it.',
      },
      {
        item: 'Other equipment',
        price: 'Quoted',
        note: 'Core: installation. Turnkey: everything installed. Paid before we order it.',
      },
      {
        item: 'Support, Professional',
        price: '17,250 ETB',
        note: 'A month, for one restaurant. Bought three, six or twelve months at a time in advance, so the shortest term is 51,750.',
      },
      {
        item: 'Support, Enterprise',
        price: '15,525 ETB',
        note: 'A month for each restaurant, once you have two or more on one account.',
      },
    ],
    faqLabel: 'What buyers ask',
    /**
     * Four questions, and every answer is a fact already on the page rather than a position.
     *
     * <p>They are the four a caller asks before anything else, in the order they ask them, and
     * they are here rather than on the home page because they are questions about money. The
     * schema on this page carries the same four, so a result that answers one of them in the
     * search page itself is answering it in these words.
     */
    faq: [
      {
        q: 'Does Easymaz stop working if I stop paying for support?',
        a: 'No. The licence is permanent and the system is yours: it goes on taking orders, printing receipts and registering sales whether or not a support term is running. Support buys the people, not the software.',
      },
      {
        /*
         * The charge with the weakest stated justification, answered where it is being decided.
         *
         * The directive's part in this was written on the register page and in the support line,
         * which is to say on two documents nobody reads while comparing prices. A monthly fee with
         * no argument attached reads as a subscription by another name — and that is the one thing
         * this pricing exists not to be.
         */
        q: 'What is the support fee actually for?',
        a: 'Two things the directive puts on it, and one it does not. Article 14(1)(e) of Directive 1142/2026 requires an accredited supplier to run an organised support centre reachable by website and telephone: no desk, no accreditation, and a system nobody may lawfully register a sale through. Article 22(1)(b)(1) is the one you will meet in an outage: where a fault cannot be fixed within two hours, our written confirmation that it cannot is what lets you invoice on paper until the system is back. That confirmation is not part of what the support fee buys and never was — it is your cover under the directive, and you get it whether or not a support term is running. What the fee buys is how fast the answer comes and the hours it comes in. The third thing is not law, it is arithmetic: the line is answered every day from 8:00 to 22:00 when a restaurant cannot sell, which is ninety-eight hours a week and more people than one. That is what 17,250 a month pays for, and it is why the figure is what it is rather than a number chosen to look small.',
      },
      {
        q: 'Can the licence be paid in instalments?',
        a: 'Yes: two payments of 69,000, six months apart. Equipment is paid in full before we order it.'
      },
      {
        q: 'Why is Turnkey equipment quoted on the day?',
        a: 'It is imported and fitted to the room, so its cost moves. The Core mini PC is one model, so it has a fixed price until 31 January 2027.',
      },
      {
        q: 'Is VAT included in these prices?',
        a: 'Yes. Every figure on this page includes 15% VAT. A VAT-registered restaurant reclaims it in the normal way.',
      },
      {
        // The one thing in the package a buyer finds out about late unless it is asked and answered
        // here. A cost that appears after a quote is the cost a customer remembers.
        q: 'Is the tablet included?',
        a: 'No. The stand that holds it is, and so are the mini PC, the printer, the drawer and the UPS — but the tablet the cashier works on you buy yourself. Almost every restaurant already has one, and the ones that do not can buy it anywhere, which is why we do not mark it up. Tell us at the survey what you have and we will say whether it will do the job.',
      },
      {
        q: 'What does the equipment charge cover?',
        a: 'Core: the mini PC (75,000) and installation. Turnkey: mini PC, tablet stand, 80 mm thermal printer, cash drawer and UPS, surveyed, installed and tested. The tablet is never included.',
      },
    ],
    /** The link from the home page's pricing section to this page. */
    fromHome: 'See the full price',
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
      'A code on every table, the menu in Amharic and English, and the order goes straight to the kitchen and onto the register. The menu is part of the sales register, not a separate product with a separate bill.',
    shotsLabel: 'What the diner holds',
    shotsNote: 'Easymaz in use. The café on these screens is our demonstration restaurant.',
    menuAlt:
      'The QR menu on a phone: categories and dishes with prices, in the language the diner chose.',
    orderAlt:
      'An order on a phone: two shiro and a coffee for table 7, with the total before it is sent.',
    kitchenAlt:
      'The kitchen board: the order for table 7 on a ticket, with what is still to make beside it.',
    dinerLabel: 'What the diner does',
    diner: [
      'Scans the code on the table.',
      'Reads the menu in Amharic or English, whichever they choose.',
      'Sends the order themselves, or gives it to a waiter who takes it on the register.',
    ],
    kitchenLabel: 'Where the order goes',
    kitchen: [
      'It prints in the kitchen and at the bar.',
      'The board shows what is still to make.',
      'The cashier settles it in cash or by mobile payment, and the receipt carries the TIN, the VAT number, the FS number and the machine registration code.',
    ],
    photoLabel: 'Your menu, from a photograph',
    photoBody:
      'Photograph the paper menu and Easymaz reads it back: categories, items and prices, in Amharic and English. Nobody spends an evening typing two hundred dishes into a machine.',
    /**
     * The distinction, on the page most likely to be read by somebody who has not made it.
     *
     * <p>It is the guide's argument in three sentences, with the guide linked rather than
     * summarised away: a reader who wants the reasoning should get the page that has it, and a
     * crawler should see the commercial page and the explainer pointing at each other.
     */
    notLabel: 'A menu is not a register',
    notBody:
      'A digital menu shows what you sell. A sales register records that you sold it, names who took the money and prints the receipt the law asks for. A restaurant that has digitised its menu has not, by doing so, done anything about Directive 1142/2026.',
    notLink: 'Read why a QR menu is not a sales register',
    faqLabel: 'What diners and owners ask',
    faq: [
      {
        q: 'Does the diner need to install anything?',
        a: 'No. The menu opens in the phone’s browser from the code on the table.',
      },
      {
        q: 'Is the menu in Amharic?',
        a: 'In Amharic and in English. The diner chooses, and the same menu serves both without a second version to keep up to date.',
      },
      {
        q: 'Is the QR menu a separate monthly fee?',
        a: 'No. It is part of the system, and the system is bought once rather than rented. There is no bill for the menu on its own.',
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
   * <p>So the home page keeps the argument — why counting every birr is worth 138,000 — and this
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
      'Cash register machine for restaurants in Ethiopia: records cash and mobile payment under the cashier’s name, prints Directive 1142/2026 receipts.',
    lede:
      'A mini PC on the counter, a stand over the drawer for your own tablet, an 80 mm thermal receipt printer, a cash drawer and a UPS — surveyed for the room, installed and tested before anybody sells through it. What runs on them records every sale under the name of whoever took the money, and prints the receipt Directive 1142/2026 asks for.',
    arrivesLabel: 'What arrives',
    arrives: [
      'A mini PC (Intel N100 or N150, 16GB, 512GB NVMe, 2.5GbE), which the register runs on.',
      'A stand over the cash drawer, for the tablet the cashier works on. The tablet is not in this charge — you buy that one yourself.',
      'An 80 mm thermal receipt printer.',
      'A cash drawer, which the printed receipt opens.',
      'A UPS, so a power cut is not the end of the evening.',
      'A survey of the room first, then installation, then a test with you before handover.',
    ],
    arrivesNote:
      'That is Turnkey. With Core, only the mini PC arrives. Photograph the paper menu and Easymaz reads it back: categories, items and prices, in Amharic and English. One evening, not one week.',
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
      'A fault reported by telephone is answered within two hours. Where it cannot be fixed in that time we confirm as much, and Article 22(1)(b)(1) makes that confirmation what lets you invoice on paper until the system is back.',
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
        a: 'It goes on taking orders, printing receipts and recording sales. Sales are recorded on the register in the restaurant rather than in the cloud, and paper invoices raised during an outage are tracked against the 72 hours you have to file them afterwards.',
      },
      {
        q: 'How long before staff can use it?',
        a: 'The menu is built from a photograph of the paper one, and the roles are set up during the installation visit. One evening, not one week.',
      },
    ],
    priceLink: 'What it costs',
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
      'Somebody drives to your restaurant, measures the room, installs the machine and tests it with you before anybody sells through it — then comes back when it breaks. That is what buying a register in this city should mean, and it is why the first question we ask is where you are.',
    visitLabel: 'What happens, in order',
    visit: [
      'You tell us where the restaurant is and what you sell. We call back Monday to Saturday, 8:30 to 18:30.',
      'We come and look at the room: where the counter goes, where the kitchen and the bar print, what the power does in the evening.',
      'We quote the equipment on the day, and the quote is held for thirty days.',
      'We photograph your paper menu and Easymaz reads it back — categories, items and prices, in Amharic and English.',
      'We install it, test it with you, and set up an account for every person who will use it. One evening, not one week.',
    ],
    visitNote:
      'A fault reported by telephone afterwards is answered within two hours. Where it cannot be fixed in that time we confirm as much, and Article 22(1)(b)(1) makes that confirmation what lets you invoice on paper until the system is back.',
    localLabel: 'What being in the city changes',
    local: [
      'No call-out fee inside Addis. Survey and installation are in the equipment quote.',
      'Where a fault needs a person rather than a telephone call, a person comes.',
      'The menu, the register, the receipts and the reports are in Amharic and English, and receipts are dated in the Ethiopian calendar.',
      'Payment is cash and Chapa, which settles cards and the mobile money your customers are already using.',
      'Nothing has a start date yet. Article 29 leaves commencement to a schedule the Authority has not published for this sector, so no café in Addis is late for anything today — which is the whole argument for choosing once rather than quickly.',
    ],
    outsideLabel: 'Outside Addis',
    outside:
      'We install outside the city too. The difference is travel: it is quoted on top of the commissioning charge, on the day, and what it comes to depends on the city and on how long the room takes. Tell us where you are and we will say what it adds before you commit to anything.',
    faqLabel: 'What owners here ask',
    faq: [
      {
        q: 'Do you install in Addis yourselves, or through a reseller?',
        a: 'Ourselves. The people who survey the room are the people who install the machine and the people who answer the telephone when it stops working.',
      },
      {
        q: 'How long does the installation take?',
        a: 'One evening for a single restaurant. That includes building the menu from a photograph of the paper one and setting up an account for each person who will use it, so staff can work the next service rather than train for a week.',
      },
      {
        q: 'Is there a charge for the visit inside Addis?',
        a: 'No. Survey and installation are in the equipment quote. Outside Addis, travel is quoted on top.',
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
    items: [
      {
        q: 'What does Easymaz do?',
        a: 'Easymaz is a complete sales register for a café or restaurant in Ethiopia. Customers order from a QR menu at the table or a waiter takes the order; it prints in the kitchen and at the bar, settles in cash or by mobile payment through Chapa, prints a receipt, and reports what every member of staff took.',
      },
      {
        q: 'Are Easymaz receipts compliant with Directive 1142/2026?',
        a: 'Easymaz is built to the Directive rather than adapted to it. Every receipt carries the taxpayer’s identifiers — TIN, VAT registration, FS and MRC — on paper and on the customer’s phone, dated in the Ethiopian calendar, and every receipt, cancellation and refund is kept in an audit log that exports for an inspector. Sales are recorded on the register in the restaurant, not in the cloud.',
      },
      {
        q: 'Does Easymaz keep working when the power or the line goes down?',
        a: 'Yes. The register is in the restaurant, so a sale rings up and a receipt prints with the network unreachable, and the UPS in the equipment package carries the machine and the printer through a cut. What the outage changes is paperwork rather than trading: Article 22 gives you 72 hours from the moment registration is available again to file what was invoiced in the meantime, and Easymaz keeps the list so nothing is filed from memory.',
      },
      {
        q: 'Which payments does Easymaz support?',
        a: 'Cash, with change calculated and the drawer opened on the printed receipt, and Chapa, which settles both cards and mobile money.',
      },
      {
        q: 'Is Easymaz available in Amharic?',
        a: 'Yes. The customer QR menu, the register, the receipts and the reports are all available in Amharic and English, and receipts are dated in the Ethiopian calendar.',
      },
      {
        q: 'How much does a restaurant POS cost in Ethiopia?',
        a: 'You buy it, not rent it. Core: 199,200 ETB, licence and mini PC. Turnkey: licence 138,000 plus equipment quoted on the day. Either licence can be 2 × 69,000. Support is 17,250 a month and optional. VAT included.',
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
