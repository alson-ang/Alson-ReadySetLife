const checklistModules = [
  {
    id: "first-budget",
    category: "MONEY",
    icon: "💸",
    title: "Make your first budget",
    description: "Plan for transport, meals, phone bills, and savings in S$.",
    intro: "A budget is a plan for money coming in and going out. Try it for one week first: use S$ amounts and include small everyday spending, not just big bills. Your plan can change as you learn.",
    steps: [
      ["Work out money coming in", "Write down allowance, ang bao you have received, and pay you have earned or are scheduled to receive. Do not count money you are only hoping to get."],
      ["Track a normal week", "Note S$ spent on MRT or bus rides, EZ-Link or SimplyGo top-ups, hawker-centre meals, snacks, phone data, and online purchases. Check receipts or your bank app instead of guessing."],
      ["Separate needs and wants", "Add regular commitments first, such as a phone bill or transport. Then decide how much is okay for treats, games, or bubble tea."],
      ["Pick a savings target", "Choose something specific, such as saving S$60 for a concert ticket, and decide a weekly amount that feels realistic."],
      ["Leave room for surprises", "Keep a little unassigned if you can. A lost concession card or an unexpected school cost can throw off a too-tight plan."],
      ["Review after a week", "Compare your plan with what you really spent. Adjust the amounts without beating yourself up."]
    ],
    examples: [
      "If you get S$20 allowance each week, count about S$86.67 per month (S$20 × 52 ÷ 12), not just S$20.",
      "A SimplyGo trip, a S$4.50 chicken-rice lunch, and a S$2 drink all count. Check what you actually spent over several days.",
      "Your phone bill and travel to school might be needs; bubble tea after school is usually a want. Your own situation can differ.",
      "For a S$60 concert ticket, saving S$10 each week gets you there in about six weeks.",
      "If you want to keep S$15 for an unexpected cost, subtract that before deciding how much you can spend for fun.",
      "If you planned S$25 for food but spent S$34, update next week's estimate instead of blaming yourself."
    ],
    tool: {
      type: "budget",
      title: "Build a monthly S$ budget",
      intro: "Enter take-home pay, allowance, everyday costs, and a savings goal. Weekly allowance is converted to a monthly estimate.",
      note: "This is a simple planning tool, not financial advice. Ang bao and one-off gifts are not counted as regular monthly income; add them to savings separately if you like. Your entries stay on this device; do not enter account details.",
      fields: [
        { key: "salary", label: "Take-home pay per month", placeholder: "e.g. 450" },
        { key: "weeklyAllowance", label: "Allowance per week", placeholder: "e.g. 20" },
        { key: "food", label: "Food per month", placeholder: "e.g. 100" },
        { key: "transport", label: "Transport per month", placeholder: "e.g. 45" },
        { key: "phone", label: "Phone or data per month", placeholder: "e.g. 25" },
        { key: "other", label: "Other essential costs per month", placeholder: "e.g. 20" },
        { key: "wants", label: "Fun and wants budget per month", placeholder: "e.g. 70" },
        { key: "savings", label: "Savings goal per month", placeholder: "e.g. 80" },
        { key: "buffer", label: "Unexpected-cost buffer per month", placeholder: "e.g. 15" },
        { key: "actualSpend", label: "Actual spending this month, before savings (optional)", placeholder: "e.g. 280" }
      ],
      fieldSteps: { salary: 0, weeklyAllowance: 0, food: 1, transport: 1, phone: 1, other: 1, wants: 2, savings: 3, buffer: 4, actualSpend: 5 },
      sample: { salary: 450, weeklyAllowance: 20, food: 100, transport: 45, phone: 25, other: 20, wants: 70, savings: 80, buffer: 15, actualSpend: 280 },
      sampleText: "Sample figures are just to show the math: S$450 pay + S$20 weekly allowance, then regular costs, fun money, savings, and a buffer."
    },
    resources: [
      { label: "MoneySense: Singapore's financial education programme", url: "https://www.moneysense.gov.sg/" }
    ]
  },
  {
    id: "renting-basics",
    category: "HOUSING",
    icon: "🏠",
    title: "Get ready to rent",
    description: "Questions to ask before renting a room or HDB flat.",
    intro: "This is a future-renting guide, not a suggestion that a teenager should rent alone. In Singapore, HDB and private-property rental rules differ. Ask a trusted adult to help check current eligibility and rules before paying or signing.",
    steps: [
      ["Check that the rental is allowed", "For an HDB flat, check the current HDB rules and whether the flat, owner, and tenants meet eligibility and registration requirements. Private homes have different rules. Do not rely only on a listing or verbal promise."],
      ["Add up monthly costs and compare with income", "Confirm rent in S$, whether utilities and Wi-Fi are included, the payment date, and any other charges. Add your monthly take-home income to check the total against your budget."],
      ["Check who you are dealing with", "Meet the landlord or property agent, view the actual room, and confirm the person has permission to rent it out. Check an agent on CEA's Public Register. Be cautious if pressured to transfer a deposit before viewing."],
      ["Read the tenancy agreement", "Check the address, room, dates, rent, deposit-return conditions, utilities, repairs, guests, notice period, and who will arrange stamp duty. IRAS issues a Stamp Certificate when a tenancy agreement is stamped."],
      ["Record the room's condition", "Before moving in, take dated photos of damage, test what you can safely test, and send the condition list to the landlord so both sides have a copy."],
      ["Keep proof and know where to ask", "Save the signed agreement, payment records, and messages. Rules can change; check HDB or IRAS guidance and get independent help before a major decision."]
    ],
    examples: [
      "A listing says “HDB room, no paperwork.” Pause and ask a trusted adult to check HDB rules before paying anything.",
      "If take-home income is S$2,400 and rent, utilities, Wi-Fi, and other costs total S$1,050, S$1,350 remains before food, transport, and other bills.",
      "Check the property agent in CEA's Public Register. If someone will not let you view the room, do not rush a deposit transfer.",
      "Ask what happens to the deposit if something is already damaged, and keep the signed agreement and IRAS Stamp Certificate.",
      "Photograph an existing stain or broken cabinet on move-in day and message the landlord a copy.",
      "Keep a folder with the tenancy agreement, receipts, and messages so you can find them if a disagreement comes up."
    ],
    tool: {
      type: "rent",
      title: "Estimate monthly and move-in costs",
      intro: "Add the amounts you have been told. The tool totals monthly costs and one-off cash; it does not decide whether a place is affordable or whether the rental is allowed.",
      note: "Do not assume the deposit amount or pay before checking the agreement. Ask a trusted adult to review the costs and current HDB/private-property rules. Your entries stay on this device.",
      fields: [
        { key: "propertyType", type: "select", label: "Type of place", options: [
          { value: "HDB flat or room", label: "HDB flat or room", guidance: "Check current HDB eligibility, registration, and occupancy rules with a trusted adult before paying." },
          { value: "Private property", label: "Private property", guidance: "Check the current private-residential rental rules and have a trusted adult review the arrangement." },
          { value: "Not sure yet", label: "Not sure yet", guidance: "Find out whether it is HDB or private housing before discussing payment.", completesStep: false }
        ] },
        { key: "income", label: "Monthly take-home income", placeholder: "e.g. 2400" },
        { key: "rent", label: "Monthly rent", placeholder: "e.g. 900" },
        { key: "utilities", label: "Utilities per month", placeholder: "e.g. 80" },
        { key: "internet", label: "Internet or Wi-Fi per month", placeholder: "e.g. 30" },
        { key: "other", label: "Other monthly housing costs", placeholder: "e.g. 40" },
        { key: "agentStatus", type: "select", label: "Property agent check", options: [
          { value: "Checked on CEA's Public Register", label: "Checked on CEA's Public Register", guidance: "Match the agent's name and registration details in CEA's Public Register." },
          { value: "Not checked yet", label: "Not checked yet", guidance: "Do not pay an agent fee until a trusted adult helps verify the agent.", completesStep: false },
          { value: "No agent involved", label: "No agent involved", guidance: "Still confirm that the landlord has permission to rent out the property." }
        ] },
        { key: "deposit", label: "Deposit asked for", placeholder: "enter the amount stated" },
        { key: "moving", label: "Other one-off move-in costs", placeholder: "e.g. 100" }
      ],
      fieldSteps: { propertyType: 0, rent: 1, utilities: 1, internet: 1, other: 1, income: 1, agentStatus: 2, deposit: 3, moving: 3 },
      sample: { propertyType: "HDB flat or room", income: 2400, rent: 900, utilities: 80, internet: 30, other: 40, agentStatus: "Not checked yet", deposit: 900, moving: 100 },
      sampleText: "Sample amounts only: S$900 rent, S$150 other monthly costs, S$900 stated deposit, and S$100 move-in costs."
    },
    resources: [
      { label: "HDB: search current public-housing rules", url: "https://www.google.com/search?q=site%3Ahdb.gov.sg+public+housing+rules+Singapore" },
      { label: "CEA: verify a property agent's registration", url: "https://eservices.cea.gov.sg/aceas/public-register/" },
      { label: "IRAS: stamp duty for renting a property", url: "https://www.iras.gov.sg/taxes/stamp-duty/for-property/renting-a-property" }
    ]
  },
  {
    id: "job-first-pay",
    category: "WORK",
    icon: "🧾",
    title: "Understand your first payslip",
    description: "Check your hours, S$ pay, and CPF questions.",
    intro: "In Singapore, employers covered by the Employment Act must provide itemised payslips. Salary is generally paid at least monthly and within 7 days after the salary period ends. Rules and exceptions apply, so ask a trusted adult or MOM if unsure.",
    steps: [
      ["Keep your own shift record", "Note the dates, start and end times, and breaks for each shift. This helps you compare what you worked with the payslip."],
      ["Check the S$ amounts", "Look for the pay period, basic pay, allowances, and any deductions. Singapore does not have a general minimum wage; check the rate you agreed to and any rules for your job."],
      ["Ask whether CPF applies to you", "CPF rules depend on factors such as age, citizenship or residency, and type of work. Do not guess a contribution rate; check the official CPF guidance or ask payroll."],
      ["Check the payment date", "Compare the payslip's take-home amount with the money received. For employees covered by the Employment Act, salary is generally paid at least monthly and within 7 days after the salary period."],
      ["Know the rules for young workers", "If you are under 16, the kind of work and hours allowed can be restricted. Check MOM's current rules with a trusted adult before accepting a job."],
      ["Ask early if something does not add up", "Keep your payslip and shift notes, then ask your manager or payroll for an explanation. MOM's TADM service can advise about salary disputes."]
    ],
    examples: [
      "Note “Sat 9 am–1 pm, 30-minute break” in your shift record, then compare it with the hours on the payslip.",
      "If you agreed on S$12 per hour for 8 ordinary hours, the simple gross estimate is S$96 before deductions.",
      "Do not copy a CPF percentage from a friend's payslip. Ask payroll or check CPF because eligibility and rates depend on your situation.",
      "If your pay period ends on 15 June, note when the salary arrives and check MOM's guidance if it seems late.",
      "A 14-year-old's permitted work can be different from a 16-year-old's. Check MOM's current age-specific rules before accepting shifts.",
      "You could message payroll: “Could you help me check how my 8 June shift was included in this payslip?”"
    ],
    tool: {
      type: "paycheck",
      title: "Estimate gross pay for a shift",
      intro: "For an hourly-paid shift, multiply the hourly rate by ordinary hours, then compare the result with the gross amount for the same hours on your payslip.",
      note: "This estimate does not include overtime, allowances, unpaid breaks, CPF, or other deductions. It is not a legal pay calculation. Avoid entering employer identifiers or account details.",
      fields: [
        { key: "period", type: "select", label: "What are you checking?", options: [
          { value: "One 8-hour shift", label: "One shift", guidance: "Check the shift date and hours in your own shift record. The example uses 8 paid hours." },
          { value: "This pay period", label: "This whole pay period", guidance: "Compare the dates on the payslip with the shifts you recorded for the same dates." },
          { value: "Previous pay period", label: "A previous pay period", guidance: "Use the payslip and shift notes from the same past dates; do not compare different periods." }
        ] },
        { key: "hours", label: "Ordinary paid hours", placeholder: "e.g. 8", max: "168" },
        { key: "rate", label: "Agreed hourly rate in S$", placeholder: "e.g. 12" },
        { key: "gross", label: "Gross pay shown for those hours (optional)", placeholder: "e.g. 96" },
        { key: "takeHome", label: "Take-home amount received (optional)", placeholder: "e.g. 85" },
        { key: "cpfStatus", type: "select", label: "CPF eligibility check", options: [
          { value: "Not checked", label: "Not checked yet", guidance: "Check current CPF eligibility using the official CPF guidance; rules depend on your situation.", completesStep: false },
          { value: "Checked official guidance", label: "Checked official guidance", guidance: "If you are still unsure, ask payroll or CPF to explain how the rules apply to you." },
          { value: "Need adult help", label: "Need a trusted adult to help", guidance: "Ask a trusted adult to help check the official CPF information.", completesStep: false }
        ] },
        { key: "paymentStatus", type: "select", label: "What happened with the payment?", options: [
          { value: "Received as expected", label: "Received as expected", guidance: "Compare the amount received with the take-home amount on the same payslip." },
          { value: "Received but amount differs", label: "Received, but the amount differs", guidance: "Check the pay period and deductions, then ask payroll to explain the difference.", completesStep: false },
          { value: "Not received yet", label: "Not received yet", guidance: "Check the expected payment date and ask payroll if it has passed.", completesStep: false },
          { value: "Need help checking", label: "Need help checking", guidance: "Ask a trusted adult to help compare the payslip and payment record.", completesStep: false }
        ] },
        { key: "ageRules", type: "select", label: "Have you checked the young-worker rules?", options: [
          { value: "Not checked", label: "Not checked yet", guidance: "Check MOM's current age-specific rules with a trusted adult before accepting shifts.", completesStep: false },
          { value: "Checked with an adult", label: "Checked MOM guidance with an adult", guidance: "Keep the guidance handy and confirm that your actual role and hours are allowed." },
          { value: "Need adult help", label: "Need help checking", guidance: "Ask a parent, guardian, or trusted adult to check with you.", completesStep: false }
        ] },
        { key: "question", type: "select", label: "What do you need payroll to explain?", options: [
          { value: "Can you explain my take-home deductions?", label: "A deduction looks unclear", guidance: "Ask which item was deducted and how it was worked out. Do not send account passwords or OTPs." },
          { value: "Was my shift included in this pay period?", label: "A shift may be missing", guidance: "Share the shift date and hours, then ask payroll to check the itemised payslip." },
          { value: "When will this salary be paid?", label: "The payment date", guidance: "Check the pay period end date first, then ask payroll when payment is due." },
          { value: "I do not have a question yet", label: "I am still comparing the amounts", guidance: "Compare the same pay period and ask for help if the totals still do not make sense.", completesStep: false }
        ] }
      ],
      fieldSteps: { period: 0, hours: 0, rate: 1, gross: 1, takeHome: 1, cpfStatus: 2, paymentStatus: 3, ageRules: 4, question: 5 },
      sample: { period: "One 8-hour shift", rate: 12, hours: 8, gross: 96, takeHome: 85, cpfStatus: "Not checked", paymentStatus: "Not received yet", ageRules: "Not checked", question: "Can you explain my take-home deductions?" },
      sampleText: "Sample: S$12 per hour × 8 ordinary hours = S$96 estimated gross pay."
    },
    resources: [
      { label: "MOM: salary and payslip information", url: "https://www.mom.gov.sg/employment-practices/salary/paying-salary" },
      { label: "MOM: rules for employing young persons and children", url: "https://www.mom.gov.sg/employment-practices/young-persons-and-children" },
      { label: "CPF: check whether contributions apply to you", url: "https://www.cpf.gov.sg/member" }
    ]
  },
  {
    id: "transport-costs",
    category: "TRANSPORT",
    icon: "🚇",
    title: "Plan your bus and MRT costs",
    description: "Estimate a month of commuting from your real trip fares.",
    intro: "Use the fare you actually see for your regular trip in SimplyGo or your travel records. Adult, student-concession, route, and transfer fares can differ, so this is only an estimate.",
    steps: [
      ["Enter your start and destination", "Choose a suggested Singapore station or stop, or type another one. This helps you keep track of which trip the fare estimate is for."],
      ["Check your fare for that route", "Use LTA's fare calculator with your own card or concession type. Enter the fare shown; adult and student fares can differ."],
      ["Count your travel days", "Count the days you usually travel in a normal week for school, work, or regular activities."],
      ["Count paid rides each day", "Count each bus or MRT ride you pay for. Some transfers may be charged as one journey under the fare rules."],
      ["Estimate the month", "The app multiplies your days, rides, and fare, then converts the weekly amount to a monthly estimate. Add extra travel if your trips change."],
      ["Compare with your actual spending", "After a month, check SimplyGo or your travel-card history and compare it with the estimate."]
    ],
    examples: [
      "For example, enter Tampines as the start and Bugis as the destination. Other stations and stops can be typed too.",
      "Check the card fare for your route with LTA; do not copy another person's concession fare.",
      "If you travel to school on weekdays, enter 5 days per week.",
      "A return trip with two paid rides is usually entered as 2 rides per day.",
      "5 days × 2 rides × S$1.50 × 52 ÷ 12 is about S$65 per month before extra travel.",
      "If your actual monthly total was S$72, check for weekend rides or fare differences and adjust the estimate."
    ],
    tool: {
      type: "transport",
      title: "Estimate monthly commute spending",
      intro: "Enter your usual travel week and actual average paid fare for one ride.",
      note: "This app does not fetch station-to-station fares. Check the current card fare with LTA, then enter it here; fares depend on route and fare type. Your journey entries stay on this device.",
      fields: [
        { key: "origin", type: "text", label: "Start station or stop", placeholder: "e.g. Tampines", suggestions: ["Ang Mo Kio", "Bugis", "Changi Airport", "City Hall", "Jurong East", "Orchard", "Tampines", "Woodlands"], help: "Choose a suggestion or type another station or bus stop." },
        { key: "destination", type: "text", label: "Destination station or stop", placeholder: "e.g. Bugis", suggestions: ["Ang Mo Kio", "Bugis", "Changi Airport", "City Hall", "Jurong East", "Orchard", "Tampines", "Woodlands"], help: "Choose a suggestion or type another station or bus stop." },
        { key: "fare", label: "One-way card fare from LTA in S$", placeholder: "e.g. 1.50" },
        { key: "days", label: "Travel days per week", placeholder: "e.g. 5", step: "1", max: "7", format: "count" },
        { key: "trips", label: "Paid rides per travel day", placeholder: "e.g. 2", step: "1", max: "20", format: "count" },
        { key: "extra", label: "Extra travel budget per month in S$", placeholder: "e.g. 10" },
        { key: "actualMonthly", label: "Actual commute spending last month (optional) in S$", placeholder: "e.g. 72" }
      ],
      fieldSteps: { origin: 0, destination: 0, fare: 1, days: 2, trips: 3, extra: 4, actualMonthly: 5 },
      sample: { origin: "Tampines", destination: "Bugis", fare: 1.5, days: 5, trips: 2, extra: 10, actualMonthly: 72 },
      sampleText: "Sample only: Tampines to Bugis, S$1.50 one-way entered from LTA, 5 days × 2 rides, plus S$10 extra travel."
    },
    resources: [
      { label: "LTA: calculate a current public-transport fare", url: "https://www.lta.gov.sg/content/ltagov/en/map/fare-calculator.html" },
      { label: "SimplyGo: check travel information", url: "https://www.simplygo.com.sg/" }
    ]
  },
  {
    id: "mobile-plan",
    category: "BILLS",
    icon: "📱",
    title: "Compare two mobile plans",
    description: "Compare the first-year cost, not just the advertised monthly fee.",
    intro: "A low headline price may not include enough data, roaming, add-ons, or the full contract cost. Compare plans using the costs you would actually pay.",
    steps: [
      ["Check what you need", "Look at your usual data use, calls, and whether you need roaming. Do not pay for features you will not use."],
      ["Write down Plan A's real costs", "Add its monthly fee, add-ons you need, and any one-off SIM or setup charge."],
      ["Write down Plan B's real costs", "Use the same categories so it is a fair comparison."],
      ["Check the contract details", "Look for contract length, early cancellation fees, price changes after a promotion, and what happens if you use more data."],
      ["Compare a full year", "Multiply the monthly cost by 12 and add one-off fees. This gives a simple first-year comparison."],
      ["Choose based on fit, not price alone", "Check coverage where you live and study, data limits, and support before deciding with a trusted adult."]
    ],
    examples: [
      "If you mostly use Wi-Fi at home and school, check how much mobile data you used last month before picking a plan.",
      "Plan A at S$15 per month plus S$10 setup costs is S$190 for its first 12 months.",
      "Plan B at S$20 per month with no setup fee is S$240 for its first 12 months.",
      "A “12-month promo” may cost more after the promo ends; write down both prices and dates.",
      "S$15 × 12 + S$10 setup fee = S$190 for the first year.",
      "A cheaper plan may be a poor fit if it has no coverage where you travel or charges extra for data."
    ],
    tool: {
      type: "phone",
      title: "Compare first-year mobile plan costs",
      intro: "Enter each plan's monthly fee, optional add-ons you need, and one-off setup cost.",
      note: "The result compares cost only. It does not compare data, coverage, contract rules, roaming, or promotion changes. Your entries stay on this device.",
      fields: [
        { key: "dataNeed", type: "select", label: "How do you usually use mobile data?", options: [
          { value: "Mostly Wi-Fi; light mobile use", label: "Mostly Wi-Fi; light use", guidance: "Check your last bill or phone settings. A smaller plan may be enough if you usually use Wi-Fi." },
          { value: "Maps, music, and messages while travelling", label: "Maps, music, and messages", guidance: "Compare data allowances and any speed limit after the included data is used." },
          { value: "Videos or games away from Wi-Fi", label: "Videos or games away from Wi-Fi", guidance: "Check your real monthly data use; video can use much more data than messages." },
          { value: "Not sure yet", label: "Not sure yet", guidance: "Check your phone's mobile-data usage before choosing a plan." }
        ] },
        { key: "aMonthly", label: "Plan A monthly fee in S$", placeholder: "e.g. 15" },
        { key: "aExtras", label: "Plan A monthly add-ons in S$", placeholder: "e.g. 0" },
        { key: "aSetup", label: "Plan A one-off cost in S$", placeholder: "e.g. 10" },
        { key: "bMonthly", label: "Plan B monthly fee in S$", placeholder: "e.g. 20" },
        { key: "bExtras", label: "Plan B monthly add-ons in S$", placeholder: "e.g. 0" },
        { key: "bSetup", label: "Plan B one-off cost in S$", placeholder: "e.g. 0" },
        { key: "contractA", type: "select", label: "Plan A contract or promotion", options: [
          { value: "No contract", label: "No contract", guidance: "Check whether the price can change even without a contract." },
          { value: "12 months", label: "12-month contract", guidance: "Check the early-cancellation fee and the price after 12 months." },
          { value: "24 months", label: "24-month contract", guidance: "Check the total commitment and early-cancellation fee before agreeing." },
          { value: "Promotion ends soon", label: "Promotion ends soon", guidance: "Write down when the promotion ends and what the monthly fee becomes." }
        ] },
        { key: "contractB", type: "select", label: "Plan B contract or promotion", options: [
          { value: "No contract", label: "No contract", guidance: "Check whether the price can change even without a contract." },
          { value: "12 months", label: "12-month contract", guidance: "Check the early-cancellation fee and the price after 12 months." },
          { value: "24 months", label: "24-month contract", guidance: "Check the total commitment and early-cancellation fee before agreeing." },
          { value: "Promotion ends soon", label: "Promotion ends soon", guidance: "Write down when the promotion ends and what the monthly fee becomes." }
        ] },
        { key: "choice", type: "select", label: "Your next step", options: [
          { value: "Check data and coverage", label: "Check data and coverage", guidance: "Check coverage in places you often visit and compare the included data with your real usage.", completesStep: false },
          { value: "Ask a trusted adult", label: "Ask a trusted adult", guidance: "Show both plan details and ask an adult to check contract length and extra fees.", completesStep: false },
          { value: "Ready to compare", label: "I have checked the details", guidance: "Compare first-year cost alongside data, coverage, contract rules, and the post-promotion price." }
        ] }
      ],
      fieldSteps: { dataNeed: 0, aMonthly: 1, aExtras: 1, aSetup: 1, bMonthly: 2, bExtras: 2, bSetup: 2, contractA: 3, contractB: 3, choice: 5 },
      sample: { dataNeed: "Maps, music, and messages while travelling", aMonthly: 15, aExtras: 0, aSetup: 10, bMonthly: 20, bExtras: 0, bSetup: 0, contractA: "No contract", contractB: "12 months", choice: "Check data and coverage" },
      sampleText: "Sample: Plan A is S$190 and Plan B is S$240 for the first year, before any promo changes."
    },
    resources: [
      { label: "IMDA: search consumer information", url: "https://www.google.com/search?q=site%3Aimda.gov.sg+consumer+mobile+services+Singapore" }
    ]
  },
  {
    id: "meal-costs",
    category: "FOOD",
    icon: "🍜",
    title: "Plan a week's meal spending",
    description: "See how hawker meals, home meals, and snacks add up.",
    intro: "Use your own usual prices and the cost of the ingredients you would actually use. Food needs and prices vary; this is a planning estimate, not a rule about what you should eat.",
    steps: [
      ["Count meals you buy", "Estimate how many weekday lunches or other meals you usually buy at a hawker centre, food court, or canteen."],
      ["Use a typical price you paid", "Check a recent receipt or menu instead of assuming every meal costs the same."],
      ["Estimate home-meal ingredients", "Count only meals you will actually cook and estimate your share of the ingredients."],
      ["Include snacks and drinks", "Add kopi, bubble tea, snacks, or delivery fees if they are part of your normal week."],
      ["Estimate the week and month", "Add the weekly costs, then multiply by 52 and divide by 12 for a monthly estimate."],
      ["Compare with your actual spending", "Check receipts for a week and adjust the plan. Keep enough flexibility for busy days."]
    ],
    examples: [
      "If you buy lunch at school on 5 weekdays and dinner out once, enter 6 bought meals.",
      "If a meal you bought recently cost S$5.50, use that as an example average, not a fixed Singapore price.",
      "If rice, eggs, and vegetables cost S$3 for your portion, enter S$3 per home meal.",
      "If you usually spend S$10 on snacks and drinks in a week, add S$10.",
      "6 × S$5.50 + 7 × S$3 + S$10 = S$64 per week, about S$277.33 per month.",
      "If exam week means more meals out, adjust your estimate for that week instead of treating it as a failure."
    ],
    tool: {
      type: "meals",
      title: "Estimate weekly and monthly food costs",
      intro: "Enter your own number of meals and typical prices. The tool totals bought meals, home meals, and extra snacks.",
      note: "Sample amounts are only examples. Prices, dietary needs, and how meals are shared differ from person to person. Keep private health information out of these notes.",
      fields: [
        { key: "boughtCount", label: "Meals bought each week", placeholder: "e.g. 6", step: "1", max: "42", format: "count" },
        { key: "boughtCost", label: "Average cost per bought meal in S$", placeholder: "e.g. 5.50" },
        { key: "homeCount", label: "Home meals each week", placeholder: "e.g. 7", step: "1", max: "42", format: "count" },
        { key: "homeCost", label: "Ingredient cost per home meal in S$", placeholder: "e.g. 3" },
        { key: "extras", label: "Snacks and drinks per week in S$", placeholder: "e.g. 10" },
        { key: "actualWeekly", label: "Actual food spend last week (optional) in S$", placeholder: "e.g. 68" }
      ],
      fieldSteps: { boughtCount: 0, boughtCost: 1, homeCount: 2, homeCost: 2, extras: 3, actualWeekly: 5 },
      sample: { boughtCount: 6, boughtCost: 5.5, homeCount: 7, homeCost: 3, extras: 10, actualWeekly: 68 },
      sampleText: "Sample: 6 meals bought at S$5.50, 7 home meals at S$3, and S$10 extras."
    },
    resources: [
      { label: "HealthHub: healthy eating information", url: "https://www.healthhub.sg/" }
    ]
  },
  {
    id: "clinic-visit",
    category: "HEALTH",
    icon: "🩺",
    title: "Get ready for a clinic visit",
    description: "Plan a routine visit to a polyclinic or GP.",
    intro: "Use this for a routine appointment, not an emergency. If you are under 18, involve a parent, guardian, or trusted adult. Keep private medical details out of these notes.",
    steps: [
      ["Choose where to ask", "A polyclinic or nearby GP can explain appointment options and fees. Ask an adult if you are unsure where to start."],
      ["Check how to book", "Some visits need an appointment. Use the clinic's official booking channel and ask whether an adult needs to help."],
      ["Plan when you will go", "Check the appointment time, travel time, and whether you need to arrive early."],
      ["Write down questions", "Prepare one or two questions in plain words. You do not need to put private symptoms in this app."],
      ["Check what to bring", "Ask the clinic what is needed. It may include an appointment message or a list of medicines, depending on the visit."],
      ["Plan who can support you", "If you want help, ask a trusted adult to come along or help you contact the clinic."]
    ],
    examples: [
      "Choose “polyclinic” or “GP clinic” as the place you want to ask about.",
      "Write “need to call and ask if booking is required” if you have not booked yet.",
      "Enter “Tuesday after school” in your private plan; do not put your home address here.",
      "A general question could be “What should I expect at the appointment?”",
      "Enter “check what documents to bring” rather than saving an NRIC number.",
      "Choose “ask a parent or trusted adult” without entering their name or phone number."
    ],
    tool: {
      type: "notes",
      title: "Your visit-preparation summary",
      intro: "Add simple reminders under each step. The summary gathers them here.",
      note: "These notes stay on this device. Do not enter NRIC numbers, diagnoses, medicine details, or contact information.",
      fields: [
        { key: "place", type: "select", label: "Clinic type", options: [
          { value: "Polyclinic", label: "Polyclinic", guidance: "Check the polyclinic's official booking page for services, hours, and appointment instructions." },
          { value: "GP clinic", label: "GP clinic", guidance: "Call or check the clinic's official page for opening hours and fees." },
          { value: "Not sure", label: "Not sure yet", guidance: "Ask a parent, guardian, or trusted adult which routine-care option to contact.", completesStep: false }
        ] },
        { key: "booking", type: "select", label: "Booking status", options: [
          { value: "Need to check", label: "Need to check", guidance: "Check the clinic's official booking channel or call to ask whether an appointment is needed.", completesStep: false },
          { value: "Booked", label: "Booked", guidance: "Keep the appointment confirmation and check what time to arrive." },
          { value: "Need adult help", label: "Need adult help", guidance: "Ask a trusted adult to help contact the clinic or book.", completesStep: false }
        ] },
        { key: "timing", type: "select", label: "When might you go?", options: [
          { value: "Weekday after school", label: "Weekday after school", guidance: "Check the clinic's closing time and allow for travel and waiting." },
          { value: "Weekday daytime", label: "Weekday daytime", guidance: "Check whether you need an adult to accompany you and how to get there." },
          { value: "Weekend", label: "Weekend", guidance: "Check weekend opening hours and whether the clinic requires an appointment." },
          { value: "Not decided", label: "Not decided", guidance: "Choose a time with a trusted adult after checking clinic hours.", completesStep: false }
        ] },
        { key: "question", type: "select", label: "What would you like to ask?", options: [
          { value: "What should I expect?", label: "What should I expect?", guidance: "Ask the clinic or trusted adult what will happen during a routine visit." },
          { value: "Do I need to book first?", label: "Do I need to book first?", guidance: "Use the clinic's official phone number or booking page to confirm." },
          { value: "What should I bring?", label: "What should I bring?", guidance: "Ask the clinic directly; do not record NRIC or medical details in this app." }
        ] },
        { key: "bring", type: "select", label: "What will you check or bring?", options: [
          { value: "Ask clinic what is needed", label: "Ask clinic what is needed", guidance: "Confirm required documents directly with the clinic; never type an NRIC number here." },
          { value: "Appointment message", label: "Appointment message", guidance: "Keep the booking confirmation accessible on the day." },
          { value: "Ask an adult to help", label: "Ask an adult to help", guidance: "Ask a trusted adult to check the clinic's instructions with you." }
        ] },
        { key: "support", type: "select", label: "Support plan", options: [
          { value: "Ask a trusted adult", label: "Ask a trusted adult", guidance: "Tell a trusted adult you want help planning or booking the visit." },
          { value: "Going with an adult", label: "Going with an adult", guidance: "Agree on the travel plan and meeting time with the adult." },
          { value: "Need to decide", label: "Need to decide", guidance: "Talk with a parent, guardian, or trusted adult about what support you need.", completesStep: false }
        ] }
      ],
      fieldSteps: { place: 0, booking: 1, timing: 2, question: 3, bring: 4, support: 5 },
      sample: { place: "Polyclinic", booking: "Need to check", timing: "Weekday after school", question: "What should I expect?", bring: "Ask clinic what is needed", support: "Ask a trusted adult" },
      sampleText: "Sample reminders only. Do not add private health information."
    },
    resources: [
      { label: "HealthHub: Singapore health information", url: "https://www.healthhub.sg/" }
    ]
  },
  {
    id: "laundry-basics",
    category: "HOME",
    icon: "🧺",
    title: "Do a load of laundry",
    description: "Sort clothes, choose a safe wash, and dry them properly.",
    intro: "Follow the care label and the instructions on your washing machine and detergent. If you are not sure about a garment, ask someone at home before washing it.",
    steps: [
      ["Check the care label", "Look at the symbols and any temperature or hand-wash instructions before putting clothes in the machine."],
      ["Sort the clothes", "Separate whites and light colours from dark or bright colours. Keep towels or very dirty items separate if needed."],
      ["Check pockets and zips", "Remove tissues and coins, close zips, and turn printed shirts inside out."],
      ["Choose the machine setting", "Use a cycle that matches the care labels and load. Do not overload the drum."],
      ["Use detergent safely", "Follow the detergent label for the load size. More soap does not make clothes cleaner and may leave residue."],
      ["Dry and put clothes away", "Check care labels before using a dryer. Hang clothes with space between them so they can dry in humid weather."]
    ],
    examples: [
      "If a shirt says “cold wash,” do not choose a hot cycle.",
      "Put a red shirt with dark colours the first time in case the dye runs.",
      "Take a tissue out of a pocket before washing so it does not break into bits.",
      "Choose a normal cycle only if it matches the clothes' care labels.",
      "Use the detergent amount shown on the bottle for a small load.",
      "Hang a damp uniform where air can reach it instead of leaving it in the washer."
    ],
    tool: {
      type: "notes",
      title: "Your laundry plan",
      intro: "Record the settings and reminders for the load you are doing.",
      note: "Follow the garment and machine instructions. Never mix cleaning chemicals.",
      fields: [
        { key: "label", type: "select", label: "Care-label instruction", options: [
          { value: "Cold wash", label: "Cold wash", guidance: "Choose a cold cycle and follow the garment label." },
          { value: "Warm wash", label: "Warm wash", guidance: "Use warm water only if the garment label permits it." },
          { value: "Hand wash only", label: "Hand wash only", guidance: "Do not put it in a normal machine cycle; ask someone at home if unsure." },
          { value: "Not sure—check the label", label: "Not sure—check the label", guidance: "Find the care label or ask someone at home before washing.", completesStep: false }
        ] },
        { key: "sort", type: "select", label: "Colour group", options: [
          { value: "Whites and lights", label: "Whites and lights", guidance: "Keep whites and pale colours together; keep new bright items separate." },
          { value: "Dark colours", label: "Dark colours", guidance: "Wash dark colours together, especially new items that might run." },
          { value: "Separate delicate item", label: "Separate delicate item", guidance: "Put delicate pieces in a separate load or laundry bag if the care label allows." }
        ] },
        { key: "pockets", type: "select", label: "Pocket and zip check", options: [
          { value: "Checked and empty", label: "Checked and empty", guidance: "Close zips and turn printed shirts inside out before loading." },
          { value: "Need to check", label: "Need to check", guidance: "Check every pocket for tissues, coins, and objects before starting.", completesStep: false }
        ] },
        { key: "cycle", type: "select", label: "Cycle to use", options: [
          { value: "Gentle or delicate", label: "Gentle or delicate", guidance: "Choose this only when it matches the clothing label and machine instructions." },
          { value: "Normal cold cycle", label: "Normal cold cycle", guidance: "Use for everyday clothes only if their care labels allow machine washing." },
          { value: "Not sure—ask first", label: "Not sure—ask first", guidance: "Do not start the machine until you check the garment label or ask someone.", completesStep: false }
        ] },
        { key: "detergent", type: "select", label: "Detergent amount", options: [
          { value: "Followed the bottle for this load", label: "Follow the bottle for this load", guidance: "Measure the detergent amount for the load size shown on its label." },
          { value: "Need help measuring", label: "Need help measuring", guidance: "Ask someone at home to show you the correct amount; do not guess or add extra.", completesStep: false }
        ] },
        { key: "dry", type: "select", label: "Drying plan", options: [
          { value: "Hang to dry", label: "Hang to dry", guidance: "Leave space between clothes so air can circulate and help them dry." },
          { value: "Use dryer if label allows", label: "Use dryer if the label allows", guidance: "Check the care label and dryer instructions before using heat." },
          { value: "Ask someone at home", label: "Ask someone at home", guidance: "Ask before using a dryer if you are unsure about the garment.", completesStep: false }
        ] }
      ],
      fieldSteps: { label: 0, sort: 1, pockets: 2, cycle: 3, detergent: 4, dry: 5 },
      sample: { label: "Cold wash", sort: "Dark colours", pockets: "Need to check", cycle: "Gentle or delicate", detergent: "Followed the bottle for this load", dry: "Hang to dry" },
      sampleText: "Sample reminders only. Check the real clothing labels before washing."
    }
  },
  {
    id: "account-safety",
    category: "DIGITAL SAFETY",
    icon: "🔐",
    title: "Make an account safer",
    description: "Check everyday protections without writing down passwords.",
    intro: "A safe checklist never asks you to type a password, OTP, recovery code, or full account number. Ask a trusted adult if a setting is confusing.",
    steps: [
      ["Use a different password for important accounts", "A password manager can help you keep unique passwords without reusing one everywhere."],
      ["Turn on two-step verification", "Use the account's official security settings. Never tell someone a code they send you."],
      ["Check recovery options", "Make sure recovery email or phone options belong to you or a trusted adult helping you."],
      ["Update your phone and apps", "Install updates through your device settings or the official app store."],
      ["Review app permissions", "Check whether an app really needs access to your camera, microphone, contacts, or location."],
      ["Pause before links and QR codes", "Open the official app or type the website address yourself instead of trusting an unexpected link."]
    ],
    examples: [
      "Do not use the same password for email and a game account.",
      "Turn on two-step verification in your email provider's official settings page.",
      "Ask a parent to help check that your recovery email is one you can still access.",
      "Open your phone's Settings and install updates from the official update screen.",
      "A flashlight app probably does not need your contacts list.",
      "If a message says “act now,” stop and check it with ScamShield or a trusted adult."
    ],
    tool: {
      type: "security",
      title: "Your account-safety check",
      intro: "Mark each protection as done, not yet, or something you want help with.",
      note: "Never put passwords, OTPs, recovery codes, or account numbers in this app. Your checkmarks are saved only on this device.",
      fields: [
        { key: "unique", type: "select", label: "Unique password", options: [
          { value: "Not checked", label: "Not checked", guidance: "Open the service's official security settings and check whether this password is unique.", completesStep: false },
          { value: "Done", label: "Done", guidance: "Keep the password private; never type it into this checklist." },
          { value: "Need help", label: "Need help", guidance: "Ask a trusted adult to help you use the service's official security settings.", completesStep: false }
        ] },
        { key: "twoStep", type: "select", label: "Two-step verification", options: [
          { value: "Not checked", label: "Not checked", guidance: "Look in the account's official security settings for two-step verification.", completesStep: false },
          { value: "Done", label: "Done", guidance: "Never share a one-time code with anyone, even if they say they are support staff." },
          { value: "Need help", label: "Need help", guidance: "Ask a trusted adult to help you set it up; do not share any OTP.", completesStep: false }
        ] },
        { key: "recovery", type: "select", label: "Recovery options", options: [
          { value: "Not checked", label: "Not checked", guidance: "Check that recovery methods are yours or belong to an adult helping you.", completesStep: false },
          { value: "Done", label: "Done", guidance: "Make sure you can still access the recovery method; keep codes private." },
          { value: "Need help", label: "Need help", guidance: "Ask a trusted adult before changing account recovery details.", completesStep: false }
        ] },
        { key: "updates", type: "select", label: "Updates", options: [
          { value: "Not checked", label: "Not checked", guidance: "Check your device settings or official app store for updates.", completesStep: false },
          { value: "Done", label: "Done", guidance: "Use the device settings or official app store, not a random message link." },
          { value: "Need help", label: "Need help", guidance: "Ask a trusted adult to help check that the update prompt is genuine.", completesStep: false }
        ] },
        { key: "permissions", type: "select", label: "App permissions", options: [
          { value: "Not checked", label: "Not checked", guidance: "Review camera, microphone, contacts, and location access in device settings.", completesStep: false },
          { value: "Done", label: "Done", guidance: "Remove permissions an app does not need; you can change them later." },
          { value: "Need help", label: "Need help", guidance: "Ask a trusted adult to explain a permission before allowing it.", completesStep: false }
        ] },
        { key: "links", type: "select", label: "Link-checking habit", options: [
          { value: "Not checked", label: "Not checked", guidance: "Pause before unexpected links or QR codes; open the official app yourself.", completesStep: false },
          { value: "Done", label: "Done", guidance: "For suspicious messages, check with ScamShield or a trusted adult instead of replying." },
          { value: "Need help", label: "Need help", guidance: "Do not click or reply. Show the message to a trusted adult.", completesStep: false }
        ] }
      ],
      fieldSteps: { unique: 0, twoStep: 1, recovery: 2, updates: 3, permissions: 4, links: 5 },
      sample: { unique: "Done", twoStep: "Need help", recovery: "Not checked", updates: "Done", permissions: "Not checked", links: "Done" },
      sampleText: "Sample progress only. Never enter any secret codes or passwords."
    }
  },
  {
    id: "first-job",
    category: "WORK",
    icon: "🧑‍🍳",
    title: "Check a part-time job offer",
    description: "Ask clear questions before saying yes to a first job.",
    intro: "Work rules depend on your age and the job. In Singapore, check MOM's current rules with a trusted adult before accepting shifts, especially if you are under 16.",
    steps: [
      ["Write down the role", "Make sure you know what tasks you are expected to do and where the work takes place."],
      ["Check the employer", "Look up the business independently and be cautious if someone asks you to pay money to get hired."],
      ["Check age and safety rules", "Some jobs and hours are not suitable or allowed for younger workers. Check MOM's age-specific guidance."],
      ["Get pay and hours in writing", "Ask about the hourly rate, shifts, breaks, payday, and how you will receive an itemised payslip."],
      ["Ask about costs", "Check whether you need to pay for a uniform, training, transport, or equipment before accepting."],
      ["Talk it through before agreeing", "Show the offer to a trusted adult. Do not send NRIC, bank, or Singpass details through an unexpected chat."]
    ],
    examples: [
      "Write “food stall helper” and ask what the job involves during a shift.",
      "Search for the shop's official website or visit in person with an adult; do not rely only on a social post.",
      "A 14-year-old and a 16-year-old can have different work restrictions. Check MOM's current page.",
      "Ask: “Is the rate S$ per hour, and when will I receive my payslip?”",
      "Ask whether any uniform fee is refundable and get the answer in writing.",
      "Let a parent or trusted adult read the written offer before you share any documents."
    ],
    tool: {
      type: "notes",
      title: "Your job-offer questions",
      intro: "Gather the basic details and mark what you still need to check.",
      note: "Do not enter NRIC numbers, bank details, Singpass details, passwords, or one-time codes.",
      fields: [
        { key: "role", type: "select", label: "What kind of job is it?", options: [
          { value: "Weekend café helper", label: "Food stall or café helper", guidance: "Ask what tasks you will do, where the work is, and who supervises the shift." },
          { value: "Shop assistant", label: "Shop assistant", guidance: "Ask about lifting, closing time, customer duties, and who is in charge." },
          { value: "Tutor or activity helper", label: "Tutor or activity helper", guidance: "Ask what ages you will work with and whether an adult will be present." },
          { value: "Other part-time work", label: "Another kind of part-time work", guidance: "Describe the tasks to a trusted adult and check age and safety rules before agreeing." }
        ] },
        { key: "business", type: "select", label: "How have you checked the employer?", options: [
          { value: "Not checked yet", label: "Not checked yet", guidance: "Search for the business independently and ask an adult to verify it before sharing documents.", completesStep: false },
          { value: "Checked official details", label: "Checked official details", guidance: "Compare the job contact with the business's official website or contact details." },
          { value: "Asked a trusted adult", label: "Asked a trusted adult to check", guidance: "Show the original job post or offer to the adult; do not pay an upfront hiring fee.", completesStep: false },
          { value: "Asked me to pay first", label: "They asked me to pay money first", guidance: "Pause. Do not send money or personal details; show the message to a trusted adult.", completesStep: false }
        ] },
        { key: "ageRules", type: "select", label: "MOM age rules checked with an adult?", options: [
          { value: "Not yet", label: "Not yet", guidance: "Check MOM's current age-specific rules with a parent, guardian, or trusted adult.", completesStep: false },
          { value: "Checked", label: "Checked", guidance: "Keep the MOM guidance handy and confirm the actual shift times are allowed." },
          { value: "Need help", label: "Need help", guidance: "Ask a trusted adult to check before accepting or starting work.", completesStep: false }
        ] },
        { key: "payHours", type: "select", label: "What pay detail do you still need?", options: [
          { value: "Ask about rate, breaks, and payday", label: "Rate, breaks, and payday", guidance: "Ask for the hourly rate, paid hours, break rules, payday, and an itemised payslip.", completesStep: false },
          { value: "Ask about shift times", label: "Shift times and weekly hours", guidance: "Get the expected start/end times and days in writing; check the hours are allowed for your age.", completesStep: false },
          { value: "Details confirmed in writing", label: "I have the details in writing", guidance: "Keep the written rate, shift hours, and payday information for comparison with your payslip." }
        ] },
        { key: "upfrontCost", type: "select", label: "Were you asked to pay before starting?", options: [
          { value: "No upfront fee mentioned", label: "No fee mentioned", guidance: "Still ask whether a uniform or equipment has a cost before agreeing." },
          { value: "Need to ask about costs", label: "I need to ask about costs", guidance: "Ask whether uniform, training, or equipment costs anything and get the answer in writing.", completesStep: false },
          { value: "Fee requested", label: "A fee was requested", guidance: "Do not pay yet. Show the request to a trusted adult and verify it independently.", completesStep: false }
        ] },
        { key: "nextStep", type: "select", label: "Choose your next step", options: [
          { value: "Ask a trusted adult", label: "Review it with a trusted adult", guidance: "Show the written offer and employer details before sending any documents." },
          { value: "Get details in writing", label: "Ask for missing details in writing", guidance: "Request the role, rate, hours, costs, and payday in a message you can keep.", completesStep: false },
          { value: "Pause and check", label: "Pause and check", guidance: "Do not accept or pay while something is unclear; check with an adult and MOM.", completesStep: false }
        ] }
      ],
      fieldSteps: { role: 0, business: 1, ageRules: 2, payHours: 3, upfrontCost: 4, nextStep: 5 },
      sample: { role: "Weekend café helper", business: "Checked official details", ageRules: "Not yet", payHours: "Ask about rate, breaks, and payday", upfrontCost: "Need to ask about costs", nextStep: "Ask a trusted adult" },
      sampleText: "Sample notes only. Verify real offers before sharing details."
    },
    resources: [
      { label: "MOM: rules for employing young persons and children", url: "https://www.mom.gov.sg/employment-practices/young-persons-and-children" }
    ]
  },
  {
    id: "hard-conversation",
    category: "COMMUNICATION",
    icon: "💬",
    title: "Prepare for a hard conversation",
    description: "Plan what you want to say and how to ask for help.",
    intro: "You can make a plan without recording names or private details. If you feel unsafe, talk to a trusted adult instead of handling it alone.",
    steps: [
      ["Choose one thing you want to change", "Keep the goal small and specific, like agreeing on a time to talk or asking someone to stop interrupting."],
      ["Start with a calm opening", "Use a short sentence about the topic without blaming or guessing what the other person thinks."],
      ["Say what happened", "Describe one example and how it affected you. Keep to what you saw or heard."],
      ["Make a clear request", "Ask for one action that would help, rather than expecting the other person to guess."],
      ["Decide your boundary", "Think about what you will do if the conversation becomes too heated, such as pausing and returning later."],
      ["Pick support if you need it", "Ask a trusted adult to help you practise, join the conversation, or make a safer plan."]
    ],
    examples: [
      "Goal: “I want us to agree on a quiet time for homework.”",
      "Opening: “Could we talk about sharing the living-room space?”",
      "Example: “Yesterday I could not hear my online lesson because the TV was loud.”",
      "Request: “Could the TV be quieter from 7 to 8 pm?”",
      "Boundary: “If we start shouting, I will pause and talk again later.”",
      "Support: “Could I practise what to say with a trusted adult first?”"
    ],
    tool: {
      type: "notes",
      title: "Your conversation summary",
      intro: "Draft short reminders for yourself. You can edit or clear them whenever you want.",
      note: "These notes save on this device. Do not include names or identifying details. If you may be in danger, seek help from a trusted adult.",
      fields: [
        { key: "goal", type: "select", label: "What do you want to do?", options: [
          { value: "Agree on a plan or time", label: "Agree on a plan or time", guidance: "Pick one small result you want, such as a quieter homework time or a clear schedule." },
          { value: "Ask someone to stop a behaviour", label: "Ask someone to stop something", guidance: "Name the action, not the person's character. You can practise a short sentence first." },
          { value: "Ask for help", label: "Ask for help", guidance: "Say what part is difficult and name one kind of help that would make it easier." },
          { value: "Clear up a misunderstanding", label: "Clear up a misunderstanding", guidance: "Describe what you heard or saw and ask what the other person meant." }
        ] },
        { key: "opening", type: "select", label: "Choose a calm opening", options: [
          { value: "Could we talk about this when we both have a moment?", label: "Ask for a time to talk", guidance: "Choose a calm time, not the middle of an argument." },
          { value: "I want to explain something that is bothering me.", label: "Say you want to explain a concern", guidance: "Speak about your own concern without guessing what the other person thinks." },
          { value: "Can I ask you for help with something?", label: "Ask for help", guidance: "Then explain the situation in one or two simple sentences." }
        ] },
        { key: "example", type: "select", label: "Pick a way to explain what happened", options: [
          { value: "Use one recent example and describe what you saw or heard.", label: "Use one recent example", guidance: "Stick to what happened and how it affected you; avoid adding names to this app." },
          { value: "Explain how the situation made it harder to do something.", label: "Explain its effect on you", guidance: "For example, say it made it harder to study, sleep, or understand the plan." },
          { value: "I need help choosing an example.", label: "Ask someone to help me practise", guidance: "Practise with a trusted adult and leave private details out of these notes.", completesStep: false }
        ] },
        { key: "request", type: "select", label: "Choose a clear request", options: [
          { value: "Could we agree on a time that works for both of us?", label: "Agree on a time or plan", guidance: "Suggest one practical change and check whether it works for both people." },
          { value: "Could you please stop doing that while I am speaking?", label: "Ask for a behaviour to stop", guidance: "Keep the request specific and calm. You can pause if the conversation becomes heated." },
          { value: "Could you help me with the first step?", label: "Ask for help with one step", guidance: "Name the first task you need help starting." }
        ] },
        { key: "boundary", type: "select", label: "If it gets heated, what will you do?", options: [
          { value: "Pause and try again later", label: "Pause and try again later", guidance: "Use a short sentence like “I need a break; can we talk later?”" },
          { value: "Ask a trusted adult to join", label: "Ask a trusted adult to join", guidance: "Choose someone who can help keep the conversation calm and safe." },
          { value: "I am worried about my safety", label: "I am worried about my safety", guidance: "Do not handle this alone. Move to a safer place and tell a trusted adult.", completesStep: false }
        ] },
        { key: "support", type: "select", label: "What support would help?", options: [
          { value: "Practise with a trusted adult", label: "Practise with a trusted adult", guidance: "Ask them to listen while you practise the opening and request." },
          { value: "Ask an adult to join", label: "Ask an adult to join", guidance: "Ask the adult to help explain the plan and keep the discussion respectful." },
          { value: "Talk to an adult first", label: "Talk to an adult first", guidance: "Share only what you are comfortable sharing and ask what a safe next step could be.", completesStep: false }
        ] }
      ],
      fieldSteps: { goal: 0, opening: 1, example: 2, request: 3, boundary: 4, support: 5 },
      sample: {
        goal: "Agree on a plan or time",
        opening: "Could we talk about this when we both have a moment?",
        example: "Use one recent example and describe what you saw or heard.",
        request: "Could we agree on a time that works for both of us?",
        boundary: "Pause and try again later",
        support: "Practise with a trusted adult"
      },
      sampleText: "Sample conversation notes only. Avoid private or identifying details."
    }
  }
];

