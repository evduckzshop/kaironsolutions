// Real client work, written from facts confirmed by Matthew (August 2026).
// All three clients may be named publicly. EVduckzShop is Kairon's own
// business and is framed as in-house work.
//
// These are the fallback the portfolio serves until Sanity is configured and
// the projects are re-entered in /studio. See src/lib/portfolio.ts.
//
// Note on `results`: no measured figures exist yet, so these state what
// changed rather than by how much. Swap in real numbers when there are any —
// a concrete "~6 hrs/wk" beats a qualitative claim every time.

import type { Project } from "./portfolio";

export const seedProjects: Project[] = [
  {
    slug: "hiraya-vintage-vocis",
    client: "Hiraya Vintage",
    sector: "Vintage resale",
    title: "Logging inventory by talking instead of typing",
    summary:
      "Hiraya Vintage listed stock by typing every item in by hand. We built Vocis: describe a piece out loud and get a clean, structured inventory record.",
    context:
      "Hiraya Vintage sells second-hand clothing, where every item is one of a kind. Nothing can be bulk-imported — each piece has to be described, priced, and listed individually before it can sell.",
    problem:
      "That meant typing the same details into a keyboard for every single item: brand, size, condition, price. It is slow, it is done at the end of the day when you are tired, and a backlog of unlisted stock is stock that cannot sell.",
    built: [
      "Vocis — describe an item out loud and get a structured inventory record back",
      "Spoken details parsed into consistent fields: brand, item, size, condition, price",
      "Records come out clean enough to list from directly, with no retyping step",
    ],
    results: [
      { stat: "Hours", label: "saved every week on listing" },
      { stat: "Voice", label: "replaces typing, item by item" },
    ],
    placeholder: false,
  },
  {
    slug: "evduckzshop-operations",
    client: "EVduckzShop",
    sector: "In-house — trading cards",
    title: "One system to run a high-volume card business",
    summary:
      "EVduckzShop is our own trading card business, and the place we try things first. EVdex replaced the spreadsheets, notes, and payment apps it used to run on with a single platform.",
    context:
      "A high-volume trading card business has to know what it owns, what it is buying and selling, where the money is going, and how any of it is performing. That information was spread across spreadsheets, notes, separate payment apps, and a few systems that did not talk to each other.",
    problem:
      "Nothing reconciled. Answering a simple question — what is actually in stock, what did this month cost, is this line profitable — meant assembling the answer by hand from four places. At a card show, where sales happen fast, logging anything accurately was close to impossible.",
    built: [
      "EVdex — one platform covering inventory, transactions, cash flow, employees, and analytics",
      "Inventory and sales logged as they happen, including on the floor at card shows",
      "Analytics across the business, with analysis and tax reports exported directly",
    ],
    results: [
      { stat: "One system", label: "replaced spreadsheets, notes, and payment apps" },
      { stat: "Card shows", label: "sales logged on the spot, as they happen" },
      { stat: "Tax-ready", label: "analysis and tax reports export directly" },
    ],
    placeholder: false,
  },
  {
    slug: "muse-market-website-email",
    client: "Muse Market",
    sector: "Digital creative agency",
    title: "A weekly newsletter that stopped needing a person",
    summary:
      "Muse Market is a digital creative agency. We built their website, and automated the weekly newsletter they had been rewriting and sending by hand for one of their clients.",
    context:
      "Agencies carry their clients' recurring work. For Muse Market, one client's newsletter went out every week — and every week someone had to open it, change it, and send it.",
    problem:
      "Manual weekly sends are a standing appointment that never gets cheaper. The work is not difficult, it just never stops, and it competes with the creative work the agency is actually hired for.",
    built: [
      "Website design and build for Muse Market",
      "An automated newsletter tool built to their client's specific requirements",
      "Mailchimp wired up so the weekly send assembles and goes out on its own",
    ],
    results: [
      { stat: "Weekly", label: "newsletters send without manual edits" },
      { stat: "Hours", label: "given back to their team every week" },
    ],
    placeholder: false,
  },
];
