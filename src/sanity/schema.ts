import { defineArrayMember, defineField, defineType, type SchemaTypeDefinition } from "sanity";

const result = defineType({
  name: "result",
  title: "Result",
  type: "object",
  fields: [
    defineField({
      name: "stat",
      title: "The number",
      type: "string",
      description: 'Short and punchy — e.g. "12 hrs", "4×", "~85%".',
      validation: (r) => r.required().max(12),
    }),
    defineField({
      name: "label",
      title: "What it means",
      type: "string",
      description: 'e.g. "office admin saved per month".',
      validation: (r) => r.required(),
    }),
  ],
  preview: { select: { title: "stat", subtitle: "label" } },
});

const project = defineType({
  name: "project",
  title: "Portfolio project",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Headline",
      type: "string",
      description:
        'The result, in plain English — e.g. "From two hours of nightly data entry to twenty minutes".',
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "URL",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "client",
      title: "Client name",
      type: "string",
      description: "Get written permission before publishing a real client name.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "sector",
      title: "Sector",
      type: "string",
      description: 'e.g. "Resale / e-commerce", "Local services".',
      validation: (r) => r.required(),
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
      description: "One or two sentences shown on the portfolio index and in search results.",
      validation: (r) => r.required().max(300),
    }),
    defineField({
      name: "context",
      title: "The client",
      type: "text",
      rows: 3,
      description: "Who they are and what their week looked like before.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "problem",
      title: "The problem",
      type: "text",
      rows: 3,
      description: "What was eating their time, and what it was costing them.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "built",
      title: "What we built",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      description: "One line per thing you built. Three or four is plenty.",
      validation: (r) => r.required().min(1),
    }),
    defineField({
      name: "results",
      title: "Results",
      type: "array",
      of: [defineArrayMember({ type: "result" })],
      description: "The numbers that matter. Three works best on the page.",
      validation: (r) => r.max(3),
    }),
    defineField({
      name: "coverImage",
      title: "Cover image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
          description: "Describe the image for screen readers and search engines.",
        }),
      ],
    }),
    defineField({
      name: "completedAt",
      title: "Completed",
      type: "date",
      description: "Used to order the portfolio — newest first.",
    }),
  ],
  preview: { select: { title: "title", subtitle: "client", media: "coverImage" } },
});

export const schemaTypes: SchemaTypeDefinition[] = [project, result];