checklistModules.push(
  {
    id: "bto-planning",
    category: "HOUSING",
    icon: "🏢",
    title: "Plan for a future BTO",
    description: "Learn the steps and costs of buying a new HDB flat in the future.",
    intro: "This is a future-planning guide, not a suggestion to apply as a teenager. BTO eligibility, financing, grants, and procedures can change. Check current HDB information with your family before making any decision.",
    steps: [
      ["Learn who can apply", "Read HDB's current eligibility rules and application routes. Do not rely on a social post, salesperson, or old advice for eligibility."],
      ["Talk about needs before choosing a flat", "Discuss location, commute, flat size, accessibility, and who would live there. A popular estate is not automatically the right fit."],
      ["Get a realistic price estimate", "Use current HDB information to understand the flat price, grants, loan options, and payments. Treat estimates as planning numbers, not a promise."],
      ["Plan upfront cash and savings", "Budget for the costs due at different stages, such as option fees, downpayment, legal fees, stamp duty, and moving costs. Exact amounts depend on the rules and loan."],
      ["Check the monthly plan", "Include loan instalments and other housing bills alongside food, transport, and savings. Avoid using every dollar of monthly income."],
      ["Review together before any application", "Ask a trusted adult to review eligibility, financing, and documents. Use HDB's official channels and never rush a payment because of pressure."]
    ],
    examples: [
      "A friend says everyone can apply for a BTO. Check HDB's current eligibility rules instead of assuming that is true.",
      "A shorter trip to work or school may matter more day to day than choosing an estate only because it is popular.",
      "Use an official HDB estimate and write down which figures are confirmed and which are still guesses.",
      "Make a list of payments by date so a large upfront cost does not surprise you.",
      "If a projected instalment leaves no room for bills or emergencies, pause and review the plan.",
      "Before submitting a form or transferring money, ask an adult to verify the steps on HDB's official site."
    ],
    tool: {
      type: "btoPlan",
      title: "Plan a BTO savings and monthly-cost estimate",
      intro: "Use figures from current HDB information or a family discussion. This does not check eligibility, approve a loan, or predict a flat price.",
      note: "A BTO purchase is a major future commitment. Do not enter account numbers or personal identifiers, and do not treat this estimate as loan or eligibility advice.",
      fields: [
        { key: "eligibilityStage", type: "select", label: "What do you know about eligibility?", options: [
          { value: "learning", label: "I'm learning for a future plan", guidance: "You do not need to apply now. Learn that HDB checks the applicants' age, citizenship, family situation, and housing history." },
          { value: "household", label: "An adult in my household may apply", guidance: "Ask the adult to check HDB's current eligibility rules for their household. Do not guess or share identity numbers here." },
          { value: "not-sure", label: "I'm not sure who would apply", guidance: "Start with HDB's eligibility page, then ask a trusted adult which household members would be involved.", completesStep: false }
        ] },
        { key: "homePriority", type: "select", label: "What would matter most when comparing homes?", options: [
          { value: "commute", label: "Commute to work, school, or family", guidance: "Compare typical travel time and fare using the routes you would actually take." },
          { value: "budget", label: "Price and monthly affordability", guidance: "Use current official estimates and include other bills, not only the loan instalment." },
          { value: "size", label: "Flat size and household needs", guidance: "List who may live there and what space or accessibility needs matter." },
          { value: "location", label: "Nearby shops and services", guidance: "Check how far everyday places such as groceries, clinics, and transport are." },
          { value: "support", label: "Being near family or support", guidance: "Compare travel to the people who may be part of your household's support network." },
          { value: "not-sure", label: "I'm not sure yet", guidance: "Talk through commute, costs, size, and support with the household before choosing.", completesStep: false }
        ] },
        { key: "priceSource", type: "select", label: "What price information have you found?", options: [
          { value: "not-checked", label: "I haven't checked yet", guidance: "Use HDB's current information and note the date you checked it.", completesStep: false },
          { value: "official", label: "I found current information on HDB's site", guidance: "Write down the project or estimate and when you checked it. Confirm any grants or loan assumptions separately." },
          { value: "unofficial", label: "I only saw a post or old screenshot", guidance: "Treat it as unverified. Find the current HDB page before using any price in a plan.", completesStep: false }
        ] },
        { key: "targetCash", label: "Estimated upfront amount to prepare (S$)", placeholder: "e.g. 30000" },
        { key: "currentSavings", label: "Savings set aside for this goal (S$)", placeholder: "e.g. 5000" },
        { key: "monthlySaving", label: "Possible monthly saving (S$)", placeholder: "e.g. 400" },
        { key: "takeHome", label: "Combined monthly take-home income (S$)", placeholder: "e.g. 6000" },
        { key: "installment", label: "Estimated monthly loan instalment (S$)", placeholder: "e.g. 1200" },
        { key: "otherBills", label: "Other monthly housing bills (S$)", placeholder: "e.g. 350" }
      ],
      fieldSteps: { eligibilityStage: 0, homePriority: 1, priceSource: 2, targetCash: 3, currentSavings: 3, monthlySaving: 3, takeHome: 4, installment: 4, otherBills: 4 },
      sample: { targetCash: 30000, currentSavings: 5000, monthlySaving: 400, takeHome: 6000, installment: 1200, otherBills: 350 },
      sampleText: "Sample amounts only. Replace them with current official estimates and your family's real figures."
    },
    resources: [
      { label: "HDB: search current flat eligibility", url: "https://www.google.com/search?q=site%3Ahdb.gov.sg+flat+eligibility+BTO+Singapore" },
      { label: "HDB: search buying a flat", url: "https://www.google.com/search?q=site%3Ahdb.gov.sg+buying+a+flat+application+Singapore" },
      { label: "MoneySense: search current housing guidance", url: "https://www.google.com/search?q=site%3Amoneysense.gov.sg+housing+home+loan+planning+Singapore" }
    ]
  },
  {
    id: "marriage-planning",
    category: "RELATIONSHIPS",
    icon: "💍",
    title: "Understand marriage planning",
    description: "Learn about free choice, practical discussions, legal steps, and costs.",
    intro: "This is a future-planning and safety guide, not advice to marry young. Marriage has legal and financial consequences. Both people must be free to choose; check current Singapore requirements with the relevant official service and a trusted adult.",
    steps: [
      ["Make sure the choice is freely yours", "A healthy decision is not made through threats, pressure, fear, or rushing. You can pause, say no, or ask for help."],
      ["Talk through what daily life would look like", "Discuss where to live, study or work plans, household responsibilities, family expectations, and how disagreements will be handled."],
      ["Learn which legal process applies", "Singapore civil and Muslim marriages follow different processes. Check current requirements directly with ROM or ROMM; do not rely on hearsay."],
      ["Plan costs without taking risky debt", "List ceremony, clothing, transport, food, and other costs. A celebration can be simple; avoid borrowing or spending money needed for essentials."],
      ["Know what documents and dates are needed", "Use official instructions for notices, appointments, documents, and any required sessions. Do not share identity documents through an unverified link."],
      ["Keep support and safety in the plan", "Choose trusted people you can talk to privately. If anyone is pressuring or frightening you, focus on safety and get help before taking any step."]
    ],
    examples: [
      "If someone says you must decide immediately or they will punish you, pause and speak to a safe adult.",
      "Talk about study plans and money as well as the ceremony; these affect everyday life.",
      "Check whether ROM or ROMM applies and read the official requirements for your situation.",
      "Set a limit for celebration costs and do not use rent, food, or emergency money for extras.",
      "Check the official website yourself before uploading documents or paying any fee.",
      "If it feels unsafe to say no alone, ask a trusted adult or professional service to help you make a safe plan."
    ],
    tool: {
      type: "savingsGoal",
      title: "Plan a future celebration budget",
      intro: "Estimate a savings timeline for a future event. The tool does not recommend getting married or borrowing money.",
      note: "Use made-up figures if you are only learning. Keep essential bills and emergency savings separate; do not enter private names or account details.",
      fields: [
        { key: "legalProcess", type: "select", label: "Which process are you learning about?", options: [
          { value: "civil", label: "Civil marriage (ROM)", guidance: "Use the official Registry of Marriages (ROM) page to check current steps and requirements." },
          { value: "muslim", label: "Muslim marriage (ROMM)", guidance: "Use the official Registry of Muslim Marriages (ROMM) page to check current steps and requirements." },
          { value: "unsure", label: "I'm not sure yet", guidance: "Compare the official ROM and ROMM information with a trusted adult; you do not need to decide now.", completesStep: false }
        ] },
        { key: "goalTotal", label: "Estimated total event budget (S$)", placeholder: "e.g. 8000" },
        { key: "savedAmount", label: "Amount already set aside (S$)", placeholder: "e.g. 1000" },
        { key: "monthlySave", label: "Possible amount to save each month (S$)", placeholder: "e.g. 200" }
      ],
      fieldSteps: { legalProcess: 2, goalTotal: 3, savedAmount: 3, monthlySave: 3 },
      sample: { goalTotal: 8000, savedAmount: 1000, monthlySave: 200 },
      sampleText: "Sample numbers show only the savings math. A low-cost or no-cost celebration is also a valid choice."
    },
    resources: [
      { label: "Registry of Marriages (ROM)", url: "https://www.marriage.gov.sg/" },
      { label: "ROMM: Muslim marriage information", url: "https://www.marriage.gov.sg/muslim-marriage/" },
      { label: "MSF: search family support services", url: "https://www.google.com/search?q=site%3Amsf.gov.sg+family+support+services+Singapore" }
    ]
  },
  {
    id: "insurance-basics",
    category: "MONEY",
    icon: "🛡️",
    title: "Understand insurance",
    description: "Compare what a policy costs and covers before deciding.",
    intro: "Insurance wording can be confusing, and a cheaper premium does not automatically make a policy better. This guide is for learning; ask a trusted adult and check official Singapore resources before buying, changing, or cancelling cover.",
    steps: [
      ["Name the risk you want to understand", "Start with what a policy is meant to help with, such as hospital bills, accidents, or damage. Do not buy something just because a salesperson says it is urgent."],
      ["Identify the kind of policy", "Learn whether it is health, life, accident, travel, or another type. Different policies protect against different events."],
      ["Read what is and is not covered", "Check exclusions, waiting periods, claim limits, deductibles, co-payments, and how to make a claim. Ask for unclear terms in writing."],
      ["Check the long-term cost", "Compare premiums over time and whether they can change. Make sure costs fit the household budget without relying on uncertain income."],
      ["Verify who is advising you", "Check the financial institution or representative through MAS's official directory. Do not share passwords, OTPs, or Singpass details."],
      ["Pause before signing or cancelling", "Take time to read the full policy documents with a trusted adult. Do not cancel existing protection until you understand what would be lost and what replaces it."]
    ],
    examples: [
      "Ask what specific bill or event this policy is designed to help with.",
      "A travel policy and a hospital policy do not cover the same situations.",
      "A policy may exclude an event or require you to pay part of a bill yourself.",
      "A premium that looks small monthly can add up over a year; compare the full cost.",
      "Find the institution or representative using MAS's site, not a link in an unexpected message.",
      "Ask for time to review the documents. You do not have to decide during a sales call."
    ],
    tool: {
      type: "insuranceCompare",
      title: "Compare two policy quotes",
      intro: "Enter the quoted monthly premium and cover amount for each option. The tool compares figures only; it cannot judge policy quality or suitability.",
      note: "Policy exclusions, claim rules, premium changes, and your needs matter as much as price. Ask a trusted adult or qualified adviser to review the documents.",
      fields: [
        { key: "riskType", type: "select", label: "What kind of cost or risk are you learning about?", options: [
          { value: "health", label: "Hospital or medical bills", guidance: "Start with what the policy says about treatment, exclusions, deductibles, and claims." },
          { value: "accident", label: "Accidents or injuries", guidance: "Check which events and activities are covered and what the claim limits are." },
          { value: "travel", label: "Problems while travelling", guidance: "Check destination rules, medical cover, cancellations, and exclusions for activities." },
          { value: "income", label: "Financial support for dependants", guidance: "Ask what event the policy covers, who may receive a benefit, and how long premiums are paid." },
          { value: "belongings", label: "Damage to a home or belongings", guidance: "Check which belongings or events are covered, plus claim limits and excess amounts." },
          { value: "unsure", label: "I'm not sure yet", guidance: "Use MoneySense's insurance guide to learn the main types before comparing products.", completesStep: false }
        ] },
        { key: "policyType", type: "select", label: "Which kind of policy are you looking at?", options: [
          { value: "health", label: "Health or hospital", guidance: "Compare treatment coverage, exclusions, waiting periods, and out-of-pocket costs." },
          { value: "life", label: "Life or financial protection", guidance: "Check what event is covered, who receives a benefit, and the premium schedule." },
          { value: "accident", label: "Personal accident", guidance: "Check covered activities, injuries, claim limits, and exclusions." },
          { value: "travel", label: "Travel", guidance: "Check where and when it applies, medical cover, cancellations, and activity exclusions." },
          { value: "home", label: "Home or belongings", guidance: "Check the property or items covered, claim limits, excess, and exclusions." },
          { value: "other", label: "Another type", guidance: "Find the product summary and write down what event the policy is meant to cover." },
          { value: "unsure", label: "I don't know yet", guidance: "Check the product summary or ask for the policy type in writing before comparing.", completesStep: false }
        ] },
        { key: "aPremium", label: "Option A monthly premium (S$)", placeholder: "e.g. 35" },
        { key: "aCover", label: "Option A stated cover amount (S$)", placeholder: "e.g. 100000" },
        { key: "bPremium", label: "Option B monthly premium (S$)", placeholder: "e.g. 42" },
        { key: "bCover", label: "Option B stated cover amount (S$)", placeholder: "e.g. 150000" },
        { key: "monthlyIncome", label: "Monthly take-home income for comparison (optional)", placeholder: "e.g. 2500" }
      ],
      fieldSteps: { riskType: 0, policyType: 1, aPremium: 2, aCover: 2, bPremium: 2, bCover: 2, monthlyIncome: 3 },
      sample: { aPremium: 35, aCover: 100000, bPremium: 42, bCover: 150000, monthlyIncome: 2500 },
      sampleText: "Sample quotes are invented examples. Real policies can have very different terms and exclusions."
    },
    resources: [
      { label: "MoneySense: insurance", url: "https://www.moneysense.gov.sg/insurance/" },
      { label: "MAS: Financial Institutions Directory", url: "https://eservices.mas.gov.sg/fid" }
    ]
  }
);

