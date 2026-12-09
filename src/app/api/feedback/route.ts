import { NextRequest, NextResponse } from "next/server";

const DEFAULT_RECIPIENT = "j.catalla@forumforthefuture.org";
const DEFAULT_FROM = "RE Compass & RE Hub Deck <onboarding@resend.dev>";

interface FeedbackPayload {
  slideIndex?: number;
  slideLabel?: string;
  cardKey?: string;
  cardTitle?: string;
  kind?: "question" | "comment";
  author?: string;
  text?: string;
  createdAt?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as FeedbackPayload;
    const text = (body.text || "").trim();
    const cardTitle = (body.cardTitle || "Presentation Card").trim();

    if (!text) {
      return NextResponse.json(
        { ok: false, error: "Comment or question text is required." },
        { status: 400 }
      );
    }

    const kindLabel = body.kind === "comment" ? "Comment" : "Question";
    const author = (body.author || "").trim() || "Anonymous";
    const slideLabel =
      body.slideLabel ||
      (typeof body.slideIndex === "number"
        ? `Slide ${body.slideIndex + 1}`
        : "Presentation");
    const timestamp = body.createdAt || new Date().toISOString();
    const recipient =
      process.env.FEEDBACK_RECIPIENT_EMAIL || DEFAULT_RECIPIENT;
    const fromEmail = process.env.FEEDBACK_FROM_EMAIL || DEFAULT_FROM;

    const subject = `[REI-PH Deck] New ${kindLabel} on ${slideLabel}: ${cardTitle}`;
    const plainText = [
      `New ${kindLabel} submitted from the RE Compass & RE Hub presentation`,
      ``,
      `Slide: ${slideLabel}`,
      `Card: ${cardTitle} (${body.cardKey || "n/a"})`,
      `Type: ${kindLabel}`,
      `From: ${author}`,
      `Submitted At: ${timestamp}`,
      ``,
      `Message:`,
      text,
    ].join("\n");

    const html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #192B41; max-width: 600px;">
        <div style="background: #192B41; color: #FFFFFF; padding: 16px 20px; border-radius: 10px 10px 0 0; border-bottom: 4px solid #72D600;">
          <div style="font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; color: #A6F04A; font-weight: 700;">
            REI Philippines &bull; Participant ${kindLabel}
          </div>
          <h2 style="margin: 6px 0 0 0; font-size: 20px;">${cardTitle}</h2>
        </div>
        <div style="background: #FDF8F0; padding: 18px 20px; border: 1px solid #E3DDD2; border-top: none; border-radius: 0 0 10px 10px;">
          <p style="margin: 0 0 8px 0; font-size: 14px;"><strong>Slide:</strong> ${slideLabel}</p>
          <p style="margin: 0 0 8px 0; font-size: 14px;"><strong>From:</strong> ${author}</p>
          <p style="margin: 0 0 14px 0; font-size: 13px; color: #5D6D7E;"><strong>Time:</strong> ${timestamp}</p>
          <div style="background: #FFFFFF; border-left: 4px solid #004FFF; padding: 14px 16px; border-radius: 6px; font-size: 15px; line-height: 1.5; white-space: pre-wrap;">${text
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")}</div>
        </div>
      </div>
    `;

    let delivered = false;
    const channels: string[] = [];

    // 1. Primary: Resend HTTP API (zero extra dependencies)
    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [recipient],
          subject,
          text: plainText,
          html,
        }),
      });

      if (resendRes.ok) {
        delivered = true;
        channels.push("resend");
      } else {
        const errText = await resendRes.text();
        console.error("Resend delivery failed:", resendRes.status, errText);
      }
    }

    // 2. Optional Webhook (e.g. Zapier, Make, Power Automate, Google Apps Script)
    const webhookUrl = process.env.FEEDBACK_WEBHOOK_URL;
    if (webhookUrl) {
      const hookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipient,
          subject,
          slideLabel,
          slideIndex: body.slideIndex,
          cardKey: body.cardKey,
          cardTitle,
          kind: body.kind || "question",
          author,
          text,
          createdAt: timestamp,
        }),
      });

      if (hookRes.ok) {
        delivered = true;
        channels.push("webhook");
      } else {
        console.error("Webhook delivery failed:", hookRes.status);
      }
    }

    // 3. Zero-config default: FormSubmit (no API key or Vercel env vars needed;
    //    sends a one-time activation link to j.catalla@forumforthefuture.org on first submission)
    if (!delivered) {
      const formSubmitRes = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            _subject: subject,
            _template: "table",
            _captcha: "false",
            Slide: slideLabel,
            Card: cardTitle,
            Type: kindLabel,
            From: author,
            Message: text,
            "Submitted At": timestamp,
          }),
        }
      );

      if (formSubmitRes.ok) {
        delivered = true;
        channels.push("formsubmit");
      } else {
        const errText = await formSubmitRes.text();
        console.error(
          "FormSubmit delivery failed:",
          formSubmitRes.status,
          errText
        );
      }
    }

    return NextResponse.json({
      ok: true,
      delivered,
      recipient,
      channels,
    });
  } catch (err) {
    console.error("Feedback API error:", err);
    return NextResponse.json(
      { ok: false, error: "Failed to process feedback." },
      { status: 500 }
    );
  }
}
