/**
 * Journal index. Titles and categories are taken from vdp.ng/news; the
 * standfirsts and bodies are editorial placeholders written to match the
 * site's voice until real articles are supplied.
 */
export type Article = {
  slug: string;
  title: string;
  category: string;
  date: string;
  readMinutes: number;
  standfirst: string;
  body: string[];
};

export const ARTICLES: Article[] = [
  {
    slug: "smart-home-or-traditional-home-2026",
    title: "Smart home or traditional home? Which would you rather have in 2026",
    category: "Living",
    date: "2026-01-14",
    readMinutes: 5,
    standfirst:
      "Automation has stopped being a novelty and started being an expectation. Here is where it actually adds value in an Abuja home — and where it doesn't.",
    body: [
      "For most of the last decade, a smart home meant a voice assistant and a bulb you could dim from your phone. In 2026 the conversation has moved on: motorised shading, load-shedding-aware power management, water leak detection and security that you can actually check from anywhere in the world.",
      "In Abuja specifically, the honest answer is that power and security matter more than convenience. A home that switches to inverter supply seamlessly, that logs which door was opened and when, that keeps the pump from running dry — that is a smart home. Ambient lighting scenes are a pleasant extra.",
      "Our approach has been deliberately conservative: build the infrastructure first, so that a future owner can add convenience at any time without ripping out walls. Conduit, structured cabling and a clean distribution board are not glamorous, but they are what separates a home that ages well from one that needs rewiring in five years.",
      "If you are choosing between a traditional home and a smart one, ask a simpler question: does this house make my daily life easier on the days when things go wrong? That is the test worth paying for.",
    ],
  },
  {
    slug: "rent-or-sell-abuja-property",
    title: "Rent or sell: which is more profitable for your Abuja property?",
    category: "Investment",
    date: "2026-01-28",
    readMinutes: 6,
    standfirst:
      "Yield or capital gain. The answer depends less on the market than on your own position — and on the one number most owners never calculate.",
    body: [
      "Renting produces a steady, predictable return. Selling produces a large, one-off one. Neither is universally better, and the decision usually comes down to how long you intend to hold and whether the property is actually performing.",
      "Start with net yield, not gross. Take the annual rent, subtract vacancy, service charge, maintenance and agent fees, then divide by what the property is worth today. In prime Abuja corridors a well-let unit can clear single-digit net yields, while a well-timed sale in an appreciating district can beat that comfortably in a single transaction.",
      "The number most owners skip is the opportunity cost of capital tied up in an under-let property. A home sitting empty for four months while you wait for a better price is not an investment — it is a holding cost.",
      "Our advice is simple: if you bought early, you are already holding the appreciation. Renting lets you keep both — the income while the district continues to mature. That is why our own investors tend to hold rather than flip.",
    ],
  },
  {
    slug: "choosing-top-real-estate-company-abuja",
    title: "How to choose the top real estate company in Abuja to buy from",
    category: "Guides",
    date: "2026-02-11",
    readMinutes: 7,
    standfirst:
      "Every developer in the city claims the same three things. Here is how to tell which ones can actually deliver them.",
    body: [
      "Location, quality and price are claimed by everyone. So the useful questions are the ones that sit underneath those claims.",
      "First: can you see completed work? A developer with delivered buildings will walk you through them. Renderings are not evidence; a finished stairwell is.",
      "Second: who is actually building it? Ask about the team, the materials specification and the defect liability period. Vague answers here become expensive later.",
      "Third: read the payment structure properly. A low deposit with a short, aggressive balance schedule is not affordability — it is a different kind of debt. Ask what happens if you need to pause.",
      "Finally: talk to people who have already bought. Nothing in a sales office is as informative as an owner who has lived in the home for two years and will tell you honestly what they would change.",
    ],
  },
  {
    slug: "off-plan-property-abuja-smart-or-costly",
    title: "Off-plan property in Abuja: smart investment or costly mistake?",
    category: "Investment",
    date: "2026-02-25",
    readMinutes: 6,
    standfirst:
      "Buying before completion is how most of the value is captured. It is also how most of the risk is taken. Both are true at once.",
    body: [
      "The appeal of off-plan is arithmetic: you agree a price today for a home that will be worth more on completion. In a city where prime districts have historically appreciated quickly, that gap can be substantial.",
      "The risk is execution. A project that slips by two years erodes the advantage, and a specification that quietly changes between brochure and handover erodes it further.",
      "The protections that matter are concrete: a written specification, a defined completion date with remedies, staged payments tied to verified milestones, and a developer with their own completed projects to show you.",
      "Done properly, off-plan is one of the most efficient ways to enter the market at a low point. Done carelessly, it is an interest-free loan to someone else's construction schedule. The difference is entirely in the paperwork you insist on before you pay.",
    ],
  },
  {
    slug: "best-areas-to-invest-abuja-next-two-years",
    title: "Best areas to invest in Abuja for property appreciation over the next 2 years",
    category: "Market",
    date: "2026-03-05",
    readMinutes: 8,
    standfirst:
      "Appreciation follows infrastructure, not hype. The districts worth watching are the ones where the roads, retail and schools arrive before the headlines.",
    body: [
      "Property values in Abuja do not move at random. They follow the pattern of where the city is quietly improving — new roads, new retail, new schools, and the steady migration of households looking for space without leaving town.",
      "The practical test is to look at drive times rather than addresses. A home seven minutes from a shopping mall and three from a medical centre will hold its value better than a cheaper one on the far side of a congested corridor, because that is what buyers actually feel every day.",
      "Second, look at entry price relative to the district. Buying where the surrounding market has already re-rated means paying for someone else's gain. Buying one district earlier, at a still-reasonable entry, is where the margin sits.",
      "Third, look at the payment structure the developer offers. A lower entry with a balance spread over twelve to eighteen months lets you secure the position without straining your cash — which is exactly the position early buyers have historically taken.",
      "We are not in the business of forecasting prices. We are in the business of building in districts where the fundamentals are already visible, and letting the market do the rest.",
    ],
  },
];

export function getArticle(slug: string) {
  return ARTICLES.find((a) => a.slug === slug) ?? null;
}