const scriptTemplates = [
  {
    id: "repair",
    title: "Ask for a repair",
    category: "HOUSING",
    description: "Tell your landlord about a leak in your rented room or flat.",
    fields: [
      { key: "name", label: "Their name", placeholder: "e.g. Jordan" },
      { key: "issue", label: "What needs fixing", placeholder: "e.g. water is dripping under the sink" },
      { key: "time", label: "When it started", placeholder: "e.g. around 8 pm yesterday" }
    ],
    body: "Hi {{name}},\n\nI am staying at [room/unit and block]. I noticed {{issue}} at {{time}}. Could you let me know when it can be checked or repaired?\n\nI have kept clear of the affected area and can send a photo if helpful. Please let me know what I should do next.\n\nThank you,\n{{your name}}",
    tip: "For an HDB common area such as a corridor light or lift, contact the Town Council instead of trying to arrange a repair yourself. For a leak inside your rental, tell your landlord or property manager.",
    resources: [
      { label: "HDB: search current public-housing information", url: "https://www.google.com/search?q=site%3Ahdb.gov.sg+public+housing+Singapore" }
    ]
  },
  {
    id: "bank",
    title: "Ask about a charge",
    category: "MONEY",
    description: "Ask your bank about an unfamiliar card or PayNow transaction.",
    fields: [
      { key: "bank", label: "Bank", placeholder: "e.g. the bank shown in your app" },
      { key: "date", label: "Transaction date", placeholder: "e.g. 12 May" },
      { key: "amount", label: "Amount in S$", placeholder: "e.g. S$18.50" }
    ],
    body: "Hello {{bank}} support,\n\nI noticed a transaction on {{date}} for {{amount}} that I do not recognise. Could you help me check whether it was a card payment or a PayNow transfer and tell me what to do next?\n\nIf my account may be at risk, please tell me how to secure it. I will not send my password, PIN, one-time password, or full card details by message.\n\nThank you,\n{{your name}}",
    tip: "Use the bank's official app or the number printed on your card or statement. Never share an OTP, Singpass password, or banking password with a caller.",
    resources: [
      { label: "ScamShield: get help if you have been scammed", url: "https://www.scamshield.gov.sg/i-have-been-scammed/" }
    ]
  },
  {
    id: "appointment",
    title: "Book an appointment",
    category: "HEALTH",
    description: "Contact a polyclinic or GP clinic about a routine visit.",
    fields: [
      { key: "clinic", label: "Clinic", placeholder: "e.g. a nearby polyclinic or GP" },
      { key: "reason", label: "General reason", placeholder: "e.g. a routine check-up" },
      { key: "availability", label: "Good days or times", placeholder: "e.g. weekday afternoons" }
    ],
    body: "Hello, I am calling to ask about booking an appointment at {{clinic}}. I would like to arrange a visit for {{reason}}. Do I need to book ahead, and are there any appointments {{availability}}?\n\nCould you also tell me the estimated fee and what I should bring? I will provide personal details only through your official booking process.\n\nMy name is {{your name}}. Thank you.",
    tip: "If you are under 18, ask a parent or trusted adult how to arrange care and what consent rules apply. Do not put your NRIC number or medical details into an ordinary message."
  },
  {
    id: "payslip",
    title: "Ask about your payslip",
    category: "WORK",
    description: "Politely check a pay amount or missing shift.",
    fields: [
      { key: "manager", label: "Manager or payroll contact", placeholder: "e.g. Mei" },
      { key: "period", label: "Pay period", placeholder: "e.g. 1–15 June" },
      { key: "question", label: "What you want checked", placeholder: "e.g. my Sunday shift is missing" }
    ],
    body: "Hi {{manager}},\n\nI am checking my payslip for {{period}} and have a question about {{question}}. Could you help me understand how this was calculated?\n\nI have noted the dates and hours I worked and can share them through the usual work channel if helpful. Thank you for checking.\n\nRegards,\n{{your name}}",
    tip: "Keep a record of your shifts and payslips. For Singapore salary guidance, see MOM's official page; if you need advice about a salary dispute, TADM can help.",
    resources: [
      { label: "MOM: salary and payslip information", url: "https://www.mom.gov.sg/employment-practices/salary/paying-salary" },
      { label: "TADM: employment dispute advice", url: "https://www.tal.sg/tadm" }
    ]
  }
];

