import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";
import { site } from "@/lib/site";

const MIN_FILL_MS = 3000;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return NextResponse.json(
      { error: first?.message ?? "Please check the form and try again" },
      { status: 400 }
    );
  }

  const { name, email, business, message, website, startedAt } = parsed.data;

  // Spam checks: honeypot filled or form submitted inhumanly fast.
  // Return success so bots don't learn they were caught.
  if (website || Date.now() - startedAt < MIN_FILL_MS) {
    return NextResponse.json({ ok: true });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // TODO(client): set RESEND_API_KEY (CONTENT-TODO.md #10).
    // Dev fallback: log instead of failing, so the form is testable locally.
    console.log("[contact] RESEND_API_KEY not set — submission:", {
      name,
      email,
      business,
      message,
    });
    return NextResponse.json({ ok: true });
  }

  try {
    const resend = new Resend(apiKey);
    await resend.emails.send({
      // Resend's shared onboarding sender works until a domain is verified.
      from: "Kairon Website <onboarding@resend.dev>",
      to: site.contactEmail,
      replyTo: email,
      subject: `New enquiry from ${name}${business ? ` (${business})` : ""}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        business ? `Business: ${business}` : null,
        "",
        "What's eating their time:",
        message,
      ]
        .filter((line) => line !== null)
        .join("\n"),
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] send failed", err);
    return NextResponse.json(
      { error: "Something went wrong sending your message. Email us directly instead." },
      { status: 500 }
    );
  }
}
