// [PLACEHOLDER] Both case studies below are illustrative examples pending real
// client material (CONTENT-TODO.md #6). They must NOT ship to production —
// the `placeholder` flag renders a visible banner on each page.

export type CaseStudy = {
  slug: string;
  client: string;
  sector: string;
  title: string;
  summary: string;
  context: string;
  problem: string;
  built: string[];
  results: { stat: string; label: string }[];
  placeholder: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "vintage-reseller-inventory",
    client: "Example Vintage Co.",
    sector: "Resale / e-commerce",
    title: "From two hours of nightly data entry to twenty minutes",
    summary:
      "A vintage clothing reseller was hand-typing every item into spreadsheets and two marketplaces. We automated the pipeline from intake to listing.",
    context:
      "A two-person vintage clothing business listing 100+ items a week across their own store and two marketplaces. Every evening ended with manual data entry.",
    problem:
      "Each item was described three times in three places — spreadsheet, store, marketplace. Typos caused listing errors, and listing backlogs meant inventory sat unsold in bins.",
    built: [
      "Voice-based intake: describe an item once, get a structured record",
      "Automatic sync from the master sheet to both marketplaces",
      "Error checks that flag missing sizes, prices, or photos before listing",
    ],
    results: [
      { stat: "~85%", label: "less time on data entry" },
      { stat: "3×", label: "faster from intake to live listing" },
      { stat: "0", label: "double-entry errors since launch" },
    ],
    placeholder: true,
  },
  {
    slug: "service-business-followups",
    client: "Example Home Services",
    sector: "Local services",
    title: "Follow-ups that send themselves — and reviews that follow",
    summary:
      "A home services company was losing repeat business to forgotten follow-ups. We automated the entire after-job sequence.",
    context:
      "A local home services team doing 60+ jobs a month. Great work, but the office manager couldn't keep up with invoices, thank-yous, and review requests.",
    problem:
      "Follow-ups happened 'when there was time' — which meant rarely. Invoices went out late, reviews weren't requested, and quiet customers drifted to competitors.",
    built: [
      "Job-complete trigger: invoice, thank-you email, and review request sent automatically",
      "Seasonal check-in campaign for past customers",
      "A simple dashboard showing outstanding invoices at a glance",
    ],
    results: [
      { stat: "2 days", label: "faster invoice turnaround" },
      { stat: "4×", label: "more customer reviews" },
      { stat: "12 hrs", label: "office admin saved per month" },
    ],
    placeholder: true,
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