scriptTemplates.push(
  {
    id: "bto-questions",
    title: "Ask about future BTO planning",
    category: "HOUSING",
    description: "Ask a trusted adult to review current HDB information with you.",
    fields: [
      { key: "adult", label: "Trusted adult", placeholder: "e.g. my parent or guardian" },
      { key: "topic", label: "What you want to understand", placeholder: "e.g. eligibility or the cost estimate" }
    ],
    body: "Hi {{adult}},\n\nI am learning about future BTO planning and would like help understanding {{topic}}. Could we look at the current information on HDB's official website together?\n\nI know the rules can change, so I do not want to rely on old advice or make a decision based on a guess. Thank you.",
    tip: "This is a learning conversation, not an application. Do not send NRIC details or financial documents in an ordinary chat."
  },
  {
    id: "marriage-safety",
    title: "Ask for time and support",
    category: "RELATIONSHIPS",
    description: "Use a calm message to pause a decision or ask someone safe to help.",
    fields: [
      { key: "person", label: "Safe person to contact", placeholder: "e.g. a trusted adult" },
      { key: "request", label: "What support you need", placeholder: "e.g. time to talk privately" }
    ],
    body: "Hi {{person}},\n\nI need help with a personal decision. I would like {{request}} before I make any choices. Could we talk somewhere private and safe?\n\nPlease do not share this message with anyone else unless we agree it is needed to keep me safe.",
    tip: "Only send this if it is safe to do so. If you are in immediate danger, move to safety and contact emergency help instead."
  },
  {
    id: "insurance-questions",
    title: "Ask an insurer to explain a policy",
    category: "MONEY",
    description: "Request clear answers about cover, exclusions, and cost.",
    fields: [
      { key: "provider", label: "Provider or representative", placeholder: "e.g. the company name" },
      { key: "policy", label: "Policy type", placeholder: "e.g. accident cover" }
    ],
    body: "Hello {{provider}},\n\nI am reviewing a {{policy}} policy. Could you explain in writing:\n- what situations are covered and excluded;\n- any waiting period, deductible, co-payment, or claim limit;\n- how the premium could change and how to cancel; and\n- where I can read the full policy wording?\n\nI will review the information with a trusted adult before deciding. I will not share passwords, OTPs, or Singpass details.",
    tip: "Verify the provider or representative through MAS's official directory. Do not make a rushed decision during a call."
  }
);

const decisionScenarios = [
  {
    id: "unsafe",
    icon: "🆘",
    category: "URGENT",
    title: "I feel unsafe",
    description: "Get Singapore emergency help or reach a trusted adult.",
    tree: {
      question: "Is someone in immediate danger or seriously hurt right now?",
      yes: {
        title: "Get emergency help in Singapore",
        summary: "Call the right Singapore emergency service, then follow the operator's instructions.",
        steps: ["Call 995 for a fire or life-threatening medical emergency, such as someone unconscious or struggling to breathe. Call 999 for immediate police help.", "Move to a safer place if you can. Do not put yourself in danger to help.", "Give the operator the exact location, such as block, street, unit, or a nearby landmark, and explain what happened."],
        caution: "If it is not safe to speak, SPF Emergency SMS is 70999. SCDF Emergency SMS 70995 is for people who are deaf, hard-of-hearing, or have speech impairment. Use SMS only as intended; call if you can.",
        resources: [
          { label: "Singapore Police Force: emergency numbers and contact options", url: "https://www.police.gov.sg/Contact-Us" },
          { label: "SCDF: emergency medical services", url: "https://www.scdf.gov.sg/home/about-scdf/emergency-medical-services" }
        ]
      },
      no: {
        question: "Can you move to a staffed public place or reach a trusted adult now?",
        yes: {
          title: "Get near someone who can help",
          summary: "A school staff member, family member, security officer, or staffed public place can help you make a plan.",
          steps: ["Move somewhere with other people around, such as a nearby shop, MRT station staff area, or school general office, if it is safe to do so.", "Tell a trusted adult what happened, where you are, and what you need.", "If danger becomes immediate, call 999 for police help or 995 for fire or a life-threatening medical emergency."],
          caution: "If it is not safe to speak to police, SPF Emergency SMS is 70999. Choose a trusted adult who will take you seriously."
        },
        no: {
          title: "Reach out without increasing the risk",
          summary: "Focus on letting a safe person know where you are and what is happening.",
          steps: ["If it is safe, send a short message to a trusted adult with your location and ask them to call you or come get you.", "If you are in a public place, approach an employee, security officer, or uniformed staff member and ask for help.", "If danger becomes immediate, call 999 for police help or 995 for a fire or life-threatening medical emergency."],
          caution: "Do not confront the person or go somewhere more isolated. SPF Emergency SMS is 70999 if it is not safe to talk to police."
        }
      }
    }
  },
  {
    id: "missing-card",
    icon: "💳",
    category: "MONEY",
    title: "My bank card is missing",
    description: "Act quickly if your card or PayNow access is missing.",
    tree: {
      question: "Could someone else use your card, banking app, or Singpass right now?",
      yes: {
        title: "Secure your bank account now",
        summary: "Use official channels to stop further access and get help.",
        steps: ["Open your bank's official app or call the anti-scam number on your card or bank website. Ask them to block the card or account access and check any PayNow transfers.", "If Singpass may be compromised, secure it using the official Singpass app or website and ask a trusted adult for help.", "Keep the case number and screenshots of transactions. If money was taken, contact the Police and report what happened."],
        caution: "Never tell anyone an OTP, banking password, Singpass password, or card PIN. Do not use a number or link sent by a stranger.",
        resources: [
          { label: "ScamShield: steps to take if you have been scammed", url: "https://www.scamshield.gov.sg/i-have-been-scammed/" },
          { label: "ScamShield: 24/7 helpline at 1799", url: "https://www.scamshield.gov.sg/check-for-scams/scamshield-helpline/" }
        ]
      },
      no: {
        question: "Have you checked your wallet, bags, and the last place you used it?",
        yes: {
          title: "Lock it while you check",
          summary: "A temporary lock can help while you search; ask your bank if you cannot find the card.",
          steps: ["Use the card-lock option in your bank's official app, if it has one.", "Check the last shop, canteen, or transport trip where you remember using it.", "If it does not turn up, report it missing to the bank and check recent transactions."],
          caution: "A temporary lock may not replace reporting a lost card. Follow your bank's instructions."
        },
        no: {
          title: "Do a quick search, then protect it",
          summary: "Check nearby first, but do not delay if you think it was stolen.",
          steps: ["Check your wallet, school bag, and the last shop or place you visited.", "If you still cannot find it, lock or report it using your bank's official app or the number on your card.", "Review recent card and PayNow activity. Tell a trusted adult if anything looks wrong."],
          caution: "Use contact details you find yourself, not links or phone numbers in unexpected messages."
        }
      }
    }
  },
  {
    id: "home-problem",
    icon: "🏠",
    category: "HOUSING",
    title: "Something is wrong at home",
    description: "Know when to call SCDF, your landlord, or the Town Council.",
    tree: {
      question: "Is there smoke, a fire, or is someone seriously hurt?",
      yes: {
        title: "Leave and call 995",
        summary: "SCDF handles fire and life-threatening medical emergencies in Singapore.",
        steps: ["Alert people nearby and leave the flat or building by a safe route. Do not use a lift during a fire.", "Once outside and safe, call 995 and give the block, street, unit, and what is happening.", "Tell your landlord or building security after you have contacted emergency help."],
        caution: "Do not go back inside or try to fight a fire. Follow SCDF responders' instructions.",
        resources: [
          { label: "SCDF: when to call 995", url: "https://www.scdf.gov.sg/home/about-scdf/emergency-medical-services" }
        ]
      },
      no: {
        question: "Is water leaking near electrical sockets, or is the ceiling bulging?",
        yes: {
          title: "Keep clear and alert an adult",
          summary: "Water and electricity or a heavy, bulging ceiling can be dangerous.",
          steps: ["Keep people away from the wet area. Do not touch switches, plugs, or appliances near water.", "Tell your parent, guardian, or landlord immediately and ask them to arrange urgent help.", "If the ceiling looks like it may fall, leave the room. If anyone is hurt or there is immediate danger, call 995."],
          caution: "Do not climb, open electrical panels, or try to fix wiring or pipes yourself."
        },
        no: {
          question: "Is the problem in a shared HDB area, like the corridor, lift, or void deck?",
          yes: {
            title: "Report a shared-area problem",
            summary: "HDB common areas are usually maintained through the Town Council for the block.",
            steps: ["Tell a parent or guardian and note the block, floor, and exact location.", "Report the issue to the Town Council for your estate. Do not block corridors or try to repair shared equipment.", "If there is immediate danger, keep away and call 995 for fire or serious injury."],
            caution: "For a problem inside a rented room or flat, contact the landlord instead."
          },
          no: {
            title: "Tell the landlord and keep a record",
            summary: "For a non-urgent issue inside a rented home, send a clear written message.",
            steps: ["Take a photo if it is safe and note when you first noticed the issue.", "Tell the landlord or property manager what happened and ask when it can be checked.", "Save the message and reply. Ask a trusted adult to help if it is not being addressed."],
            caution: "Rental responsibilities depend on your agreement and current rules. Get an adult to help before agreeing to pay for repairs."
          }
        }
      }
    }
  },
  {
    id: "possible-scam",
    icon: "📱",
    category: "SCAM SAFETY",
    title: "I might be facing a scam",
    description: "A suspicious PayNow request, online sale, or urgent caller.",
    tree: {
      question: "Have you already sent money, shared an OTP, or installed an app someone asked you to?",
      yes: {
        title: "Act fast and get help",
        summary: "Quick action may help limit more loss. You are not in trouble for asking for help.",
        steps: ["Tell a trusted adult now. Contact your bank using its official app or anti-scam hotline and ask it to secure your account.", "Call the 24/7 ScamShield Helpline at 1799 for guidance. If you need immediate police help, call 999.", "Save chats, phone numbers, transaction details, and screenshots. Report the scam through the official ScamShield or Police channels."],
        caution: "Do not pay anyone who promises to recover your money, and do not install remote-access apps or share another OTP.",
        resources: [
          { label: "ScamShield: what to do if you have been scammed", url: "https://www.scamshield.gov.sg/i-have-been-scammed/" },
          { label: "ScamShield: call 1799 for help checking a scam", url: "https://www.scamshield.gov.sg/check-for-scams/scamshield-helpline/" }
        ]
      },
      no: {
        question: "Is the person rushing you, asking for an OTP/password, or telling you to move a conversation off-platform?",
        yes: {
          title: "Pause and check independently",
          summary: "Pressure, secrecy, and requests for codes or transfers are warning signs.",
          steps: ["Stop replying for now. Do not click the link, scan the QR code, transfer money, or share personal details.", "Check the message or number using ScamShield, or ask a trusted adult to look with you.", "Contact the organisation using a number from its official website or app, not the message."],
          caution: "Government officials will never ask you to transfer money or disclose bank login details over a phone call. Call ScamShield at 1799 if unsure.",
          resources: [
            { label: "ScamShield: check a suspicious message or call", url: "https://www.scamshield.gov.sg/check-for-scams/" }
          ]
        },
        no: {
          title: "Verify before you act",
          summary: "A real message can wait while you check it through a separate trusted channel.",
          steps: ["Look up the company or seller yourself instead of using links in the message.", "For an online sale, keep payment and chat on the platform and be wary of QR codes or links asking for card details.", "Ask a trusted adult to check anything involving money, Singpass, bank details, or an unfamiliar job offer."],
          caution: "If you are still unsure, call the ScamShield Helpline at 1799 or check the official ScamShield site.",
          resources: [
            { label: "ScamShield: check for scams", url: "https://www.scamshield.gov.sg/check-for-scams/" }
          ]
        }
      }
    }
  }
];

