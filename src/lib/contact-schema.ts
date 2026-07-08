import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Tell us your name").max(120),
  email: z.string().trim().email("That email doesn't look right").max(200),
  business: z.string().trim().max(200).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Give us a sentence or two so we can help")
    .max(5000),
  // Spam protection — honeypot must stay empty, form must take >3s to fill
  website: z.string().max(0).optional().or(z.literal("")),
  startedAt: z.coerce.number(),
});

export type ContactInput = z.infer<typeof contactSchema>;
