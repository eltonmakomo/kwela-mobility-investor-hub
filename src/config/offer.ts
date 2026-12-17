// One place for every figure, date, link and the Offer stage on the Kwela page.
// A value of `null` means "not yet supplied": the page shows a visible
// "To be confirmed" tag (or "Coming soon" for documents and videos), never a dead link.

import prospectusPdf from "@/assets/Kwela-Mobility-Tokens-Prospectus-Phase-1-2026-12.pdf.asset.json";
import subscribeGuide from "@/assets/kwela-how-to-subscribe-guide.jpg.asset.json";

export type Stage = "open" | "closed" | "results" | "trading";
export const STAGES: readonly Stage[] = ["open", "closed", "results", "trading"];

export const investorTabs: { id: string; label: string; stages?: Stage[] }[] = [
  { id: "tokenholders", label: "For tokenholders", stages: ["trading"] },
  { id: "results", label: "Results", stages: ["results", "trading"] },
  { id: "overview", label: "Overview" },
  { id: "how-it-works", label: "How it works" },
  { id: "calculator", label: "Calculator" },
  { id: "risks", label: "Risks" },
  { id: "how-to-apply", label: "How to apply", stages: ["open"] },
  { id: "documents", label: "Documents & Videos" },
  { id: "questions", label: "Questions" },
  { id: "help", label: "Help & advice" },
  { id: "news", label: "News" },
];

export function availableInvestorTabs(stage: Stage) {
  return investorTabs.filter((tab) => !tab.stages || tab.stages.includes(stage));
}

export function resolveInvestorTab(value: string | undefined, stage: Stage): string {
  const target =
    value === "offer" || value === "kwela"
      ? "overview"
      : value === "advice"
        ? "help"
        : value === "videos"
          ? "documents"
          : value;
  return target && availableInvestorTabs(stage).some((tab) => tab.id === target)
    ? target
    : stage === "trading"
      ? "tokenholders"
      : stage === "results"
        ? "results"
        : "overview";
}

/** Change this one line to move the page between stages. */
export const stage: Stage = "open";

const INVESTIQ_UTM = "?utm_source=quest-fin&utm_medium=referral&utm_campaign=kwela-phase1";

export const offer = {
  /** Public address of the page once live, e.g. "https://quest-fin.com". Needed for the share image. */
  siteUrl: null as string | null,
  copyrightYear: 2026,
  /** Section of the Prospectus that holds the key risks. */
  riskSection: "13",
  prospectusDate: null as string | null,
  lastSafePaymentDate: null as string | null,
  brokersList: null as string | null,
  resultsDate: null as string | null,
  sessionDetails: null as string | null,

  prospectus: {
    url: prospectusPdf.url,
    sizeLabel: "6.5 MB",
  },
  applicationForm: null as { url: string; sizeLabel: string } | null,
  subscribeGuide: { url: subscribeGuide.url },

  links: {
    ctrade: "https://www.ctrade.co.zw",
    finsec: "https://finsec.co.zw/",
    investiqSite: `https://www.investiqoak.co.zw/${INVESTIQ_UTM}`,
    investiqLearn: `https://www.investiqoak.co.zw/HUB/index.html${INVESTIQ_UTM}`,
    investiqOpenAccount: null as string | null,
    investiqComplaints:
      "https://www.investiqoak.co.zw/assets/Manuals/Complaints%20Handling%20Policy%20-InvestIQ%20Oak%20Wealth.pdf",
    questComplaints: null as string | null,
    finsecNotice: null as string | null,
    calendly: "https://calendly.com/investiqoakwealth/30min",
    investiqWhatsapp: `https://wa.me/263784248665?text=${encodeURIComponent(
      "Hi, I'd like advice on Kwela Mobility Tokens",
    )}`,
  },

  /** Kwela's own WhatsApp number in international format without "+", e.g. "2637…". */
  kwelaWhatsappNumber: null as string | null,
  kwelaWhatsappMessage: "Hi, I'd like to know more about Kwela Mobility Tokens",
  investiqWhatsappNumber: "263784248665",

  /** Where the call-back and session forms post to. Leave null until destinations are supplied. */
  formEndpoint: null as string | null,

  payment: [
    { label: "Account name", value: "Corpserve Quest IPO Usd", copy: true },
    { label: "Bank", value: "First Capital Bank Zimbabwe, Msasa branch", copy: true },
    { label: "Account number", value: "18605152089", copy: true },
    { label: "SWIFT", value: "BARCZWHX", copy: true },
    {
      label: "Intermediary bank (payments from abroad)",
      value: "Crown Agents Bank, United Kingdom, SWIFT CRASGB2L",
      copy: true,
      copyValue: "CRASGB2L",
    },
    { label: "Reference", value: "your application reference", copy: false },
  ] as { label: string; value: string; copy: boolean; copyValue?: string }[],
};