decisionScenarios.push(
  {
    id: "work-offer-check",
    icon: "🧾",
    category: "WORK",
    title: "Check a job offer",
    description: "Spot pressure or missing details before accepting a part-time job.",
    tree: {
      question: "Did someone ask you to pay money, share an OTP, or hand over your banking login to get this job?",
      yes: {
        title: "Pause: do not pay or share codes",
        summary: "A request for an OTP or banking password is not a normal job requirement. Upfront payment pressure is a warning sign.",
        steps: ["Do not transfer money, scan a payment QR code, or share an OTP, password, Singpass details, or bank login.", "Show the offer to a trusted adult and verify the employer using contact details you find independently.", "If you already sent money or a code, contact your bank through its official app or number and use ScamShield's official help."],
        caution: "If money may have been taken, contact your bank promptly. Never use a phone number or link supplied by the suspicious message."
      },
      no: {
        question: "Do you have the employer's name, work duties, pay rate, hours, and payment dates in writing?",
        yes: {
          title: "Review the written offer before agreeing",
          summary: "A written record makes it easier to understand the job and check whether the terms are suitable.",
          steps: ["Compare the offer with the hours, pay, and duties you discussed.", "Ask a trusted adult to help check the employer and any terms you do not understand.", "Keep a copy of the agreed terms and record the hours you work."],
          caution: "Check current MOM rules for young workers and the specific job. Do not start work that feels unsafe or is not allowed."
        },
        no: {
          title: "Ask for the important details first",
          summary: "You can ask questions before deciding; you do not have to accept a vague offer.",
          steps: ["Ask for the employer's legal name, work location, duties, pay rate, hours, and pay schedule in writing.", "Check current MOM guidance about age-related work rules with a trusted adult.", "If the employer refuses basic details or keeps pressuring you, pause and get advice before replying."],
          caution: "Do not send identity documents, bank details, or passwords to an unverified contact."
        }
      }
    }
  },
  {
    id: "bto-readiness",
    icon: "🏢",
    category: "HOUSING",
    title: "Prepare for a future BTO decision",
    description: "Check official eligibility and the household's full budget before applying.",
    tree: {
      question: "Have you and the people applying checked current eligibility and financing information on HDB's official site?",
      yes: {
        question: "Would the estimated monthly instalment and housing bills still leave money for essentials and emergencies?",
        yes: {
          title: "Review the whole plan before deciding",
          summary: "A workable estimate is a starting point, not a promise that a flat or loan is available.",
          steps: ["Recheck the figures using current HDB information and the household's real income and expenses.", "Ask an adult to review application steps, CPF use, loan terms, and documents.", "Only submit information through the official HDB process when the eligible applicants are ready."],
          caution: "Do not rely on this guide to confirm eligibility or affordability. Rules and financial circumstances can change."
        },
        no: {
          title: "Pause and adjust the plan",
          summary: "If essentials or emergency savings would be squeezed, the estimate needs another look.",
          steps: ["Review flat choices, timing, savings, and other costs with the household.", "Use current official estimates rather than guessing at grants or instalments.", "Get independent help before taking a loan or paying a fee."],
          caution: "Do not borrow from an unverified lender or rush into a commitment because a sales contact says time is running out."
        }
      },
      no: {
        title: "Start with official eligibility information",
        summary: "The next step is learning the current rules together, not submitting an application.",
        steps: ["Open HDB's official flat eligibility and buying information with a trusted adult.", "Write down questions about the route, costs, and documents that apply to your family.", "Use the official HDB contact channels if the information is unclear."],
        caution: "This app cannot check whether a person or household qualifies. A teenager should not apply or make housing commitments alone."
      }
    }
  },
  {
    id: "marriage-choice",
    icon: "💍",
    category: "RELATIONSHIPS",
    title: "Check that a marriage decision is safe",
    description: "Pause, get support, and make sure choices are freely made.",
    tree: {
      question: "Is anyone pressuring, threatening, or frightening you about marriage?",
      yes: {
        title: "Focus on safety and get support",
        summary: "You deserve time and a choice without threats. You do not have to manage pressure alone.",
        steps: ["If safe, tell a trusted adult privately and explain what is happening.", "Move to a safer place if you feel at risk. If there is immediate danger, call 999 for police help or 995 for a life-threatening medical emergency.", "Ask the adult to help connect you with an appropriate support service and plan what to do next."],
        caution: "Do not confront someone alone if that could make things less safe. Use a safe device or contact method if messages may be monitored."
      },
      no: {
        question: "Do both people feel free to say no, wait, and ask questions without punishment?",
        yes: {
          title: "Keep learning without rushing",
          summary: "Future planning should leave room for questions, time, and independent choices.",
          steps: ["Check current requirements directly with ROM or ROMM, depending on the process.", "Talk through study, work, housing, money, and support plans with trusted people.", "Wait until the people involved are legally eligible, informed, and freely choosing."],
          caution: "This guide is for future learning and is not encouragement to marry as a teenager."
        },
        no: {
          title: "Pause and talk to someone safe",
          summary: "If saying no or waiting does not feel safe, get support before taking any step.",
          steps: ["Choose a trusted adult who will listen and keep your safety in mind.", "Ask to speak privately and explain what makes it hard to pause or say no.", "If there is immediate danger, move to safety and call 999."],
          caution: "You do not need to decide during this conversation. Your safety comes first."
        }
      }
    }
  },
  {
    id: "insurance-offer",
    icon: "🛡️",
    category: "MONEY",
    title: "Check an insurance offer",
    description: "Know when to pause and what to read before choosing a policy.",
    tree: {
      question: "Is someone asking for your password or OTP, or pressuring you to sign or pay immediately?",
      yes: {
        title: "Stop and verify independently",
        summary: "Passwords and OTPs should remain private, and a real decision should allow time to read the documents.",
        steps: ["Do not share any password, OTP, Singpass details, or banking login.", "End the conversation and check the company or representative through MAS's official directory.", "Ask a trusted adult to help verify the offer using contact details found independently."],
        caution: "If you shared a banking code or sent money, contact your bank using its official app or phone number."
      },
      no: {
        question: "Have you read the cover, exclusions, claim rules, and how the premium may change?",
        yes: {
          title: "Compare carefully before deciding",
          summary: "Clear terms help you compare, but the cheapest policy is not automatically suitable.",
          steps: ["Compare the full policy wording and yearly cost, not just the headline cover amount.", "Ask a trusted adult or qualified adviser to explain anything unclear.", "Keep a copy of the documents and the provider's official contact details."],
          caution: "Do not cancel existing cover until you understand what would be lost and what replaces it."
        },
        no: {
          title: "Ask for the full policy documents",
          summary: "You can take time to review the details before making a decision.",
          steps: ["Ask for the policy wording, exclusions, claim requirements, premium schedule, and cancellation terms in writing.", "Verify the institution or representative through MAS's official directory.", "Review the documents with a trusted adult before signing or paying."],
          caution: "Do not decide based only on a verbal promise or an online summary."
        }
      }
    }
  }
);

const milestoneHubs = [
  {
    id: "first-job",
    title: "First Job",
    icon: "🧾",
    description: "Go from checking an offer to understanding your first pay.",
    intro: "A job hub for learning about a safe offer, pay, and what to do if something looks wrong. Check current MOM rules with a trusted adult, especially if you are under 18.",
    guideIds: ["first-job", "job-first-pay", "first-budget"],
    milestones: [
      "Check the offer and young-worker rules.",
      "Record hours and understand a payslip.",
      "Plan how your first pay will be used."
    ]
  },
  {
    id: "buying-bto",
    title: "Buying a BTO",
    icon: "🏢",
    description: "Learn the future home-buying process and plan costs carefully.",
    intro: "A future-planning hub. HDB eligibility and finances are household-specific, rules change, and a teenager should not apply or make commitments alone.",
    guideIds: ["bto-planning"],
    milestones: [
      "Learn current eligibility with HDB.",
      "Estimate upfront and monthly costs.",
      "Review the decision with eligible applicants and a trusted adult."
    ]
  },
  {
    id: "marriage",
    title: "Marriage",
    icon: "💍",
    description: "Learn about free choice, legal steps, costs, and support.",
    intro: "A future-learning and safety hub, not a suggestion to marry young. Both people must freely choose, and any legal steps should be checked with the official Singapore service.",
    guideIds: ["marriage-planning"],
    milestones: [
      "Check that every choice is freely made.",
      "Understand legal, practical, and financial responsibilities.",
      "Know who can support you if you feel pressured."
    ]
  },
  {
    id: "insurance",
    title: "Insurance",
    icon: "🛡️",
    description: "Understand cover, costs, exclusions, and how to verify advice.",
    intro: "A learning hub for comparing policy information, not personalised financial advice. Ask a trusted adult and use official MAS and MoneySense information before making a decision.",
    guideIds: ["insurance-basics"],
    milestones: [
      "Understand what a policy is meant to cover.",
      "Compare price, exclusions, and claim rules.",
      "Verify the provider and take time before signing."
    ]
  }
];

const journeyAttachments = {
  "first-job": {
    1: { scenarioId: "work-offer-check" }
  },
  "job-first-pay": {
    5: { scriptId: "payslip" }
  },
  "bto-planning": {
    0: { scriptId: "bto-questions" },
    4: { scenarioId: "bto-readiness" }
  },
  "marriage-planning": {
    0: { scriptId: "marriage-safety", scenarioId: "marriage-choice" }
  },
  "insurance-basics": {
    4: { scriptId: "insurance-questions", scenarioId: "insurance-offer" }
  }
};

const storageKey = "ready-set-life-checklist-progress";
const toolInputStorageKey = "ready-set-life-tool-inputs";
const scriptDraftStorageKey = "ready-set-life-script-drafts";
const journeyPositionStorageKey = "ready-set-life-journey-position";
const legacyJourneyChoiceStorageKey = "ready-set-life-journey-choices";
const root = document.querySelector("#feature-content");
const saveNote = document.querySelector("#save-note");
let activeView = "checklists";
let openModuleId = null;
let activeHubId = null;
let activeHubPane = "overview";
let activeScriptId = scriptTemplates[0].id;
let activeScenarioId = null;
let currentDecisionNode = null;
let decisionHistory = [];
let checklistProgress = {};
let toolInputs = {};
let scriptDrafts = {};
let journeyPositions = {};

try {
  const savedProgress = localStorage.getItem(storageKey);
  if (savedProgress) {
    const parsedProgress = JSON.parse(savedProgress);
    if (parsedProgress && typeof parsedProgress === "object" && !Array.isArray(parsedProgress)) {
      checklistProgress = parsedProgress;
    } else {
      throw new Error("Saved checklist data has an unexpected format.");
    }
  }
} catch (error) {
  saveNote.textContent = "We could not read saved progress on this device. Your new checkmarks may not be saved.";
  saveNote.classList.add("is-error");
  console.error("Could not load checklist progress:", error);
}

try {
  const savedToolInputs = localStorage.getItem(toolInputStorageKey);
  if (savedToolInputs) {
    const parsedInputs = JSON.parse(savedToolInputs);
    if (parsedInputs && typeof parsedInputs === "object" && !Array.isArray(parsedInputs)) {
      toolInputs = parsedInputs;
    } else {
      throw new Error("Saved checklist tool data has an unexpected format.");
    }
  }
} catch (error) {
  saveNote.textContent = "We could not read saved calculator values. You can still use the tools, but new values may not save.";
  saveNote.classList.add("is-error");
  console.error("Could not load checklist tool values:", error);
}

try {
  const savedScriptDrafts = localStorage.getItem(scriptDraftStorageKey);
  if (savedScriptDrafts) {
    const parsedDrafts = JSON.parse(savedScriptDrafts);
    if (parsedDrafts && typeof parsedDrafts === "object" && !Array.isArray(parsedDrafts)) {
      scriptDrafts = parsedDrafts;
    } else {
      throw new Error("Saved script drafts have an unexpected format.");
    }
  }
} catch (error) {
  setSaveMessage("We could not read saved message drafts. You can still edit and copy them.", true);
  console.error("Could not load saved script drafts:", error);
}

try {
  const savedJourneyPositions = localStorage.getItem(journeyPositionStorageKey);
  if (savedJourneyPositions) {
    const parsedPositions = JSON.parse(savedJourneyPositions);
    if (parsedPositions && typeof parsedPositions === "object" && !Array.isArray(parsedPositions)) {
      journeyPositions = parsedPositions;
    } else {
      throw new Error("Saved journey positions have an unexpected format.");
    }
  }
} catch (error) {
  setSaveMessage("We could not read your saved place in the guides. Your checkmarks and entries are still available.", true);
  console.error("Could not load saved journey positions:", error);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function setSaveMessage(message, isError = false) {
  saveNote.textContent = message;
  saveNote.classList.toggle("is-error", isError);
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(checklistProgress));
    setSaveMessage("Your checklist progress saves on this device.");
  } catch (error) {
    setSaveMessage("Your checkmark changed, but this device could not save it. Check your browser storage settings.", true);
    console.error("Could not save checklist progress:", error);
  }
}

function progressFor(module) {
  const items = checklistProgress[module.id];
  return Array.isArray(items) ? items : [];
}

function renderResourceLinks(resources) {
  if (!Array.isArray(resources) || resources.length === 0) return "";
  const links = resources.map((resource) => `
    <li><a href="${escapeHtml(resource.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(resource.label)}</a></li>
  `).join("");
  return `<aside class="resource-links"><p>Singapore resources</p><ul>${links}</ul></aside>`;
}

function toolFieldInput(module, fieldKey) {
  return root.querySelector(`[data-tool-field="${fieldKey}"][data-tool-module="${module.id}"]`);
}

function toolPanel(module) {
  return root.querySelector(`[data-tool-panel="${module.id}"]`);
}

function renderToolField(module, field) {
  const savedValue = toolInputs[module.id]?.[field.key];
  const value = typeof savedValue === "string" || typeof savedValue === "number"
    ? String(savedValue)
    : "";
  const id = `tool-${module.id}-${field.key}`;
  const selectedOption = selectedOptionForField(module, field, value);
  const isLegacyChoice = field.type === "select" && value !== "" && !selectedOption;
  const guidance = selectedOption?.guidance
    || field.help
    || (isLegacyChoice
      ? "This saved answer is from an earlier version. Choose a suggested option for tailored help."
      : field.type === "select"
        ? "Choose an option to see a suggested next step."
        : field.type === "text"
          ? "Use the example in the box if you are not sure what to write."
          : "Use a recent bill, receipt, payslip, or travel record when you can.");
  let control;
  if (field.type === "select") {
    const hasSavedOption = field.options.some((option) => option.value === value);
    const legacyChoice = value && !hasSavedOption
      ? `<option value="${escapeHtml(value)}" selected>Saved answer: ${escapeHtml(value)}</option>`
      : "";
    const options = field.options.map((option) => `
      <option value="${escapeHtml(option.value)}" ${value === option.value ? "selected" : ""}>${escapeHtml(option.label)}</option>
    `).join("");
    control = `<select id="${id}" data-tool-field="${field.key}" data-tool-module="${module.id}"><option value="">Choose one</option>${legacyChoice}${options}</select>`;
  } else if (field.type === "textarea") {
    control = `<textarea id="${id}" rows="2" placeholder="${escapeHtml(field.placeholder || "")}" data-tool-field="${field.key}" data-tool-module="${module.id}">${escapeHtml(value)}</textarea>`;
  } else {
    const type = field.type === "text" ? "text" : "number";
    const numericAttributes = type === "number"
      ? `min="0" max="${field.max || "1000000"}" step="${field.step || "0.01"}" inputmode="decimal"`
      : `maxlength="160"`;
    const listId = field.suggestions ? ` list="${id}-suggestions"` : "";
    control = `<input id="${id}" type="${type}" ${numericAttributes}${listId} placeholder="${escapeHtml(field.placeholder || "")}" value="${escapeHtml(value)}" data-tool-field="${field.key}" data-tool-module="${module.id}">`;
    if (field.suggestions) {
      control += `<datalist id="${id}-suggestions">${field.suggestions.map((suggestion) => `<option value="${escapeHtml(suggestion)}"></option>`).join("")}</datalist>`;
    }
  }
  return `
    <label class="tool-field" for="${id}">
      <span>${escapeHtml(field.label)}</span>
      ${control}
      <small class="field-guidance" data-field-guidance="${module.id}-${field.key}" aria-live="polite">${escapeHtml(guidance)}</small>
    </label>
  `;
}

function selectedOptionForField(module, field, value) {
  if (field.type !== "select" || !value) return null;
  return field.options.find((option) => option.value === value) || null;
}

function syncChecklistFromInputs(module, useStoredValues = false, changedFieldKey = "", recalculateEmpty = false) {
  if (!module.tool) return;
  const checked = progressFor(module).slice();
  while (checked.length < module.steps.length) checked.push(false);
  let changed = false;

  const changedStep = module.tool.fieldSteps?.[changedFieldKey];
  const mappedSteps = changedFieldKey
    ? new Set([changedStep])
    : new Set(Object.values(module.tool.fieldSteps || {}));
  for (const stepIndex of mappedSteps) {
    if (!Number.isInteger(stepIndex) || stepIndex < 0 || stepIndex >= module.steps.length) continue;
    const fields = module.tool.fields.filter((field) => module.tool.fieldSteps?.[field.key] === stepIndex);
    const hasSavedEntry = fields.some((field) => String(toolInputs[module.id]?.[field.key] ?? "").trim() !== "");
    if (useStoredValues && !hasSavedEntry) continue;
    if (!hasSavedEntry && !changedFieldKey && !recalculateEmpty) continue;
    const completesStep = journeyFieldsAreComplete(module, stepIndex);
    if (checked[stepIndex] !== completesStep) {
      checked[stepIndex] = completesStep;
      changed = true;
    }
  }

  if (changed) {
    checklistProgress[module.id] = checked;
    saveProgress();
  }
  if (!useStoredValues) {
    checked.forEach((isChecked, index) => {
      const checkbox = root.querySelector(`[data-check-step="${index}"]`);
      if (checkbox) checkbox.checked = isChecked;
    });
    updateChecklistProgress(module);
  }
}

function updateChoiceGuidance(module) {
  if (!module.tool) return;
  const guidanceItems = [];
  const selectedGuidance = [];
  const currentStepCard = root.querySelector(".journey-step-card");
  const currentStepIndex = currentStepCard?.dataset.currentModule === module.id
    ? Number(currentStepCard.dataset.currentStep)
    : -1;
  for (const field of module.tool.fields) {
    const input = toolFieldInput(module, field.key);
    const value = input?.value ?? toolInputs[module.id]?.[field.key];
    const option = selectedOptionForField(module, field, value);
    const isLegacyChoice = field.type === "select" && value && !option;
    const guidance = option?.guidance || field.help || (isLegacyChoice ? "This saved answer is from an earlier version. Choose a suggested option for tailored help." : "");
    const fieldGuidance = root.querySelector(`[data-field-guidance="${module.id}-${field.key}"]`);
    if (fieldGuidance) {
      fieldGuidance.textContent = guidance || (field.type === "select" ? "Choose an option to see a suggested next step." : "");
    }
    if (option?.guidance && module.tool.fieldSteps?.[field.key] !== currentStepIndex) {
      selectedGuidance.push(`${option.label}: ${option.guidance}`);
    }
  }

  const collected = collectToolValues(module);
  const panel = toolPanel(module);
  if (panel && !collected.error && collected.entered.size > 0) {
    guidanceItems.push(...selectedGuidance);
    const hasNumericEntry = module.tool.fields.some((field) =>
      field.type !== "text" && field.type !== "textarea" && field.type !== "select" && collected.entered.has(field.key)
    );
    if (hasNumericEntry || module.tool.type === "security") {
      guidanceItems.push(...(calculateTool(module, collected.values, collected.entered).nextSteps || []));
    } else if (
      module.tool.type === "transport" &&
      collected.entered.has("origin") &&
      collected.entered.has("destination")
    ) {
      guidanceItems.push("Use LTA's fare calculator for this exact route and card type, then enter its one-way fare to estimate weekly and monthly travel costs.");
    }
  }

  const section = panel?.querySelector("[data-next-steps]");
  const list = panel?.querySelector("[data-next-step-list]");
  const stepSection = root.querySelector(`[data-step-next-module="${module.id}"]`);
  const stepList = root.querySelector(`[data-step-next-list="${module.id}"]`);
  for (const [targetSection, targetList] of [[section, list], [stepSection, stepList]]) {
    if (!targetSection || !targetList) continue;
    targetSection.hidden = guidanceItems.length === 0;
    targetList.replaceChildren(...guidanceItems.map((guidance) => {
      const item = document.createElement("li");
      item.textContent = guidance;
      return item;
    }));
  }
}

function renderStepFields(module, stepIndex) {
  if (!module.tool) return "";
  const fields = module.tool.fields.filter((field) => module.tool.fieldSteps?.[field.key] === stepIndex);
  if (fields.length === 0) return "";
  return `
    <section class="journey-inputs">
      <h4>Your choices and details</h4>
      <p>Use the examples as a guide. Your answers update progress; any combined result appears near the end.</p>
      <div class="step-fields">${fields.map((field) => renderToolField(module, field)).join("")}</div>
    </section>
  `;
}

function journeyFieldsAreComplete(module, stepIndex) {
  const fields = module.tool?.fields.filter((field) => module.tool.fieldSteps?.[field.key] === stepIndex) || [];
  return fields.every((field) => {
    if (field.label.toLowerCase().includes("optional")) return true;
    const raw = String(toolFieldInput(module, field.key)?.value ?? toolInputs[module.id]?.[field.key] ?? "").trim();
    if (!raw) return false;
    if (field.type !== "select") return true;
    const option = selectedOptionForField(module, field, raw);
    return Boolean(option && option.completesStep !== false);
  });
}

function renderTool(module) {
  if (!module.tool) return "";
  const tool = module.tool;
  const hasGuidedChoices = tool.fields.some((field) => field.type === "select");
  const emptyMessage = tool.type === "notes"
    ? "Add a note or try a sample to build your summary."
    : tool.type === "security"
      ? "Choose a status or try a sample to see your account-safety check."
      : hasGuidedChoices
        ? "Choose an option or add an amount to get a tailored result."
        : "Enter numbers or try the sample to see an estimate.";

  return `
    <section class="support-tool" data-tool-panel="${module.id}" aria-labelledby="tool-heading-${module.id}">
      <p class="module-category">YOUR RESULT</p>
      <h3 id="tool-heading-${module.id}">${tool.title}</h3>
      <p class="tool-intro">${tool.intro}</p>
      <div class="tool-actions">
        <button class="secondary-button" type="button" data-tool-sample="${module.id}">Try sample entries</button>
        <button class="quiet-button" type="button" data-tool-clear="${module.id}">Clear my entries</button>
      </div>
      <p class="tool-sample">${tool.sampleText}</p>
      <div class="tool-result" aria-live="polite" aria-atomic="true">
        <p class="tool-result-title" data-tool-headline>${emptyMessage}</p>
        <section class="next-steps" data-next-steps hidden>
          <h4>What to do next</h4>
          <ul data-next-step-list></ul>
        </section>
        <details data-tool-details hidden>
          <summary>Show the amounts and entries</summary>
          <ul data-tool-breakdown></ul>
        </details>
        <p class="tool-result-note" data-tool-note></p>
      </div>
      <p class="tool-note">${tool.note}</p>
      <p class="tool-status" data-tool-status role="status">Your entries save on this device only.</p>
    </section>
  `;
}

function collectToolValues(module) {
  const values = {};
  const entered = new Set();
  for (const field of module.tool.fields) {
    const input = toolFieldInput(module, field.key);
    const raw = String(input?.value ?? toolInputs[module.id]?.[field.key] ?? "").trim();
    if (field.type === "text" || field.type === "textarea" || field.type === "select") {
      values[field.key] = raw;
      if (raw !== "") entered.add(field.key);
      continue;
    }
    if (raw === "") {
      values[field.key] = 0;
      continue;
    }

    const value = Number(raw);
    const maximum = Number(field.max || 1_000_000);
    if (!Number.isFinite(value) || value < 0 || value > maximum || (field.step === "1" && !Number.isInteger(value))) {
      const expected = field.step === "1" ? `a whole number from 0 to ${maximum}` : `between 0 and ${maximum}`;
      return { error: `${field.label} must be ${expected}.` };
    }
    values[field.key] = value;
    entered.add(field.key);
  }
  return { values, entered };
}

