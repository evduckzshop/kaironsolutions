export type Service = {
  slug: string;
  name: string;
  short: string;
  icon: "workflow" | "mail" | "chat" | "app" | "globe";
  intro: string;
  whoFor: string[];
  useCases: { title: string; detail: string }[];
  outcomes: string[];
  faq: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "workflow-automation",
    name: "Workflow Automation",
    short:
      "Connect your tools and eliminate manual data entry — the busywork handles itself.",
    icon: "workflow",
    intro:
      "Most small businesses run on copy-and-paste: moving orders into spreadsheets, retyping customer details, updating three systems with the same information. Workflow automation connects the tools you already use so data moves by itself — accurately, instantly, every time.",
    whoFor: [
      "Retail and e-commerce owners juggling orders across platforms",
      "Service businesses drowning in scheduling and follow-up admin",
      "Anyone who ends the day with a pile of data entry",
    ],
    useCases: [
      {
        title: "Order-to-spreadsheet sync",
        detail:
          "New sales from your store land in your inventory sheet and accounting tool automatically — no retyping.",
      },
      {
        title: "Automatic follow-ups",
        detail:
          "When a job wraps up, the invoice, thank-you email, and review request go out on their own.",
      },
      {
        title: "Back-office handoffs",
        detail:
          "Form submissions become tasks, calendar events, and notifications for the right person — instantly.",
      },
    ],
    outcomes: [
      "Hours of admin recovered every week",
      "Fewer errors from manual retyping",
      "Nothing falls through the cracks",
    ],
    faq: [
      {
        q: "Do I need to switch to new software?",
        a: "Almost never. We connect the tools you already use — spreadsheets, email, your store platform, your calendar. The goal is less software to think about, not more.",
      },
      {
        q: "What if my process changes later?",
        a: "Automations are built to be adjusted. We document everything we build and offer support, so changes are quick — not a rebuild.",
      },
      {
        q: "How long does a typical automation take to build?",
        a: "Simple connections often take days, not months. We start with the highest-impact bottleneck and expand from there.",
      },
    ],
  },
  {
    slug: "email-marketing-automation",
    name: "Email Marketing Automation",
    short:
      "Campaigns, sequences, and list management that run themselves — so you stay in touch without living in your inbox.",
    icon: "mail",
    intro:
      "Staying in front of customers shouldn't require remembering to send emails every week. We set up email marketing that runs on autopilot — welcome sequences, win-back campaigns, and list management built on platforms like Mailchimp — tuned to sound like you, not a robot.",
    whoFor: [
      "Shops and brands that know they \"should be emailing more\"",
      "Businesses sitting on a customer list they never use",
      "Owners who start campaigns but can't keep them going",
    ],
    useCases: [
      {
        title: "Welcome sequences",
        detail:
          "New subscribers get a friendly series introducing your business — sent automatically over their first weeks.",
      },
      {
        title: "Win-back campaigns",
        detail:
          "Customers who haven't bought in a while get a nudge with something relevant — without you tracking who's gone quiet.",
      },
      {
        title: "List cleanup and segmentation",
        detail:
          "Your list stays organized by interest and activity, so the right people get the right message.",
      },
    ],
    outcomes: [
      "Consistent customer touchpoints without weekly effort",
      "More repeat purchases from your existing list",
      "A list that grows and stays healthy",
    ],
    faq: [
      {
        q: "Will the emails sound like me?",
        a: "Yes — we write them with you, in your voice. You approve everything before it goes live.",
      },
      {
        q: "I already use Mailchimp. Can you work with that?",
        a: "Absolutely. We build on what you have — Mailchimp and similar platforms are our bread and butter.",
      },
      {
        q: "How hands-off is this really?",
        a: "After setup, the sequences run themselves. We recommend a light monthly check-in to review results and adjust.",
      },
    ],
  },
  {
    slug: "ai-chatbots-agents",
    name: "AI Chatbots & Agents",
    short:
      "Customer-facing and internal assistants that answer questions instantly — day or night.",
    icon: "chat",
    intro:
      "Your customers ask the same twenty questions — opening hours, returns, availability, pricing. An AI assistant trained on your business answers them instantly and hands off to you when it matters. Internally, agents can look things up, summarize, and draft so your team moves faster.",
    whoFor: [
      "Businesses answering the same questions over and over",
      "Shops losing after-hours enquiries to silence",
      "Teams that need quick answers from their own documents",
    ],
    useCases: [
      {
        title: "Website answer assistant",
        detail:
          "A friendly chat on your site that knows your products, policies, and hours — and escalates real leads to you.",
      },
      {
        title: "After-hours coverage",
        detail:
          "Enquiries at 11pm get an instant, accurate reply instead of waiting until morning — and you get the summary.",
      },
      {
        title: "Internal knowledge assistant",
        detail:
          "Your team asks questions in plain English and gets answers from your own docs, prices, and procedures.",
      },
    ],
    outcomes: [
      "Instant answers for customers, around the clock",
      "Fewer interruptions for repetitive questions",
      "Leads captured that used to slip away",
    ],
    faq: [
      {
        q: "Will it make things up?",
        a: "We build assistants that only answer from your approved information, and say \"let me connect you with the team\" when unsure — never guessing about prices or policies.",
      },
      {
        q: "Can it hand off to a real person?",
        a: "Yes. Handoff is a core part of every build — the assistant collects the details and passes the conversation to you.",
      },
      {
        q: "Does this replace my staff?",
        a: "No — it absorbs the repetitive questions so your people can focus on the conversations that actually need a human.",
      },
    ],
  },
  {
    slug: "custom-ai-apps",
    name: "Custom AI App Development",
    short:
      "Bespoke tools built for how your business actually works — like speech-to-text inventory logging.",
    icon: "app",
    intro:
      "Sometimes off-the-shelf software doesn't fit. We build small, focused tools around your exact workflow — like a voice-powered inventory logger for resellers, or an internal dashboard that pulls your numbers into one place. Practical apps, not science projects.",
    whoFor: [
      "Businesses with a workflow no off-the-shelf tool handles",
      "Resellers and vendors logging inventory by hand",
      "Owners who want their numbers in one simple view",
    ],
    useCases: [
      {
        title: "Speech-to-text inventory logging",
        detail:
          "Describe an item out loud; get structured inventory records ready for your spreadsheet or store.",
      },
      {
        title: "Internal dashboards",
        detail:
          "Sales, stock, and tasks from scattered tools combined into one screen you check in the morning.",
      },
      {
        title: "Smart intake forms",
        detail:
          "Forms that read, categorize, and route submissions — quotes, bookings, applications — without triage time.",
      },
    ],
    outcomes: [
      "A tool shaped to your workflow, not the other way around",
      "Tasks that took minutes now take seconds",
      "One place to see what matters",
    ],
    faq: [
      {
        q: "Isn't custom software expensive?",
        a: "Big custom software is. We build small and focused — one workflow, done well — which keeps builds affordable for small businesses.",
      },
      {
        q: "Who maintains it after launch?",
        a: "We do, with simple support arrangements. You'll never be stuck with a tool nobody understands.",
      },
      {
        q: "Can it connect to my existing systems?",
        a: "Yes — connecting to your spreadsheets, store platform, or accounting tool is usually the whole point.",
      },
    ],
  },
  {
    slug: "websites-brand",
    name: "Website & Brand Building",
    short:
      "A small-business website that looks trustworthy, loads fast, and turns visitors into customers.",
    icon: "globe",
    intro:
      "Your website is the first impression most customers get. We build clean, fast, mobile-friendly sites with clear messaging — and the brand basics to match — so you look as good online as you are in person.",
    whoFor: [
      "New businesses that need a credible online presence",
      "Owners embarrassed by an outdated site",
      "Businesses whose site gets visits but no enquiries",
    ],
    useCases: [
      {
        title: "Small business websites",
        detail:
          "A modern, mobile-first site with clear services, easy contact, and the details customers actually look for.",
      },
      {
        title: "Brand starter kits",
        detail:
          "Logo, colors, and type that feel like you — consistent everywhere from your storefront to your invoices.",
      },
      {
        title: "Conversion tune-ups",
        detail:
          "Clearer messaging, faster pages, and obvious next steps for sites that look fine but don't bring in business.",
      },
    ],
    outcomes: [
      "A site you're proud to put on the business card",
      "More enquiries from the traffic you already get",
      "A consistent look across everything you print and post",
    ],
    faq: [
      {
        q: "Can I update the site myself?",
        a: "Yes — we set up simple editing for the parts you'll change (hours, prices, news) so small updates never require a developer.",
      },
      {
        q: "How long does a website take?",
        a: "A focused small-business site typically takes a few weeks from kickoff to launch, depending on how quickly content comes together.",
      },
      {
        q: "Do you handle hosting and the domain?",
        a: "We set everything up and can manage it ongoing, or hand you the keys with clear documentation — your choice.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