export function whatsappUsHref(): string {
  const number = offer.kwelaWhatsappNumber ?? offer.investiqWhatsappNumber;
  return `https://wa.me/${number}?text=${encodeURIComponent(offer.kwelaWhatsappMessage)}`;
}

export const stageStrip: Record<Stage, { status: string; tbc?: string }> = {
  open: { status: "Offer open · Closes Friday 8 January 2027 at 16:00 (Zimbabwe time)" },
  closed: { status: "Offer closed · results on", tbc: "date" },
  results: { status: "Results announced" },
  trading: { status: "Trading on FINSEC" },
};

export const keyFacts = [
  {
    label: "What you buy",
    text: "Kwela Mobility Tokens issued by Quest Financial Services, US$1 each",
  },
  {
    label: "Interest",
    text: "12% a year, fixed, paid every quarter on the amount still invested",
  },
  {
    label: "Your money back",
    text: "one-third at 12, 24 and 36 months after the Issue Date",
  },
  {
    label: "Minimum",
    text: "US$50 for individuals; US$1,000 for companies and institutions",
  },
  {
    label: "Offer size",
    text: "up to US$300,000, Phase 1 of a US$2,000,000 programme. It goes ahead only if at least US$50,000 is raised; if not, all money is refunded in full within 7 days",
  },
  {
    label: "Security",
    text: "vehicles valued at US$345,300, about 115% of the Offer (the minimum is 110%). Drivers' payments are ceded to Corpserve Nominees for tokenholders",
  },
  {
    label: "Where traded",
    text: "FINSEC Asset Tokenisation Market, within the SECZim Regulatory Sandbox",
  },
  {
    label: "Key dates",
    text: "opens 14 December 2026, 08:00; closes 8 January 2027, 16:00; trading from 15 January 2027",
  },
];

export const kwelaParagraphs = [
  "Kwela is Quest's Drive-to-Own programme. A vetted driver pays a 10% deposit, then a fixed monthly instalment for 36 months, and owns the car after a final payment of 2% of its value. The aim is simple: to turn drivers into owners.",
  "Kwela Mobility Tokens pay for the cars. Each US$1 Token is money you lend to Quest. Drivers' instalments go into a controlled account that pays your interest and capital, and Quest remains fully liable to pay you even if collections fall short.",
  "'Tokenised' means your holding is recorded digitally on FINSEC's regulated token register instead of on paper. No cryptocurrency is used at any stage: you pay in, and are paid, through your own bank or mobile-money account.",
];

export const capitalCompanies = [
  {
    name: "Quest Financial Services (Private) Limited",
    role: "Issuer and borrower",
    icon: "landmark",
    paragraphs: [
      "Quest is the company raising the capital and issuing the Tokens. It is a credit-only microfinance institution licensed by the Reserve Bank of Zimbabwe.",
      "Established in 2010, Quest provides financial solutions to underserved individuals and businesses in Zimbabwe. Kwela is its expansion into productive asset finance, helping qualifying customers acquire income-generating vehicles and progress towards ownership.",
    ],
    facts: [
      { label: "Established", value: "2010" },
      { label: "Team", value: "64 people" },
      { label: "Gross loan book at May 2026", value: "US$5.2 million" },
      { label: "Shareholders' equity at May 2026", value: "US$2.9 million" },
    ],
    source: "Prospectus, Section 11",
  },
  {
    name: "NatWest Cargo",
    role: "Vehicle title holder",
    icon: "car",
    paragraphs: [
      "NatWest Cargo is a wholly owned subsidiary of Quest. It holds registered title to the vehicles financed under the programme on Quest's behalf.",
      "The Offer does not make a separate loan to NatWest Cargo. Quest issues the Tokens, leases the vehicles to drivers and remains fully liable to tokenholders.",
    ],
    facts: [
      { label: "Ownership", value: "Wholly owned by Quest" },
      { label: "Programme role", value: "Holds registered title to the vehicles" },
    ],
    source: "Prospectus, Sections 2 and 3",
  },
];