function roundSgd(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function formatSgd(value) {
  return `S$${new Intl.NumberFormat("en-SG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(roundSgd(value))}`;
}

function calculateTool(module, values, entered) {
  const monthlyFactor = 52 / 12;

  if (module.tool.type === "budget") {
    const allowance = roundSgd(values.weeklyAllowance * monthlyFactor);
    const income = roundSgd(values.salary + allowance);
    const costs = roundSgd(values.food + values.transport + values.phone + values.other);
    const flexibleSpending = values.wants;
    const buffer = values.buffer;
    const remaining = roundSgd(income - costs - flexibleSpending - values.savings - buffer);
    const details = [
      `Estimated monthly income: ${formatSgd(income)} (including ${formatSgd(allowance)} from weekly allowance)`,
      `Essential costs entered: ${formatSgd(costs)}`,
      `Fun and wants budget: ${formatSgd(flexibleSpending)}`,
      `Savings goal: ${formatSgd(values.savings)}`,
      `Unexpected-cost buffer: ${formatSgd(buffer)}`,
      `Money still unassigned: ${formatSgd(Math.max(0, remaining))}`
    ];
    if (entered.has("actualSpend")) {
      const plannedSpending = roundSgd(costs + flexibleSpending);
      const difference = roundSgd(values.actualSpend - plannedSpending);
      details.push(`Your actual spending was ${formatSgd(Math.abs(difference))} ${difference > 0 ? "above" : difference < 0 ? "below" : "the same as"} the essentials-and-fun amounts entered.`);
    }
    return {
      headline: remaining >= 0
        ? `After the amounts you entered, ${formatSgd(remaining)} is still unassigned this month.`
        : `This plan is ${formatSgd(Math.abs(remaining))} over the income entered.`,
      details,
      nextSteps: remaining >= 0
        ? [
            `Keep your savings goal and ${formatSgd(buffer)} unexpected-cost buffer aside first.`,
            `The unassigned amount is about ${formatSgd(roundSgd(remaining * 12 / 52))} per week; use it as a guide, not a spending target.`,
            "After a normal week, compare your plan with receipts and update the amounts that were different."
          ]
        : [
            "Check that you entered money you really receive and all costs only once.",
            "If the plan is still over, review wants, savings timing, or the buffer before changing essentials.",
            "Ask a trusted adult to help make a safer plan if necessary costs are more than the money coming in."
          ],
      note: remaining >= 0
        ? "Blank fields count as S$0, so enter costs you really have before relying on this plan."
        : "Do not remove essential costs or count money you are not sure you will receive."
    };
  }

  if (module.tool.type === "rent") {
    const monthly = roundSgd(values.rent + values.utilities + values.internet + values.other);
    const upfront = roundSgd(values.deposit + values.moving);
    const details = [
      `Estimated monthly housing costs: ${formatSgd(monthly)}`,
      `Deposit and other move-in costs entered: ${formatSgd(upfront)}`,
      `First month plus move-in costs: ${formatSgd(monthly + upfront)}`
    ];
    if (entered.has("income")) {
      details.push(`Monthly income minus listed housing costs: ${formatSgd(roundSgd(values.income - monthly))}`);
    }
    const nextSteps = [
      "Confirm rent, utilities, internet, and extra charges in writing before agreeing.",
      "Ask a trusted adult to check HDB or private-property rules and review the agreement before any payment.",
      "Compare the full monthly total with food, transport, and other bills; a positive balance alone does not prove it is affordable."
    ];
    if (entered.has("income") && monthly > values.income) {
      nextSteps.unshift("The housing costs entered are higher than the income entered. Pause and review the full budget with a trusted adult before making any commitment.");
    }
    return {
      headline: "Here is the total from the amounts you entered.",
      details,
      nextSteps,
      note: "A positive remainder does not prove a rental is affordable. Include all other bills and get a trusted adult to check the agreement and costs."
    };
  }

  if (module.tool.type === "paycheck") {
    const expected = roundSgd(values.rate * values.hours);
    const details = [`Estimated gross pay for those hours: ${formatSgd(expected)}`];
    let note = "Compare the same ordinary hours and pay period. Deductions and other pay items can make take-home pay different.";
    let headline = "This is a simple gross-pay estimate.";
    if (entered.has("gross")) {
      const difference = roundSgd(values.gross - expected);
      headline = difference === 0
        ? "The gross pay you entered matches this simple estimate."
        : `The gross pay is ${formatSgd(Math.abs(difference))} ${difference > 0 ? "above" : "below"} this estimate.`;
      details.push(`Gross pay shown on payslip: ${formatSgd(values.gross)}`);
      details.push(`Difference: ${formatSgd(Math.abs(difference))}`);
      note = "If the amounts differ, ask payroll how they were calculated. Overtime, allowances, unpaid breaks, CPF, and other deductions are not calculated here.";
    }
    const nextSteps = entered.has("gross") && values.gross !== expected
      ? ["Keep your shift record and payslip, then ask payroll to explain the difference for the same hours and pay period.", "Do not guess at CPF or other deductions; check official guidance or ask payroll."]
      : ["Compare the same ordinary hours and pay period on your shift record and payslip.", "Keep the itemised payslip and ask payroll if any line is unclear."];
    return { headline, details, nextSteps, note };
  }

  if (module.tool.type === "transport") {
    const weekly = roundSgd(values.days * values.trips * values.fare);
    const regularMonthly = roundSgd(weekly * monthlyFactor);
    const monthly = roundSgd(regularMonthly + values.extra);
    const details = [
      `Usual weekly rides: ${formatSgd(weekly)}`,
      `Monthly commute estimate before extra trips: ${formatSgd(regularMonthly)}`,
      `Extra travel amount included: ${formatSgd(values.extra)}`
    ];
    if (entered.has("actualMonthly")) {
      const difference = roundSgd(values.actualMonthly - monthly);
      details.push(`Your actual month was ${formatSgd(Math.abs(difference))} ${difference > 0 ? "above" : difference < 0 ? "below" : "the same as"} this estimate.`);
    }
    return {
      headline: `Estimated monthly commute spending: ${formatSgd(monthly)}.`,
      details,
      nextSteps: [
        "Check the fare using your exact route and card type in LTA's fare calculator; this app does not fetch station-to-station fares.",
        `Set aside about ${formatSgd(roundSgd(monthly * 12 / 52))} per week for this estimate, then compare it with your actual SimplyGo or travel-card history after a month.`
      ],
      note: "Actual fares can vary by route, card type, concessions, and journey. This estimate uses the one-way fare you entered."
    };
  }

  if (module.tool.type === "phone") {
    const planA = roundSgd((values.aMonthly + values.aExtras) * 12 + values.aSetup);
    const planB = roundSgd((values.bMonthly + values.bExtras) * 12 + values.bSetup);
    const headline = planA === planB
      ? "Both plans have the same first-year cost from the numbers entered."
      : `${planA < planB ? "Plan A" : "Plan B"} costs ${formatSgd(Math.abs(planA - planB))} less in the first year.`;
    return {
      headline,
      details: [
        `Plan A first-year cost: ${formatSgd(planA)}`,
        `Plan B first-year cost: ${formatSgd(planB)}`
      ],
      nextSteps: [
        `${planA === planB ? "The first-year totals are equal." : `${planA < planB ? "Plan A" : "Plan B"} is cheaper by ${formatSgd(Math.abs(planA - planB))} in the first year.`} Check data allowance and coverage where you travel before choosing.`,
        "Check the contract end date, cancellation fees, and price after any promotion with a trusted adult."
      ],
      note: "Check data, coverage, contract length, roaming, and price changes too; the cheapest estimate may not suit you best."
    };
  }

  if (module.tool.type === "meals") {
    const bought = roundSgd(values.boughtCount * values.boughtCost);
    const home = roundSgd(values.homeCount * values.homeCost);
    const weekly = roundSgd(bought + home + values.extras);
    const monthly = roundSgd(weekly * monthlyFactor);
    const details = [
      `Bought meals per week: ${formatSgd(bought)}`,
      `Home-meal ingredients per week: ${formatSgd(home)}`,
      `Snacks and drinks per week: ${formatSgd(values.extras)}`
    ];
    if (entered.has("actualWeekly")) {
      const difference = roundSgd(values.actualWeekly - weekly);
      details.push(`Your actual week was ${formatSgd(Math.abs(difference))} ${difference > 0 ? "above" : difference < 0 ? "below" : "the same as"} this estimate.`);
    }
    return {
      headline: `Estimated food spending: ${formatSgd(weekly)} per week, or ${formatSgd(monthly)} per month.`,
      details,
      nextSteps: [
        "Use receipts or a simple one-week record to check whether these prices match what you really spend.",
        ...(entered.has("actualWeekly") && values.actualWeekly > weekly
          ? ["Your actual week was higher than the estimate; check for extra meals, snacks, or changed prices and update the matching amount."]
          : entered.has("actualWeekly") && values.actualWeekly < weekly
            ? ["Your actual week was lower than the estimate; compare a normal week before lowering the plan."]
            : ["After a week, compare the estimate with your actual spending and change only the amounts that need updating."])
      ],
      note: "Use your actual prices and portion costs. A busy week or changing food needs can make the total different."
    };
  }

  if (module.tool.type === "btoPlan") {
    const required = ["targetCash", "currentSavings", "monthlySaving"];
    const missing = required.filter((key) => !entered.has(key));
    if (missing.length) {
      return {
        headline: "Add the target, current savings, and monthly saving amount to estimate a timeline.",
        details: [],
        nextSteps: [
          "Use a current HDB estimate for the target instead of guessing.",
          "Enter the amount already saved and a monthly amount that would still leave money for essentials.",
          "Add the household's loan instalment and other bills before reviewing affordability."
        ],
        note: "The estimate stays incomplete until the three savings figures are entered."
      };
    }
    const gap = roundSgd(Math.max(0, values.targetCash - values.currentSavings));
    const months = gap === 0 ? 0 : values.monthlySaving > 0 ? Math.ceil(gap / values.monthlySaving) : null;
    const monthlyHousing = roundSgd(values.installment + values.otherBills);
    const hasHousingCosts = entered.has("installment") || entered.has("otherBills");
    const hasFullBudget = entered.has("takeHome") && entered.has("installment") && entered.has("otherBills");
    const remaining = hasFullBudget ? roundSgd(values.takeHome - monthlyHousing) : null;
    const details = [
      `Estimated upfront savings gap: ${formatSgd(gap)}`,
      months === null
        ? "Time to reach the savings target: enter a possible monthly saving to estimate this."
        : `At the monthly amount entered, reaching the target would take about ${months} months.`
    ];
    if (hasHousingCosts) {
      details.push(`Housing costs entered: ${formatSgd(monthlyHousing)} per month${hasFullBudget ? "" : " (only the fields entered are included)"}`);
    }
    if (remaining !== null) details.push(`Take-home income minus those housing costs: ${formatSgd(remaining)} before other expenses`);
    const nextSteps = [
      "Check the target amount, grants, CPF use, and loan estimate against current HDB information with the eligible applicants.",
      "Add food, transport, healthcare, family needs, and emergency savings before judging whether the monthly plan works.",
      "Review the figures again when prices, income, or HDB rules change; this tool does not check eligibility or approve a loan."
    ];
    if (remaining !== null && remaining < 0) {
      nextSteps.unshift("The housing amount entered is higher than the take-home income entered. Pause and review the plan with a trusted adult before any commitment.");
    } else if (months === null && gap > 0) {
      nextSteps.unshift("Enter a realistic monthly saving amount to estimate a timeline; do not rely on uncertain income.");
    }
    return {
      headline: months === null
        ? `You entered an estimated savings gap of ${formatSgd(gap)}.`
        : `Estimated savings gap: ${formatSgd(gap)} · about ${months} months at the amount entered.`,
      details,
      nextSteps,
      note: "Use official HDB estimates and the household's real figures. This is a planning worksheet, not financial or eligibility advice."
    };
  }

  if (module.tool.type === "savingsGoal") {
    const required = ["goalTotal", "savedAmount", "monthlySave"];
    const missing = required.filter((key) => !entered.has(key));
    if (missing.length) {
      return {
        headline: "Enter the goal amount, current savings, and monthly saving amount.",
        details: [],
        nextSteps: [
          "Use a realistic estimate for the event, not a number someone is pressuring you to spend.",
          "Enter what is already set aside and a monthly amount that leaves essentials covered.",
          "You can choose a smaller goal or save more slowly; there is no need to borrow for a celebration."
        ],
        note: "The estimate stays incomplete until all three savings figures are entered."
      };
    }
    const gap = roundSgd(Math.max(0, values.goalTotal - values.savedAmount));
    const months = gap === 0 ? 0 : values.monthlySave > 0 ? Math.ceil(gap / values.monthlySave) : null;
    return {
      headline: months === null
        ? `You entered an estimated savings gap of ${formatSgd(gap)}.`
        : `Estimated savings gap: ${formatSgd(gap)} · about ${months} months at the amount entered.`,
      details: [
        `Goal amount: ${formatSgd(values.goalTotal)}`,
        `Already set aside: ${formatSgd(values.savedAmount)}`,
        `Amount left to save: ${formatSgd(gap)}`,
        months === null
          ? "Timeline: enter a possible monthly saving amount to estimate it."
          : `Estimated timeline at the monthly amount entered: ${months} months`
      ],
      nextSteps: [
        "Check whether the goal amount is realistic and includes the costs you would actually need to pay.",
        ...(gap > 0 && months === null
          ? ["Enter a monthly amount that would still leave money for essentials and unexpected costs."]
          : ["Review your progress every few months and adjust the target if prices or circumstances change."]),
        "Do not borrow or use money needed for essentials just to meet a celebration target."
      ],
      note: "This calculator shows a savings timeline only. It does not recommend a life decision or a particular celebration budget."
    };
  }

  if (module.tool.type === "insuranceCompare") {
    const required = ["aPremium", "aCover", "bPremium", "bCover"];
    const missing = required.filter((key) => !entered.has(key));
    if (missing.length) {
      return {
        headline: "Enter the monthly premium and stated cover amount for both options before comparing.",
        details: [],
        nextSteps: [
          "Use figures from each policy quote; do not treat an unfilled amount as S$0.",
          "Then compare exclusions, waiting periods, deductibles, claim limits, and possible premium changes.",
          "Ask a trusted adult or qualified adviser to review the full wording before deciding."
        ],
        note: "The comparison stays incomplete until both options have a premium and cover amount."
      };
    }
    const annualA = roundSgd(values.aPremium * 12);
    const annualB = roundSgd(values.bPremium * 12);
    const details = [
      `Option A premium per year: ${formatSgd(annualA)} for ${formatSgd(values.aCover)} stated cover`,
      `Option B premium per year: ${formatSgd(annualB)} for ${formatSgd(values.bCover)} stated cover`
    ];
    if (entered.has("monthlyIncome") && values.monthlyIncome > 0) {
      details.push(`Option A premium is about ${roundSgd(values.aPremium / values.monthlyIncome * 100)}% of the income entered per month.`);
      details.push(`Option B premium is about ${roundSgd(values.bPremium / values.monthlyIncome * 100)}% of the income entered per month.`);
    }
    const lowerPremium = annualA === annualB
      ? "The yearly premiums entered are equal."
      : `${annualA < annualB ? "Option A" : "Option B"} has the lower yearly premium by ${formatSgd(Math.abs(annualA - annualB))}.`;
    return {
      headline: `${lowerPremium} This does not show which policy is more suitable.`,
      details,
      nextSteps: [
        "Compare exclusions, waiting periods, deductibles, claim limits, and how premiums may change; a higher cover figure alone is not enough.",
        "Ask a trusted adult or qualified adviser to explain the full policy wording before deciding.",
        "Verify the provider or representative through MAS's official directory, and never share an OTP or password."
      ],
      note: "This is a price-and-cover comparison only. It cannot assess policy wording, suitability, or whether you already have cover."
    };
  }

  if (module.tool.type === "notes") {
    return {
      headline: "Your checklist notes are gathered below.",
      details: [],
      note: "Edit any field above to update this summary."
    };
  }

  if (module.tool.type === "security") {
    const completed = module.tool.fields.filter((field) => values[field.key] === "Done").length;
    const needsHelp = module.tool.fields.filter((field) => values[field.key] === "Need help").length;
    return {
      headline: `${completed} of ${module.tool.fields.length} protections marked done${needsHelp ? ` · ${needsHelp} need help` : ""}.`,
      details: [],
      nextSteps: [
        ...(needsHelp ? ["For each item marked “Need help”, ask a trusted adult to help you use the service's official settings."] : []),
        ...(completed < module.tool.fields.length ? ["Work through the remaining “Not checked” items one at a time; never enter a password or OTP here."] : ["Keep passwords and recovery codes private, and review these settings after changing devices."])
      ],
      note: "This is a reminder, not a security scan. Check settings only through each service's official app or website."
    };
  }

  return { headline: "This calculator is not available.", details: [], note: "Please choose another checklist." };
}

function updateToolResult(module) {
  if (!module.tool) return;
  const panel = toolPanel(module);
  const headline = panel?.querySelector("[data-tool-headline]");
  const breakdown = panel?.querySelector("[data-tool-breakdown]");
  const breakdownDetails = panel?.querySelector("[data-tool-details]");
  const note = panel?.querySelector("[data-tool-note]");
  if (!headline || !breakdown || !note) return;

  const result = collectToolValues(module);
  if (result.error) {
    headline.textContent = "Check one of the numbers you entered.";
    breakdown.replaceChildren();
    breakdownDetails.hidden = true;
    note.textContent = result.error;
    return;
  }

  if (result.entered.size === 0) {
    headline.textContent = module.tool.type === "notes"
      ? "Add a note or try a sample to build your summary."
      : module.tool.type === "security"
        ? "Choose a status or try a sample to see your account-safety check."
        : module.tool.fields.some((field) => field.type === "select")
          ? "Choose an option or add an amount to get a tailored result."
          : "Enter numbers or try the sample to see an estimate.";
    breakdown.replaceChildren();
    breakdownDetails.hidden = true;
    note.textContent = "";
    return;
  }

  const enteredDetails = module.tool.fields
    .filter((field) => result.entered.has(field.key))
    .map((field) => {
      const option = selectedOptionForField(module, field, result.values[field.key]);
      return `${field.label}: ${option?.label || result.values[field.key]}`;
    });
  const isSummaryOnly = module.tool.type === "notes" || module.tool.type === "security";
  const hasNumericEntries = module.tool.fields.some((field) =>
    !["text", "textarea", "select"].includes(field.type) && result.entered.has(field.key)
  );
  if (!isSummaryOnly && !hasNumericEntries) {
    headline.textContent = "Your answers are saved. Add the requested amounts to see a calculation.";
    breakdown.replaceChildren(...enteredDetails.map((detail) => {
      const item = document.createElement("li");
      item.textContent = `Entered · ${detail}`;
      return item;
    }));
    breakdownDetails.hidden = false;
    note.textContent = "Use the official sources or household records in this guide for figures; leave an amount blank if you do not know it yet.";
    return;
  }

  const calculation = calculateTool(module, result.values, result.entered);
  headline.textContent = calculation.headline;
  breakdown.replaceChildren(...calculation.details.map((detail) => {
    const item = document.createElement("li");
    item.textContent = detail;
    return item;
  }));
  breakdownDetails.hidden = calculation.details.length === 0;
  note.textContent = calculation.note;
}

function saveToolInputs(module) {
  const values = { ...(toolInputs[module.id] || {}) };
  for (const field of module.tool.fields) {
    const input = toolFieldInput(module, field.key);
    if (input) values[field.key] = input.value;
  }
  toolInputs[module.id] = values;
  const status = toolPanel(module)?.querySelector("[data-tool-status]");
  try {
    localStorage.setItem(toolInputStorageKey, JSON.stringify(toolInputs));
    if (status) {
      status.textContent = "Saved on this device. You can edit or clear these entries anytime.";
      status.classList.remove("is-error");
    }
  } catch (error) {
    if (status) {
      status.textContent = "Could not save these entries. Check your browser storage settings.";
      status.classList.add("is-error");
    }
    console.error("Could not save checklist tool values:", error);
  }
}

function hubFor(id) {
  return milestoneHubs.find((hub) => hub.id === id);
}

function hubProgress(hub) {
  const modules = hub.guideIds
    .map((id) => checklistModules.find((module) => module.id === id))
    .filter(Boolean);
  const total = modules.reduce((sum, module) => sum + module.steps.length, 0);
  const done = modules.reduce((sum, module) => sum + progressFor(module).filter(Boolean).length, 0);
  return { modules, total, done, percent: total ? Math.round(done / total * 100) : 0 };
}

function journeyStepsFor(hub) {
  return hub.guideIds.flatMap((id, guideIndex) => {
    const module = checklistModules.find((item) => item.id === id);
    if (!module) return [];
    return module.steps.map(([title, explanation], stepIndex) => ({
      module,
      guideIndex,
      stepIndex,
      title,
      explanation,
      guideTitle: module.title,
      journeyIndex: 0
    }));
  }).map((step, index, steps) => {
    step.journeyIndex = index;
    step.total = steps.length;
    return step;
  });
}

function currentJourneyStep(hub) {
  const steps = journeyStepsFor(hub);
  const saved = journeyPositions[hub.id] || { index: 0 };
  const index = Math.max(0, Math.min(Number(saved.index) || 0, steps.length - 1));
  return { steps, index, step: steps[index] };
}

const journeyHowTo = {
  "first-job": [
    "Write the job title, main tasks, exact work location, and who will supervise you. Ask the employer to explain anything that sounds vague.",
    "Find the employer's website or contact details yourself. Compare them with the offer, and ask an adult to help if the business or contact cannot be verified.",
    "Open MOM's current young-worker guidance from the Singapore resources below. Check your age, work type, hours, and any safety limits with a trusted adult.",
    "Ask for the hourly rate, shift dates, breaks, payday, and payslip arrangements in writing. Keep the reply so you can compare it later.",
    "Ask whether uniforms, training, transport, or equipment cost money. Do not pay a fee to get a job without a trusted adult checking it first.",
    "Show the written offer to a parent, guardian, or trusted adult. If asked for an OTP, password, Singpass login, or upfront transfer, pause and use the decision guide."
  ],
  "job-first-pay": [
    "After each shift, note its date, start and end times, and breaks in your own record. Keep it private and do not write passwords or account details.",
    "On the itemised payslip, match its pay-period dates to your shift notes. Compare ordinary hours and agreed rate before looking at deductions.",
    "Check CPF's official eligibility information using your age, citizenship or residency, and work type. Ask payroll or an adult if any part is unclear; do not copy someone else's rate.",
    "Compare the take-home amount on the payslip with the payment received for the same pay period. Check the expected pay date in your written terms.",
    "Open MOM's current young-worker page and confirm the rules match your age and actual duties before taking more shifts.",
    "Keep the payslip and shift notes, then use the message below to ask payroll about one specific line. MOM/TADM links are included with this guide."
  ],
  "first-budget": [
    "Check the amount and timing on a recent payslip or allowance record. Count only money you actually receive or are certain to receive.",
    "Use your SimplyGo or travel-card history, meal receipts, and recent bills to estimate normal monthly costs instead of guessing.",
    "Separate regular needs such as travel, meals, and phone costs from optional spending. If a cost changes month to month, use a recent average.",
    "Choose one savings goal and a monthly amount you can realistically set aside after essentials.",
    "Set aside a small buffer only if your essentials are covered. Do not count the same dollars as both savings and spending money.",
    "Compare this plan with one real week of spending, then adjust the amounts. The calculator summary explains the monthly and weekly totals."
  ],
  "bto-planning": [
    "Open HDB's flat-eligibility and buying pages below. Read the current application route with the people who may be applying; do not assume eligibility.",
    "Write down the household's preferred locations, size, commute, accessibility needs, and important trade-offs before choosing a project.",
    "Use current HDB information for price and financing estimates. Record the date and source because prices, grants, and rules can change.",
    "List each expected upfront payment and when it is due. Use official estimates and the eligible applicants' real savings, not a guessed deposit.",
    "Enter the household's actual income, proposed instalment, and other housing bills in the calculator. Add food, transport, healthcare, and emergency savings before judging the result.",
    "Review eligibility, CPF use, loan terms, and documents with the eligible applicants and a trusted adult before using HDB's official application process."
  ],
  "marriage-planning": [
    "First check in privately with yourself: do you feel free to wait or say no without punishment? If not, use the decision guide and contact a safe adult.",
    "Talk through everyday matters such as where to live, education or work, money, family expectations, and how each person handles disagreements.",
    "Use the official ROM or ROMM links below to see which process applies and what the current legal requirements say. Ask a trusted adult to explain anything confusing.",
    "List likely costs and choose a limit that does not use money needed for essentials. The savings calculator estimates time only; it does not tell you what to spend.",
    "Follow the official service's current instructions for notices, appointments, documents, and any required sessions. Do not upload identity documents through an unexpected link.",
    "Keep a trusted support person in the plan. If someone is rushing or threatening you, pause and use the safety decision guide before taking any step."
  ],
  "insurance-basics": [
    "Write down the specific risk or bill you are trying to understand. Do not start with a salesperson's product name; use MoneySense's insurance guide below to learn the basics.",
    "Find the policy type and its full product summary. Check whether it is health, life, accident, travel, or another type before comparing it.",
    "Read the actual policy wording for exclusions, waiting periods, deductibles, co-payments, claim limits, and claim steps. Ask for unclear terms in writing.",
    "Use the comparison tool with the quoted premium and cover figures. Check whether a premium can rise and what it would cost across a year.",
    "Verify the financial institution or representative in MAS's directory. Use the message template to ask for explanations, and never share an OTP or password.",
    "Take time to review the full documents with a trusted adult or qualified adviser. Do not sign under pressure or cancel existing cover before you understand the consequences."
  ]
};

function saveJourneyPosition(hub, index) {
  journeyPositions[hub.id] = { index };
  try {
    localStorage.setItem(journeyPositionStorageKey, JSON.stringify(journeyPositions));
  } catch (error) {
    setSaveMessage("Your current place could not be saved on this device.", true);
    console.error("Could not save journey position:", error);
  }
}

function findStepInstructions(step, hub) {
  const specific = journeyHowTo[step.module.id]?.[step.stepIndex];
  if (specific) return specific;
  const module = step.module;
  const fields = module.tool.fields.filter((field) => module.tool.fieldSteps?.[field.key] === step.stepIndex);
  const hasText = fields.some((field) => ["text", "textarea"].includes(field.type));
  const hasChoice = fields.some((field) => field.type === "select");
  if (hasText) {
    return "Check the written offer, payslip, bill, or official account screen that relates to this step. Use a recent record rather than guessing, and leave private identifiers out of this guide.";
  }
  if (hasChoice) {
    return "If you are unsure, choose the option that says you need help or have not checked yet. Use the official links below or ask a trusted adult before marking this finished.";
  }
  if (fields.length) {
    return "Use current figures from the relevant official estimate, bill, payslip, or your household's own records. Leave a field blank if you do not know it yet.";
  }
  return `Start with the example for this step, then use an official Singapore source below. If a detail is missing, search for the specific question rather than relying on an old post.`;
}

function renderStepSearch(module, hub, step) {
  const domains = new Set();
  for (const resource of module.resources || []) {
    const url = new URL(resource.url);
    if (url.hostname.endsWith("google.com")) {
      for (const match of url.searchParams.get("q")?.matchAll(/site:([a-z0-9.-]+)/gi) || []) {
        domains.add(match[1]);
      }
    } else {
      domains.add(url.hostname.replace(/^www\./, ""));
    }
  }
  const siteFilter = domains.size
    ? `(${[...domains].map((domain) => `site:${domain}`).join(" OR ")})`
    : "site:gov.sg";
  const query = `${siteFilter} "${hub.title}" "${module.title}" "${step.title}" Singapore`;
  const url = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
  return `<a class="step-search-link" href="${url}" target="_blank" rel="noopener noreferrer">Search official Singapore sources for this step ↗</a>`;
}

function renderJourneyScript(template) {
  const savedDraft = scriptDrafts[template.id] || {};
  const fields = template.fields.map((field) => `
    <label class="tool-field" for="journey-script-${template.id}-${field.key}">
      <span>${escapeHtml(field.label)}</span>
      <input id="journey-script-${template.id}-${field.key}" type="text" maxlength="160" placeholder="${escapeHtml(field.placeholder)}" value="${escapeHtml(savedDraft.fields?.[field.key] || "")}" data-script-field="${field.key}" data-script-id="${template.id}">
    </label>
  `).join("");
  const message = savedDraft.text || makeScriptMessage(template, savedDraft.fields || {});
  return `
    <section class="journey-support-card journey-script" data-journey-script="${template.id}">
      <p class="module-category">WHAT TO SAY</p>
      <h4>${escapeHtml(template.title)}</h4>
      <p>${escapeHtml(template.description)}</p>
      <div class="step-fields">${fields}</div>
      <label class="tool-field" for="journey-script-text-${template.id}">
        <span>Edit your message</span>
        <textarea id="journey-script-text-${template.id}" rows="6" data-script-text="${template.id}" data-script-id="${template.id}">${escapeHtml(message)}</textarea>
      </label>
      <p class="script-tip">${escapeHtml(template.tip || "Do not include passwords, PINs, OTPs, or full card details.")}</p>
      <button class="secondary-button" type="button" data-copy-script="${template.id}">Copy message</button>
      <span class="copy-status" data-copy-status="${template.id}" role="status" aria-live="polite"></span>
    </section>
  `;
}

function makeScriptMessage(template, values) {
  let message = template.body;
  template.fields.forEach((field) => {
    message = message.replaceAll(`{{${field.key}}}`, String(values[field.key] || "").trim() || `[${field.label}]`);
  });
  return message.replaceAll("{{your name}}", "[your name]");
}

function renderJourneyDecision(scenario) {
  const node = currentDecisionNode;
  if (!node) return "";
  if (node.title && Array.isArray(node.steps)) {
    return `
      <div class="journey-decision-result">
        <p class="module-category">YOUR NEXT STEP</p>
        <h4>${escapeHtml(node.title)}</h4>
        <p>${escapeHtml(node.summary)}</p>
        <ol>${node.steps.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>
        <p class="action-caution">${escapeHtml(node.caution)}</p>
        ${renderResourceLinks(node.resources)}
        <button class="quiet-button" type="button" data-journey-decision-back>${decisionHistory.length ? "← Previous question" : "Restart this decision guide"}</button>
        <button class="quiet-button" type="button" data-close-journey-decision>Close this guide</button>
      </div>
    `;
  }
  const stepCount = decisionHistory.length + 1;
  return `
    <section class="journey-support-card journey-decision" data-journey-scenario="${scenario.id}">
      <p class="module-category">DECISION GUIDE · QUESTION ${stepCount}</p>
      <h4>${escapeHtml(node.question)}</h4>
      <div class="choice-row">
        <button class="choice-button" type="button" data-journey-answer="yes">Yes</button>
        <button class="choice-button" type="button" data-journey-answer="no">No</button>
      </div>
      <button class="quiet-button" type="button" data-close-journey-decision>Close this guide</button>
    </section>
  `;
}

function renderJourneyStep(hub) {
  const { steps, index, step } = currentJourneyStep(hub);
  if (!step) return "";
  syncChecklistFromInputs(step.module, true);
  const checked = Boolean(progressFor(step.module)[step.stepIndex]);
  const canMarkDone = journeyFieldsAreComplete(step.module, step.stepIndex);
  const attachment = journeyAttachments[step.module.id]?.[step.stepIndex] || {};
  const template = attachment.scriptId && scriptTemplates.find((item) => item.id === attachment.scriptId);
  const scenario = attachment.scenarioId && decisionScenarios.find((item) => item.id === attachment.scenarioId);
  const isLastGuideStep = step.stepIndex === step.module.steps.length - 1;
  const links = step.module.resources?.length ? renderResourceLinks(step.module.resources) : "";
  const percent = Math.round(((index + 1) / steps.length) * 100);
  const completionNote = `<p class="journey-hold-note" data-journey-hold-note ${canMarkDone ? "hidden" : ""}>This step will stay unchecked until you finish its required entries. You can continue now and come back later.</p>`;
  const scriptMarkup = template ? renderJourneyScript(template) : "";
  const decisionMarkup = scenario
    ? activeScenarioId === scenario.id
      ? renderJourneyDecision(scenario)
      : `<section class="journey-support-card"><p class="module-category">IF SOMETHING FEELS UNCLEAR</p><p>${escapeHtml(scenario.description)}</p><button class="secondary-button" type="button" data-open-journey-decision="${scenario.id}">Open this decision guide</button></section>`
    : "";
  const showSummary = isLastGuideStep && step.module.tool;
  return `
    <section class="journey-progress-card" aria-label="Journey progress">
      <div class="journey-progress-copy"><span>STEP ${index + 1} OF ${steps.length}</span><strong>${percent}% through this guide</strong></div>
      <div class="progress-track" role="progressbar" aria-label="Journey progress" aria-valuemin="0" aria-valuemax="${steps.length}" aria-valuenow="${index + 1}">
        <div class="progress-fill" style="width: ${percent}%"></div>
      </div>
      <p data-journey-checklist-count>${journeyChecklistSummary(hub)}</p>
    </section>
    <article class="content-card journey-step-card" data-current-module="${step.module.id}" data-current-step="${step.stepIndex}">
      <div class="journey-step-meta"><span>${escapeHtml(step.guideTitle)}</span></div>
      <p class="journey-instruction-label">DO THIS NOW</p>
      <h3>${escapeHtml(step.title)}</h3>
      <p class="journey-instruction">${escapeHtml(step.explanation)}</p>
      <div class="journey-example"><strong>Example</strong><p>${escapeHtml(step.module.examples[step.stepIndex])}</p></div>
      <section class="journey-find-box">
        <h4>Where to check</h4>
        <p>${escapeHtml(findStepInstructions(step, hub))}</p>
      </section>
      ${renderStepFields(step.module, step.stepIndex)}
      <section class="next-steps journey-next-steps" data-step-next-module="${step.module.id}" hidden>
        <h4>Based on your answers</h4>
        <ul data-step-next-list="${step.module.id}"></ul>
      </section>
      <details class="journey-resource-details">
        <summary>Official links and focused search</summary>
        ${links}
        ${renderStepSearch(step.module, hub, step)}
      </details>
      ${scriptMarkup}
      ${decisionMarkup}
      ${showSummary ? renderTool(step.module) : ""}
      ${completionNote}
      <div class="journey-step-actions">
        <button class="secondary-button" type="button" data-journey-previous ${index === 0 ? "disabled" : ""}>← Previous</button>
        <span class="journey-done-state" data-journey-done>${checked ? "Done" : canMarkDone ? "Ready to mark done" : "Not done yet"}</span>
        <button class="primary-button" type="button" data-journey-next>${canMarkDone ? index === steps.length - 1 ? "Mark done & finish" : "Mark done & continue" : index === steps.length - 1 ? "Finish this guide" : "Continue to next step"}</button>
      </div>
    </article>
  `;
}

function journeyStepHasUnresolvedFields(step) {
  return !journeyFieldsAreComplete(step.module, step.stepIndex);
}

function journeyChecklistSummary(hub) {
  const { modules, done, total } = hubProgress(hub);
  if (done === total) return "All checklist actions are complete. You can review any step.";
  for (const module of modules) {
    const nextIndex = module.steps.findIndex((_, index) => !progressFor(module)[index]);
    if (nextIndex >= 0) {
      return `Next checklist action: ${module.steps[nextIndex][0]}${modules.length > 1 ? ` · ${module.title}` : ""}`;
    }
  }
  return "Your checklist progress is saved on this device.";
}

function renderJourney(hub) {
  const body = `
    <div class="journey-heading">
      <div><p class="module-category">YOUR STEP-BY-STEP GUIDE</p><h3>Follow the process</h3></div>
      <p>Use the examples, choices, and tools shown for each step. You can move on and return later.</p>
    </div>
    ${renderJourneyStep(hub)}
  `;
  root.innerHTML = renderHubChrome(hub, body);
  const { step } = currentJourneyStep(hub);
  if (step) {
    updateToolResult(step.module);
    updateChoiceGuidance(step.module);
  }
}

function advanceJourney(hub, markDone) {
  const { steps, index, step } = currentJourneyStep(hub);
  if (markDone && step && journeyFieldsAreComplete(step.module, step.stepIndex)) {
    const checked = progressFor(step.module).slice();
    while (checked.length < step.module.steps.length) checked.push(false);
    checked[step.stepIndex] = true;
    checklistProgress[step.module.id] = checked;
    saveProgress();
  }
  const nextIndex = Math.min(index + 1, steps.length - 1);
  saveJourneyPosition(hub, nextIndex);
  activeScenarioId = null;
  currentDecisionNode = null;
  decisionHistory = [];
  if (index === steps.length - 1) {
    activeHubPane = "overview";
    renderHub();
  } else {
    renderJourney(hub);
  }
}

function renderHubChrome(hub, body) {
  return `
    <section class="feature-panel hub-feature" aria-labelledby="hub-title">
      <button class="back-link" type="button" data-hub-home>← All milestones</button>
      <header class="hub-header">
        <p class="module-category">LIFE MILESTONE · ${hub.icon}</p>
        <h2 class="detail-title" id="hub-title">${escapeHtml(hub.title)}</h2>
        <p>${escapeHtml(hub.description)}</p>
      </header>
      <div class="hub-pane">${body}</div>
    </section>
  `;
}

function renderHubOverview(hub) {
  const { modules, total, done, percent } = hubProgress(hub);
  const { steps, index } = currentJourneyStep(hub);
  const savedProgress = journeyPositions[hub.id];
  const isComplete = done === total && total > 0;
  const startLabel = isComplete
    ? "Review the guided process"
    : savedProgress
      ? `Continue at step ${index + 1} of ${steps.length}`
      : "Start the guided process";
  const milestones = hub.milestones.map((item, index) => `
    <li><span>${index + 1}</span><div><strong>${escapeHtml(item)}</strong></div></li>
  `).join("");
  const guideNames = modules.map((module) => {
    const progress = progressFor(module);
    const completed = progress.filter(Boolean).length;
    const nextIndex = module.steps.findIndex((_, index) => !progress[index]);
    const nextStep = nextIndex >= 0 ? module.steps[nextIndex][0] : "All steps complete — ready to review.";
    const attached = Object.values(journeyAttachments[module.id] || {});
    const available = [
      module.tool?.title ? `Tool: ${module.tool.title}` : "",
      ...attached.map((item) => {
        const script = item.scriptId && scriptTemplates.find((entry) => entry.id === item.scriptId);
        const scenario = item.scenarioId && decisionScenarios.find((entry) => entry.id === item.scenarioId);
        return [script && `Message: ${script.title}`, scenario && `Decision guide: ${scenario.title}`].filter(Boolean).join(" · ");
      })
    ].filter(Boolean);
    const status = nextIndex < 0 ? "Complete" : completed ? `${completed} done` : "Not started";
    return `<li><strong>${escapeHtml(module.title)}</strong><span>${escapeHtml(status)}</span><small>${nextIndex < 0 ? escapeHtml(nextStep) : `Up next: ${escapeHtml(nextStep)}`}</small><small class="hub-guide-tools">${escapeHtml(available.join(" · "))}</small></li>`;
  }).join("");
  const resources = modules.flatMap((module) => module.resources || []);
  const uniqueResources = [...new Map(resources.map((resource) => [resource.url, resource])).values()];
  return `
    <article class="hub-overview-card">
      <p class="module-category">YOUR PROGRESS</p>
      <div class="hub-progress-heading"><strong>${done === total ? "All checklist actions are complete" : "Your next steps are ready"}</strong><span>${percent}% complete</span></div>
      <div class="progress-track" role="progressbar" aria-label="${escapeHtml(hub.title)} overall progress" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}">
        <div class="progress-fill" style="width: ${percent}%"></div>
      </div>
      <p>${escapeHtml(hub.intro)}</p>
    </article>
    <article class="hub-start-card">
      <div><p class="module-category">ONE STEP AT A TIME</p><h3>We'll guide you through it</h3><p>Each step tells you what to do, where to find the details, and gives you any matching calculator, message, or decision guide right there.</p></div>
      <button class="primary-button" type="button" data-journey-start>${startLabel}</button>
    </article>
    <section class="hub-overview-section hub-two-column">
      <div>
        <h3>Milestones in this journey</h3>
        <ol class="hub-milestone-list">${milestones}</ol>
      </div>
      <div>
        <h3>What you can do in this hub</h3>
        <ul class="hub-guide-list">${guideNames}</ul>
      </div>
    </section>
    <details class="journey-resource-details hub-resource-details">
      <summary>Official Singapore resources</summary>
      ${renderResourceLinks(uniqueResources)}
    </details>
  `;
}

function renderHub() {
  const hub = hubFor(activeHubId);
  if (!hub) {
    activeHubId = null;
    openModuleId = null;
    renderChecklistCards();
    return;
  }
  if (activeHubPane === "journey") {
    renderJourney(hub);
    return;
  }
  root.innerHTML = renderHubChrome(hub, renderHubOverview(hub));
}

function renderChecklistCards() {
  const groupedModules = new Map();
  const modulesInHubs = new Set(milestoneHubs.flatMap((hub) => hub.guideIds));
  for (const module of checklistModules) {
    if (modulesInHubs.has(module.id)) continue;
    if (!groupedModules.has(module.category)) groupedModules.set(module.category, []);
    groupedModules.get(module.category).push(module);
  }
  const groups = [...groupedModules.entries()]
    .sort(([categoryA], [categoryB]) => categoryA.localeCompare(categoryB, "en", { sensitivity: "base" }))
    .map(([category, modules]) => {
      const categoryId = `checklist-category-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
      const cards = modules
        .sort((moduleA, moduleB) => moduleA.title.localeCompare(moduleB.title, "en", { sensitivity: "base" }))
        .map((module) => {
          const done = progressFor(module).filter(Boolean).length;
          const percent = Math.round((done / module.steps.length) * 100);
          return `
            <article class="module-card">
              <div class="module-card-top">
                <h4>${module.title}</h4>
                <span class="category-icon" aria-hidden="true">${module.icon}</span>
              </div>
              <p>${module.description}</p>
              <div class="progress-label"><span>YOUR PROGRESS</span><span>${done} of ${module.steps.length} steps</span></div>
              <div class="progress-track" role="progressbar" aria-label="${module.title} progress" aria-valuemin="0" aria-valuemax="${module.steps.length}" aria-valuenow="${done}">
                <div class="progress-fill" style="width: ${percent}%"></div>
              </div>
              <button class="primary-button" type="button" data-open-module="${module.id}">${done === module.steps.length ? "Review checklist" : "Explore steps"}</button>
            </article>
          `;
        }).join("");
      return `
        <section class="category-group" aria-labelledby="${categoryId}">
          <h3 class="category-heading" id="${categoryId}">${escapeHtml(category)}</h3>
          <div class="module-grid">${cards}</div>
        </section>
      `;
    }).join("");

  const hubCards = milestoneHubs.map((hub) => {
    const { total, done, percent } = hubProgress(hub);
    return `
      <article class="milestone-card">
        <div class="milestone-card-top"><span class="milestone-icon" aria-hidden="true">${hub.icon}</span><span class="module-category">MILESTONE HUB</span></div>
        <h3>${escapeHtml(hub.title)}</h3>
        <p>${escapeHtml(hub.description)}</p>
        <div class="progress-label"><span>YOUR PROGRESS</span><span>${done} of ${total} steps</span></div>
        <div class="progress-track" role="progressbar" aria-label="${escapeHtml(hub.title)} progress" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}">
          <div class="progress-fill" style="width: ${percent}%"></div>
        </div>
        <button class="primary-button" type="button" data-hub-id="${hub.id}">Open ${escapeHtml(hub.title)} hub</button>
      </article>
    `;
  }).join("");

  root.innerHTML = `
    <section class="feature-panel" aria-labelledby="checklist-heading">
      <div class="section-heading">
        <div><h2 id="checklist-heading">Milestone hubs</h2><p>Pick a life milestone to open its own guides, tools, messages, and decision paths.</p></div>
      </div>
      <div class="milestone-grid">${hubCards}</div>
      <section class="everyday-guides">
        <div class="section-heading"><div><h3>Everyday guides</h3><p>Quick guides for useful skills outside the milestone hubs.</p></div></div>
        <div class="category-groups">${groups}</div>
      </section>
    </section>
  `;
}

function renderChecklistDetail(module) {
  syncChecklistFromInputs(module);
  const checked = progressFor(module);
  const done = checked.filter(Boolean).length;
  const percent = Math.round((done / module.steps.length) * 100);
  const steps = module.steps.map(([title, explanation], index) => `
    <article class="check-item">
      <div class="check-head">
        <input type="checkbox" aria-label="Mark ${escapeHtml(title)} complete" data-check-step="${index}" ${checked[index] ? "checked" : ""}>
        <div class="check-copy">
        <strong>${title}</strong>
        <span>${explanation}</span>
        <span class="step-example"><strong>Example</strong> ${module.examples[index]}</span>
        </div>
      </div>
      ${renderStepFields(module, index)}
    </article>
  `).join("");

  const backButton = activeHubId
    ? `<button class="back-link" type="button" data-hub-back>← Back to ${escapeHtml(hubFor(activeHubId)?.title || "milestone")}</button>`
    : `<button class="back-link" type="button" data-back-modules>← All topics</button>`;
  root.innerHTML = `
    <section class="feature-panel" aria-labelledby="module-title">
      ${backButton}
      <article class="content-card">
        <p class="module-category">${module.category} · ${module.icon}</p>
        <h2 class="detail-title" id="module-title">${module.title}</h2>
        <p class="detail-intro">${module.intro}</p>
        <p class="detail-hint">Choose an option under a step to see a suggested next move. Choices such as “Need help” or “Not yet” keep that step open.</p>
        <div class="checklist">${steps}</div>
        ${renderTool(module)}
        ${renderResourceLinks(module.resources)}
        <div class="module-progress">
          <span data-detail-count>${done} of ${module.steps.length} complete</span>
          <div class="progress-track" role="progressbar" aria-label="Checklist progress" aria-valuemin="0" aria-valuemax="${module.steps.length}" aria-valuenow="${done}">
            <div class="progress-fill" style="width: ${percent}%"></div>
          </div>
          <span data-detail-percent>${percent}%</span>
        </div>
      </article>
    </section>
  `;
  updateToolResult(module);
  updateChoiceGuidance(module);
}

function renderChecklists() {
  const module = checklistModules.find((item) => item.id === openModuleId);
  if (activeHubId && module) {
    renderChecklistDetail(module);
  } else if (activeHubId) {
    renderHub();
  } else if (module) {
    renderChecklistDetail(module);
  } else {
    openModuleId = null;
    renderChecklistCards();
  }
}

function renderScripts() {
  const template = scriptTemplates.find((item) => item.id === activeScriptId) || scriptTemplates[0];
  activeScriptId = template.id;
  const picker = scriptTemplates.map((item) => `
    <button class="script-option ${item.id === template.id ? "is-selected" : ""}" type="button" data-script-id="${item.id}" aria-pressed="${item.id === template.id}">
      <strong>${item.title}</strong><span>${item.category}</span>
    </button>
  `).join("");

  const scriptContent = `
      <div class="section-heading">
        <div><h2 id="scripts-heading">What to say</h2><p>Start with a template, make it sound like you, then copy it. Drafts save on this device only.</p></div>
      </div>
      <div class="script-layout">
        <div class="script-picker" aria-label="Choose a script">${picker}</div>
        <article class="content-card script-editor">
          <p class="module-category">${template.category}</p>
          <h3>${template.title}</h3>
          <p>${template.description}</p>
          <div class="field-grid" data-fields></div>
          <label class="field-label" for="script-text">Edit your message</label>
          <textarea class="custom-script" id="script-text" spellcheck="true"></textarea>
          <p class="script-tip">${template.tip || "Only include details you are comfortable sharing. Never add passwords, PINs, or full card details."}</p>
          ${renderResourceLinks(template.resources)}
          <div class="script-actions">
            <button class="primary-button" type="button" data-copy-script>Copy message</button>
            <span class="copy-status" role="status" aria-live="polite"></span>
          </div>
        </article>
      </div>
  `;
  root.innerHTML = `<section class="feature-panel" aria-labelledby="scripts-heading">${scriptContent}</section>`;

  const fieldsContainer = root.querySelector("[data-fields]");
  const textarea = root.querySelector("#script-text");
  const savedDraft = scriptDrafts[template.id] || {};
  template.fields.forEach((field) => {
    const label = document.createElement("label");
    label.className = "field-label";
    label.htmlFor = `field-${field.key}`;
    label.textContent = field.label;
    const input = document.createElement("input");
    input.id = `field-${field.key}`;
    input.type = "text";
    input.placeholder = field.placeholder;
    input.autocomplete = "off";
    input.value = savedDraft.fields?.[field.key] || "";
    label.append(input);
    fieldsContainer.append(label);
  });

  function makeMessage() {
    let message = template.body;
    template.fields.forEach((field) => {
      const input = root.querySelector(`#field-${field.key}`);
      message = message.replaceAll(`{{${field.key}}}`, input.value.trim() || `[${field.label}]`);
    });
    return message.replaceAll("{{your name}}", "[your name]");
  }

  textarea.value = typeof savedDraft.text === "string" ? savedDraft.text : makeMessage();
  function saveDraft() {
    scriptDrafts[template.id] = {
      fields: Object.fromEntries(template.fields.map((field) => [
        field.key,
        root.querySelector(`#field-${field.key}`).value
      ])),
      text: textarea.value
    };
    try {
      localStorage.setItem(scriptDraftStorageKey, JSON.stringify(scriptDrafts));
      setSaveMessage("Your message drafts save on this device.");
    } catch (error) {
      setSaveMessage("Your message is ready, but this device could not save the draft.", true);
      console.error("Could not save script draft:", error);
    }
  }
  fieldsContainer.addEventListener("input", () => {
    textarea.value = makeMessage();
    root.querySelector(".copy-status").textContent = "";
    saveDraft();
  });
  textarea.addEventListener("input", () => {
    root.querySelector(".copy-status").textContent = "";
    saveDraft();
  });
}

