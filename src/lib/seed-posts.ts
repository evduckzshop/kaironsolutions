// Seed blog drafts (spec §4.6) — served when Sanity isn't connected yet, and
// intended to be pasted into the Studio as drafts once it is. Marked as drafts;
// the UI badges them accordingly.

import type { PortableTextBlock } from "next-sanity";

let key = 0;
function block(style: "normal" | "h2", text: string): PortableTextBlock {
  key += 1;
  return {
    _type: "block",
    _key: `seed-${key}`,
    style,
    markDefs: [],
    children: [{ _type: "span", _key: `seed-span-${key}`, text, marks: [] }],
  };
}

export type SeedPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  publishedAt: string;
  draft: boolean;
  body: PortableTextBlock[];
};

export const seedPosts: SeedPost[] = [
  {
    slug: "5-tasks-to-automate-first",
    title: "5 tasks your small business should automate first",
    excerpt:
      "Not everything is worth automating. These five almost always are — and most take days, not months, to set up.",
    category: "Getting started",
    author: "Kairon Solutions",
    publishedAt: "2026-07-01",
    draft: true,
    body: [
      block(
        "normal",
        "Automation advice usually starts with tools. That's backwards. Start with the tasks — specifically, the ones you repeat weekly, that follow the same steps every time, and that don't need your judgment. Here are the five we see eat the most small-business time."
      ),
      block("h2", "1. Data entry between systems"),
      block(
        "normal",
        "If you ever type the same information into two places — orders into a spreadsheet, customer details into email lists — that's the first candidate. Connecting the two systems typically saves hours a week and removes typos entirely."
      ),
      block("h2", "2. Appointment scheduling"),
      block(
        "normal",
        "The back-and-forth of 'does Tuesday work?' costs more time than the appointment itself. A booking link with your real availability ends the ping-pong overnight."
      ),
      block("h2", "3. Post-job follow-ups"),
      block(
        "normal",
        "Invoices, thank-yous, and review requests are all things that should happen every time, automatically, the moment a job is done — not when someone remembers."
      ),
      block("h2", "4. Answering the same questions"),
      block(
        "normal",
        "Hours, returns, pricing, availability. If your inbox has the same five questions on repeat, an assistant that answers them instantly pays for itself fast."
      ),
      block("h2", "5. Inventory logging"),
      block(
        "normal",
        "For anyone selling physical items, logging inventory is the classic evening-eater. Structured intake — even voice-based — turns hours into minutes."
      ),
      block(
        "normal",
        "The pattern across all five: high frequency, low judgment. Automate those first, and you'll feel the difference in the first week."
      ),
    ],
  },
  {
    slug: "what-ai-automation-actually-costs",
    title: "What AI automation actually costs",
    excerpt:
      "Straight answers about pricing: what's cheap, what's expensive, and how to tell whether an automation will pay for itself.",
    category: "Plain answers",
    author: "Kairon Solutions",
    publishedAt: "2026-06-20",
    draft: true,
    body: [
      block(
        "normal",
        "Nobody puts prices on their websites, so let's talk honestly about ranges and what drives them."
      ),
      block("h2", "The simple math that matters"),
      block(
        "normal",
        "Take a task you do weekly. Multiply the hours it takes by what your time is worth, then by 52. That's the yearly cost of doing it by hand. Most automations we build cost less than one year of the manual version — many cost far less."
      ),
      block("h2", "What's genuinely cheap"),
      block(
        "normal",
        "Connecting tools that already talk to each other — your store to your spreadsheet, your forms to your calendar. Setup is usually measured in days, and running costs are often under what you spend on coffee for the office."
      ),
      block("h2", "What costs more"),
      block(
        "normal",
        "Custom apps and assistants trained on your business knowledge take longer to build and test. They're worth it when the task is central to your business — not for edge cases."
      ),
      block("h2", "The honest rule"),
      block(
        "normal",
        "If an automation won't clearly pay for itself within months, we'll tell you not to build it. Sometimes the right answer is a better spreadsheet — and saying so is how we'd rather earn your trust."
      ),
    ],
  },
  {
    slug: "do-you-need-a-chatbot",
    title: "Do you need a chatbot? An honest checklist",
    excerpt:
      "Chatbots are oversold and underexplained. Five questions to tell whether one would actually help your business.",
    category: "Plain answers",
    author: "Kairon Solutions",
    publishedAt: "2026-06-05",
    draft: true,
    body: [
      block(
        "normal",
        "The honest answer for plenty of businesses is no. Here's how to tell which side you're on — five questions, no jargon."
      ),
      block("h2", "1. Do you answer the same questions repeatedly?"),
      block(
        "normal",
        "Count this week's messages. If most are variations of the same handful of questions, a bot can handle those instantly — and that's the single strongest signal."
      ),
      block("h2", "2. Do enquiries arrive after hours?"),
      block(
        "normal",
        "A customer messaging at 10pm has usually moved on by morning. If your enquiries come outside business hours, instant replies capture leads you're currently losing."
      ),
      block("h2", "3. Are answers factual or judgment calls?"),
      block(
        "normal",
        "Bots are great at 'what are your hours?' and terrible at 'what would you recommend for my situation?' If most questions need judgment, keep a human in the loop."
      ),
      block("h2", "4. Do you have the answers written anywhere?"),
      block(
        "normal",
        "An assistant is only as good as what you teach it. If your policies live in your head, that's the first fix — and we help with it."
      ),
      block("h2", "5. Will you check in on it?"),
      block(
        "normal",
        "A good bot needs an occasional review of what it's being asked and where it hands off. Ten minutes a week keeps it sharp."
      ),
      block(
        "normal",
        "Three or more yeses? A chatbot will probably pay for itself. Fewer? Save the money — and we'll happily tell you the same on a call."
      ),
    ],
  },
];