export const phases = [
  { name: "Phase 1", amount: "US$300,000", when: "Now", current: true },
  { name: "Phase 2", amount: "US$500,000", when: "Expected 2027", current: false },
  { name: "Phase 3", amount: "US$600,000", when: "Expected 2027", current: false },
  { name: "Phase 4", amount: "US$600,000", when: "Expected 2027", current: false },
];

export const moneySteps = [
  "You apply through C-TRADE or a FINSEC broker and pay into an escrow account at First Capital Bank.",
  "If at least US$50,000 is raised and the security is in place, Corpserve Nominees releases the money to Quest.",
  "Quest leases the cars to vetted ride-hailing and taxi drivers, aiming to have all of them on the road within 60 days.",
  "Drivers pay every month into the Sinking Fund Account. Quest cannot withdraw from it; every payment needs the Nominee's approval.",
  "You receive interest every quarter and one-third of your money each year, until the Tokens are repaid after 36 months.",
];

export const suits = [
  "want a fixed US dollar income of 12% a year, paid every quarter;",
  "can leave the money invested for up to three years;",
  "accept the credit risk of Quest and of the drivers' payments;",
  "can afford to lose the amount you invest.",
];
export const notFor = ["you may need the money at short notice;", "you cannot accept any loss."];

export const exampleTable = [
  { year: "1", quarterly: "US$3.00", capital: "US$33.33", interest: "US$12.00" },
  { year: "2", quarterly: "US$2.00", capital: "US$33.33", interest: "US$8.00" },
  { year: "3", quarterly: "US$1.00", capital: "US$33.34", interest: "US$4.00" },
];

export const protections = [
  {
    icon: "car",
    title: "Vehicle cover",
    text: "the cars are valued at about 115% of the Tokens. Quest must keep cover at 110% or more, or restore it within 90 days.",
  },
  {
    icon: "reserve",
    title: "Reserve",
    text: "20% of the money raised stays in the Sinking Fund Account to meet payments to you.",
  },
  {
    icon: "account",
    title: "Controlled account",
    text: "drivers pay into an account Quest cannot withdraw from; Corpserve Nominees authorises every payment.",
  },
  {
    icon: "guarantee",
    title: "Interest guarantee",
    text: "Quest guarantees your interest if drivers do not take up the cars within 60 days, or if there is a default.",
  },
  {
    icon: "book",
    title: "Registration books",
    text: "Corpserve Nominees holds the original registration book of every car.",
  },
  {
    icon: "insurance",
    title: "Insurance",
    text: "every car has comprehensive cover with Cell Insurance against theft and accident damage.",
  },
  {
    icon: "stake",
    title: "Driver's stake",
    text: "every driver pays a 10% deposit before collecting the car.",
  },
  {
    icon: "liable",
    title: "Quest is fully liable",
    text: "Quest must pay you even if the drivers' payments fall short.",
  },
] as const;

export const risks = [
  {
    title: "You could lose some or all of your money.",
    text: "The Tokens depend on drivers continuing to earn and pay, and on Quest meeting its obligations.",
  },
  {
    title: "Drive-to-Own is new for Quest.",
    text: "It has no repayment history of its own, and Quest's existing loans are mainly consumer loans.",
  },
  {
    title: "The cars are not yet leased.",
    text: "Collections will build up over the first two to three months.",
  },
  {
    title: "You may not be able to sell quickly.",
    text: "FINSEC's tokenisation market is still developing. The Tokens are best for money you can leave invested until it is repaid.",
  },
  {
    title: "This is a regulatory sandbox.",
    text: "If the sandbox ends, the Tokens stay valid and payments continue through the Nominee, the Transfer Secretary and the bank, but trading on FINSEC may stop.",
  },
  {
    title: "Tax is not yet confirmed.",
    text: "Whether 15% tax is withheld from your interest is still being confirmed with ZIMRA. Payments are made after any tax the law requires.",
  },
  {
    title: "Conflicts of interest.",
    text: "Quest pays InvestIQ Oak Wealth as Issuer Sponsor and pays the Corpserve companies for their roles.",
  },
  { title: "Spread your money.", text: "Do not put all your savings into one investment." },
];