function renderDecisionFrame(content) {
  const hub = hubFor(activeHubId);
  return hub
    ? renderHubChrome(hub, content)
    : `<section class="feature-panel" aria-labelledby="decisions-heading">${content}</section>`;
}

function renderScenarioPicker() {
  const cards = decisionScenarios.map((scenario) => `
    <button class="scenario-card" type="button" data-scenario-id="${scenario.id}">
      <span class="category-icon" aria-hidden="true">${scenario.icon}</span>
      <span><strong>${scenario.title}</strong><span>${scenario.description}</span></span>
    </button>
  `).join("");
  const headingTag = activeHubId ? "h3" : "h2";
  const content = `
      <div class="section-heading">
        <div><${headingTag} id="decisions-heading">Decision guide</${headingTag}><p>Answer a few yes-or-no questions to find a focused next step.</p></div>
      </div>
      <div class="scenario-grid">${cards}</div>
  `;
  root.innerHTML = renderDecisionFrame(content);
}

function getActiveScenario() {
  return decisionScenarios.find((scenario) => scenario.id === activeScenarioId);
}

function renderAction(outcome, scenario) {
  const steps = outcome.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("");
  const content = `
      <button class="back-link" type="button" data-decision-back>← Previous question</button>
      <div class="content-card action-card">
        <p class="module-category">${scenario.category} · YOUR NEXT STEP</p>
        <h3 id="decisions-heading">${escapeHtml(outcome.title)}</h3>
        <p>${escapeHtml(outcome.summary)}</p>
        <ol class="action-steps">${steps}</ol>
        <p class="action-caution">${escapeHtml(outcome.caution)}</p>
        ${renderResourceLinks(outcome.resources)}
        <button class="secondary-button" type="button" data-restart-scenario>Start this guide again</button>
        <button class="quiet-button" type="button" data-scenario-list>Choose another situation</button>
      </div>
  `;
  root.innerHTML = renderDecisionFrame(content);
}