export const faqGroups = [
  {
    topic: "About the Tokens",
    items: [
      {
        q: "Is this cryptocurrency?",
        a: "No. Each Token is a US$1 debt of Quest Financial Services, recorded on FINSEC's regulated token register. You pay in, and are paid, through your own bank or mobile-money account.",
      },
      {
        q: "Do I own a car?",
        a: "No. Your Token is a right to be repaid by Quest, secured on the drivers' payments under the Drive-to-Own agreements. The cars are registered in the name of Quest's subsidiary Nathwest Cargo, and Corpserve Nominees holds their registration books for tokenholders.",
      },
      {
        q: "Is my money guaranteed?",
        a: "No. Quest guarantees your interest if drivers do not take up the cars within 60 days, or if there is a default, and Quest remains fully liable to pay you. No bank or third party guarantees the Tokens. You could lose some or all of your money.",
      },
      {
        q: "Who regulates this?",
        a: "Quest is licensed by the Reserve Bank of Zimbabwe as a credit-only microfinance institution. The Tokens are offered on FINSEC's Asset Tokenisation Market within the SECZim Regulatory Sandbox. Admission to the sandbox is not a licence, and SECZim and FINSEC do not endorse the Tokens.",
      },
    ],
  },
  {
    topic: "Applying",
    items: [
      {
        q: "What is the minimum?",
        a: "US$50 for individuals and US$1,000 for companies and institutions.",
      },
      {
        q: "Can I pay with mobile money?",
        a: "Payments into the Offer must be US dollar bank transfers from an account in your own name. Your interest and capital can be paid to a bank or mobile-money account in your name.",
      },
      {
        q: "Can I apply from outside Zimbabwe?",
        a: "Yes, once you pass the identity checks, as long as you follow Zimbabwe's exchange control rules and the laws of the country where you live.",
      },
      {
        q: "What if more money is offered than the Offer needs?",
        a: "Every individual applicant receives up to US$50 in full, and the rest is shared in proportion to what each applicant asked for. Money not allotted is rolled into Phase 2 or returned, as you chose on the form.",
      },
      {
        q: "What if less than US$50,000 is raised?",
        a: "The Offer does not go ahead, and all money is returned in full, without interest, within 7 days.",
      },
      {
        q: "Can I change my mind?",
        a: "Not once you have paid. Your application then cannot be withdrawn or changed.",
      },
      {
        q: "When will I get my Tokens?",
        a: "After the Offer closes and the payments are checked. Corpserve Nominees credits the Tokens to your investor account, and you receive a holding statement. Trading on FINSEC starts on 15 January 2027.",
      },
    ],
  },
  {
    topic: "Payments and selling",
    items: [
      {
        q: "When will I be paid?",
        a: "Interest every quarter, on the amount still invested. One-third of your capital at 12, 24 and 36 months after the Issue Date. The exact payment dates will be published here once the Issue Date is set.",
      },
      {
        q: "Is tax deducted?",
        a: "Possibly. Whether 15% tax is withheld from interest, for residents and for investors abroad, is being confirmed with ZIMRA. Payments are made after any tax the law requires, and Quest does not top them up.",
      },
      {
        q: "Can I sell before the Tokens are repaid?",
        a: "From 15 January 2027 you can offer them for sale on FINSEC through C-TRADE or your broker. A buyer may not be available, and the price may be below US$1.",
      },
      {
        q: "What if a driver stops paying?",
        a: "Quest repossesses the car after three missed instalments and leases it to a new driver. Meanwhile the 20% reserve, the surplus held in the Sinking Fund Account and Quest's own obligation to pay stand behind your payments.",
      },
      {
        q: "What if the sandbox ends?",
        a: "The Tokens stay valid, and payments continue through the Nominee, the Transfer Secretary and the bank. Trading on FINSEC may stop.",
      },
      {
        q: "What are the later phases?",
        a: "Phases 2, 3 and 4 (US$500,000, US$600,000 and US$600,000) are expected in 2027, each under a supplement to the Prospectus and each secured on its own cars.",
      },
    ],
  },
];

export const launchVideo = {
  youtubeId: "RSAb6_3PGww",
  title: "Kwela launch, 11 December 2026",
  description: "What happened at the launch",
  /** ISO date the video was uploaded; needed for search listings. */
  uploadDate: null as string | null,
};

export const upcomingVideos = [
  { title: "Kwela Mobility Tokens advert", length: "About 1 minute", status: "Coming soon" },
  { title: "What is tokenisation?", length: "About 70 seconds", status: "Coming soon" },
  { title: "How to apply in three minutes", length: null, status: "Coming soon" },
  { title: "A message from James Msipa", length: null, status: "Coming soon" },
  { title: "Investor session recordings", length: null, status: "Coming soon" },
  { title: "Meet a Kwela driver", length: null, status: "After cars are leased" },
];

export const tokenholderItems = [
  "Payment calendar with record and payment dates",
  "Quarterly payment notices",
  "Monthly programme reports: collections, arrears, status of every vehicle, reserve, security cover ratio",
  "Capital repayment notices",
  "Annual vehicle revaluation",
  "Quest financial statements",
  "Material notices",
  "Later phases",
];

export const resultsItems = [
  "Amount raised",
  "Number of investors",
  "Scaling back",
  "Refunds",
  "Phase 2 rollovers",
  "Tokens held by InvestIQ, its directors or staff",
];

export const importantInformation = (riskSection: string) =>
  `Kwela Mobility Tokens are issued by Quest Financial Services (Private) Limited, licensed by the Reserve Bank of Zimbabwe as a credit-only microfinance institution, under Series 2026-1 of its US$2,000,000 Kwela Mobility Token Programme. This page is a summary, not the Prospectus. Read the whole Prospectus, especially the key risks in Section ${riskSection}, before you invest. Your capital is at risk: you could lose some or all of the money you invest. The Tokens are not bank deposits and not cryptocurrencies and, apart from Quest's guarantee of interest, they are not guaranteed. The Tokens are offered on the FINSEC Asset Tokenisation Market within the SECZim Regulatory Sandbox. Admission to the Sandbox is not a licence, approval or endorsement of the Tokens by SECZim or FINSEC. Nothing on this page is investment, tax or legal advice. The Offer is not made in any country where it would be unlawful; investors outside Zimbabwe must follow Zimbabwe's exchange control regulations and the laws of their country of residence. Corpserve Nominees (Private) Limited is the Nominee, Security Representative and Token Agent; Corpserve Registrars (Private) Limited is the Registrar and Transfer Secretary; InvestIQ Oak Wealth (Private) Limited is the Issuer Sponsor.`;

export const launchStory = [
  "Quest Financial Services today launched its Kwela Mobility Tokens at its Alexandra Park head office, giving investors an entry point of US$50 to help finance vehicles for drivers working towards ownership. The offering supports Kwela, Quest's Drive-to-Own programme. FINSEC described the initiative as Zimbabwe's first tokenised vehicle-asset listing on an exchange.",
  "Speaking at the launch, Quest Managing Director James Msipa said the programme connects investment with a practical need: helping drivers acquire the vehicles they use to earn a living. “Our ambition is simple: to turn drivers into owners, and owners into small businesses,” he said. Under Kwela, qualifying drivers pay a deposit of 10% of the vehicle's value, followed by fixed monthly instalments over 36 months. Ownership transfers once they meet all contractual obligations, including a final residual payment.",
  "Investors' money is pooled to help finance the vehicles. Each token costs US$1, with a minimum investment of US$50. According to Bart Mswaka, Stockbroker, Business Development, at InvestIQ Oak Wealth, the transaction's issuer sponsor, the tokens offer fixed interest of 12% a year, paid quarterly in US dollars into investors' bank accounts. Holdings are recorded digitally, and the tokens can be traded on FINSEC. “This is not cryptocurrency: tokenisation changes how the holding is recorded, not the real assets that stand behind it,” Mswaka said. Put simply, a token is a digital record of an investor's rights under the investment. Buying one does not mean owning a particular car or part of one. Those rights, payment terms and risks are set out in the prospectus.",
  "FINSEC Chief Executive Officer Collen Tapfumaneyi said the listing demonstrates how digital infrastructure can connect productive assets with investment markets. “Sound commercial structures, credible issuers, proper disclosure, effective regulation and investor confidence remain essential,” he said. Tapfumaneyi said the initiative operates within the applicable regulatory sandbox framework, with oversight, governance and investor protection forming part of its introduction.",
  "The US$50 minimum aims to broaden participation, including among workers, small traders and Zimbabweans in the diaspora, while providing capital for income-generating vehicles. Msipa also emphasised that the tokens are an investment, with neither capital nor returns guaranteed. Driver payment defaults, vehicle damage and difficulty selling tokens could affect investors. The offer opens on 14 December 2026 and closes at 4pm on 8 January 2027.",
  "Applications can be made through C-TRADE or any FINSEC-licensed broker, with full terms available in the prospectus.",
];