function renderDecisionQuestion() {
  const scenario = getActiveScenario();
  if (!scenario) {
    renderScenarioPicker();
    return;
  }

  if (currentDecisionNode && currentDecisionNode.title && Array.isArray(currentDecisionNode.steps)) {
    renderAction(currentDecisionNode, scenario);
    return;
  }

  const backLabel = decisionHistory.length
    ? "Previous question"
    : activeHubId
      ? `Back to ${hubFor(activeHubId)?.title || "milestone"}`
      : "All situations";
  const content = `
      <button class="back-link" type="button" data-decision-back>← ${escapeHtml(backLabel)}</button>
      <article class="content-card question-card">
        <span class="step-indicator">QUESTION ${decisionHistory.length + 1}</span>
        <h3 id="decisions-heading">${escapeHtml(currentDecisionNode.question)}</h3>
        <div class="choice-row">
          <button class="choice-button" type="button" data-answer="yes">Yes</button>
          <button class="choice-button" type="button" data-answer="no">No</button>
        </div>
      </article>
  `;
  root.innerHTML = renderDecisionFrame(content);
}

function renderDecisions() {
  if (!activeScenarioId) {
    renderScenarioPicker();
  } else {
    renderDecisionQuestion();
  }
}

function renderActiveView() {
  if (activeView === "checklists") renderChecklists();
  if (activeView === "scripts") renderScripts();
  if (activeView === "decisions") renderDecisions();
}

function setActiveView(view) {
  activeHubId = null;
  activeHubPane = "overview";
  openModuleId = null;
  activeScenarioId = null;
  currentDecisionNode = null;
  decisionHistory = [];
  activeView = view;
  document.querySelectorAll(".nav-tab").forEach((tab) => {
    const selected = tab.dataset.view === view;
    tab.classList.toggle("is-active", selected);
    tab.setAttribute("aria-pressed", String(selected));
  });
  renderActiveView();
}

function updateChecklistProgress(module) {
  const checked = progressFor(module);
  const done = checked.filter(Boolean).length;
  const percent = Math.round((done / module.steps.length) * 100);
  const count = root.querySelector("[data-detail-count]");
  const percentLabel = root.querySelector("[data-detail-percent]");
  const bar = root.querySelector(".module-progress .progress-fill");
  const progressBar = root.querySelector(".module-progress [role='progressbar']");
  if (count) count.textContent = `${done} of ${module.steps.length} complete`;
  if (percentLabel) percentLabel.textContent = `${percent}%`;
  if (bar) bar.style.width = `${percent}%`;
  if (progressBar) progressBar.setAttribute("aria-valuenow", String(done));
}

function updateJourneyProgress() {
  const hub = hubFor(activeHubId);
  if (!hub || activeHubPane !== "journey") return;
  const progressText = root.querySelector("[data-journey-checklist-count]");
  if (progressText) progressText.textContent = journeyChecklistSummary(hub);
  const card = root.querySelector(".journey-step-card");
  if (!card) return;
  const module = checklistModules.find((item) => item.id === card.dataset.currentModule);
  const stepIndex = Number(card.dataset.currentStep);
  if (!module) return;
  const { steps, index, step } = currentJourneyStep(hub);
  const isDone = Boolean(progressFor(module)[stepIndex]);
  const hasUnresolvedField = step ? journeyStepHasUnresolvedFields(step) : false;
  const doneState = root.querySelector("[data-journey-done]");
  if (doneState) doneState.textContent = isDone ? "Done" : hasUnresolvedField ? "Not done yet" : "Ready to mark done";
  const holdNote = root.querySelector("[data-journey-hold-note]");
  if (holdNote) holdNote.hidden = !hasUnresolvedField;
  const nextButton = root.querySelector("[data-journey-next]");
  if (nextButton) {
    nextButton.disabled = false;
    nextButton.textContent = hasUnresolvedField
      ? index === steps.length - 1 ? "Finish this guide" : "Continue without marking done"
      : index === steps.length - 1 ? "Mark done & finish" : "Mark done & continue";
  }
}

function saveJourneyScript(templateId, target) {
  const template = scriptTemplates.find((item) => item.id === templateId);
  if (!template) return;
  const section = root.querySelector(`[data-journey-script="${templateId}"]`);
  if (!section) return;
  const draft = { ...(scriptDrafts[templateId] || {}), fields: { ...(scriptDrafts[templateId]?.fields || {}) } };
  if (target.hasAttribute("data-script-field")) {
    draft.fields[target.dataset.scriptField] = target.value;
    draft.text = makeScriptMessage(template, draft.fields);
    const textarea = section.querySelector(`[data-script-text="${templateId}"]`);
    if (textarea) textarea.value = draft.text;
  } else {
    draft.text = target.value;
  }
  scriptDrafts[templateId] = draft;
  try {
    localStorage.setItem(scriptDraftStorageKey, JSON.stringify(scriptDrafts));
    setSaveMessage("Your message drafts save on this device.");
  } catch (error) {
    setSaveMessage("Your message is ready, but this device could not save the draft.", true);
    console.error("Could not save script draft:", error);
  }
}

root.addEventListener("click", async (event) => {
  const target = event.target.closest("button");
  if (!target) return;

  if (target.dataset.hubId) {
    activeHubId = target.dataset.hubId;
    activeHubPane = "overview";
    openModuleId = null;
    renderHub();
  } else if (target.hasAttribute("data-journey-start")) {
    activeHubPane = "journey";
    renderHub();
  } else if (target.hasAttribute("data-hub-home")) {
    activeHubId = null;
    activeHubPane = "overview";
    openModuleId = null;
    renderChecklistCards();
  } else if (target.hasAttribute("data-hub-back")) {
    openModuleId = null;
    activeHubPane = "checklists";
    renderHub();
  } else if (target.dataset.openModule) {
    openModuleId = target.dataset.openModule;
    renderChecklists();
  } else if (target.hasAttribute("data-back-modules")) {
    openModuleId = null;
    renderChecklists();
  } else if (target.dataset.toolSample || target.dataset.toolClear) {
    const moduleId = target.dataset.toolSample || target.dataset.toolClear;
    const module = checklistModules.find((item) => item.id === moduleId);
    if (!module || !module.tool) return;
    if (target.dataset.toolSample) {
      const sampleValues = Object.entries(module.tool.sample || {}).map(([key, value]) => [key, String(value)]);
      toolInputs[module.id] = { ...(toolInputs[module.id] || {}), ...Object.fromEntries(sampleValues) };
    } else {
      toolInputs[module.id] = {};
    }
    for (const field of module.tool.fields) {
      const input = toolFieldInput(module, field.key);
      if (input) input.value = toolInputs[module.id]?.[field.key] || "";
    }
    saveToolInputs(module);
    syncChecklistFromInputs(module, false, "", true);
    updateToolResult(module);
    updateChoiceGuidance(module);
    if (activeHubId && activeHubPane === "journey") renderJourney(hubFor(activeHubId));
  } else if (target.dataset.scriptId) {
    activeScriptId = target.dataset.scriptId;
    renderScripts();
  } else if (target.hasAttribute("data-copy-script")) {
    const scriptId = target.dataset.copyScript;
    const textarea = scriptId
      ? root.querySelector(`[data-script-text="${scriptId}"]`)
      : root.querySelector("#script-text");
    const status = scriptId
      ? root.querySelector(`[data-copy-status="${scriptId}"]`)
      : root.querySelector(".copy-status");
    if (!textarea || !status) return;
    try {
      await navigator.clipboard.writeText(textarea.value);
      status.textContent = "Copied. You can paste it wherever you need.";
    } catch (error) {
      textarea.focus();
      textarea.select();
      const copied = document.execCommand("copy");
      if (copied) {
        status.textContent = "Copied. You can paste it wherever you need.";
      } else {
        status.textContent = "Copy was blocked. Select the message and copy it manually.";
        console.error("Could not copy script to clipboard:", error);
      }
    }
  } else if (target.hasAttribute("data-open-journey-decision")) {
    activeScenarioId = target.dataset.openJourneyDecision;
    const scenario = decisionScenarios.find((item) => item.id === activeScenarioId);
    if (!scenario) return;
    currentDecisionNode = scenario.tree;
    decisionHistory = [];
    renderJourney(hubFor(activeHubId));
  } else if (target.dataset.journeyAnswer) {
    decisionHistory.push(currentDecisionNode);
    currentDecisionNode = currentDecisionNode[target.dataset.journeyAnswer];
    renderJourney(hubFor(activeHubId));
  } else if (target.hasAttribute("data-journey-decision-back")) {
    const scenario = decisionScenarios.find((item) => item.id === activeScenarioId);
    currentDecisionNode = decisionHistory.length ? decisionHistory.pop() : scenario?.tree;
    renderJourney(hubFor(activeHubId));
  } else if (target.hasAttribute("data-close-journey-decision")) {
    activeScenarioId = null;
    currentDecisionNode = null;
    decisionHistory = [];
    renderJourney(hubFor(activeHubId));
  } else if (target.hasAttribute("data-journey-previous")) {
    const hub = hubFor(activeHubId);
    if (!hub) return;
    const { index } = currentJourneyStep(hub);
    if (index > 0) {
      saveJourneyPosition(hub, index - 1);
      renderJourney(hub);
    }
  } else if (target.hasAttribute("data-journey-next")) {
    const hub = hubFor(activeHubId);
    if (hub) advanceJourney(hub, true);
  } else if (target.dataset.scenarioId) {
    const scenario = decisionScenarios.find((item) => item.id === target.dataset.scenarioId);
    activeScenarioId = scenario.id;
    currentDecisionNode = scenario.tree;
    decisionHistory = [];
    renderDecisions();
  } else if (target.dataset.answer) {
    const answer = target.dataset.answer;
    decisionHistory.push(currentDecisionNode);
    currentDecisionNode = currentDecisionNode[answer];
    renderDecisions();
  } else if (target.hasAttribute("data-decision-back")) {
    if (decisionHistory.length) {
      currentDecisionNode = decisionHistory.pop();
    } else {
      activeScenarioId = null;
      currentDecisionNode = null;
    }
    renderDecisions();
  } else if (target.hasAttribute("data-restart-scenario")) {
    const scenario = getActiveScenario();
    currentDecisionNode = scenario.tree;
    decisionHistory = [];
    renderDecisions();
  } else if (target.hasAttribute("data-scenario-list")) {
    activeScenarioId = null;
    currentDecisionNode = null;
    decisionHistory = [];
    renderDecisions();
  }
});

root.addEventListener("input", (event) => {
  const input = event.target.closest("[data-tool-field]");
  if (input) {
    const module = checklistModules.find((item) => item.id === input.dataset.toolModule);
    if (!module || !module.tool) return;
    saveToolInputs(module);
    syncChecklistFromInputs(module, false, input.dataset.toolField);
    updateToolResult(module);
    updateChoiceGuidance(module);
    updateJourneyProgress();
    return;
  }

  const scriptField = event.target.closest("[data-script-id]");
  if (scriptField && (scriptField.hasAttribute("data-script-field") || scriptField.hasAttribute("data-script-text"))) {
    saveJourneyScript(scriptField.dataset.scriptId, scriptField);
  }
});

root.addEventListener("change", (event) => {
  const select = event.target.closest("select[data-tool-field]");
  if (select) {
    const module = checklistModules.find((item) => item.id === select.dataset.toolModule);
    if (module) syncChecklistFromInputs(module, false, select.dataset.toolField);
    if (module) {
      saveToolInputs(module);
      updateToolResult(module);
      updateChoiceGuidance(module);
      updateJourneyProgress();
    }
    return;
  }

  const checkbox = event.target.closest("[data-check-step]");
  if (!checkbox || !openModuleId) return;
  const module = checklistModules.find((item) => item.id === openModuleId);
  if (!module) return;

  const checked = progressFor(module).slice();
  checked[Number(checkbox.dataset.checkStep)] = checkbox.checked;
  checklistProgress[module.id] = checked;
  saveProgress();
  updateChecklistProgress(module);
});

document.querySelector(".feature-nav").addEventListener("click", (event) => {
  const tab = event.target.closest(".nav-tab");
  if (tab) setActiveView(tab.dataset.view);
});

document.querySelector("#clear-saved-data").addEventListener("click", () => {
  if (!window.confirm("Clear all Ready Set Life progress, entries, message drafts, and saved guide positions from this device? This cannot be undone.")) {
    return;
  }

  const keys = [storageKey, toolInputStorageKey, scriptDraftStorageKey, journeyPositionStorageKey, legacyJourneyChoiceStorageKey];
  const failedKeys = [];
  for (const key of keys) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      failedKeys.push(key);
      console.error(`Could not remove saved data (${key}):`, error);
    }
  }

  checklistProgress = {};
  toolInputs = {};
  scriptDrafts = {};
  journeyPositions = {};
  activeHubId = null;
  activeHubPane = "overview";
  openModuleId = null;
  activeScenarioId = null;
  currentDecisionNode = null;
  decisionHistory = [];

  if (failedKeys.length) {
    setSaveMessage("Some saved data could not be cleared. Check this browser's storage settings and try again.", true);
  } else {
    setSaveMessage("All Ready Set Life progress, entries, drafts, and guide positions have been cleared from this device.");
  }
  renderActiveView();
});

renderActiveView();
