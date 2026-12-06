import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { supabase } from "@/lib/supabase";

const resend = new Resend(process.env.RESEND_API_KEY);

/* ----------------------------- */
/* Validation */
/* ----------------------------- */

const SubscriberSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
});

/* ----------------------------- */
/* Escape HTML */
/* ----------------------------- */

function escapeHtml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/* ----------------------------- */
/* Remove Control Characters */
/* ----------------------------- */

function sanitizeText(text: string) {
  return text.replace(/[\u0000-\u001F\u007F]/g, "");
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    /* ----------------------------- */
    /* Validate */
    /* ----------------------------- */

    const result = SubscriberSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          error: result.error.issues[0].message,
        },
        {
          status: 400,
        }
      );
    }

    let { email } = result.data;

    email = sanitizeText(email);

    const safeEmail = escapeHtml(email);

    /* ----------------------------- */
    /* Check Existing Subscriber */
    /* ----------------------------- */

    const { data: existing, error: findError } = await supabase
      .from("subscribers")
      .select("id")
      .eq("email", email)
      .maybeSingle();

    if (findError) {
      console.error(findError);

      return NextResponse.json(
        {
          success: false,
          error: "Database error.",
        },
        {
          status: 500,
        }
      );
    }

    /* ----------------------------- */
    /* Already Exists */
    /* ----------------------------- */

    if (existing) {
      return NextResponse.json({
        success: true,
        message: "You're already subscribed.",
      });
    }

    /* ----------------------------- */
    /* Save Subscriber */
    /* ----------------------------- */

    const { error: insertError } = await supabase
      .from("subscribers")
      .insert([
        {
          email,
          source: "newsletter",
          status: "new",
        },
      ]);

    if (insertError) {
      console.error(insertError);

      return NextResponse.json(
        {
          success: false,
          error: "Failed to subscribe.",
        },
        {
          status: 500,
        }
      );
    }

    /* ----------------------------- */
    /* Notify You */
    /* ----------------------------- */

    const notify = await resend.emails.send({
      from: "Hydrogen Labs <onboarding@resend.dev>",
      to: ["akshuvo166@gmail.com"],
      replyTo: email,
      subject: "🚀 New Newsletter Subscriber",
      html: `
      <div style="font-family:Arial,sans-serif;padding:24px;max-width:600px;margin:auto">
        <h2>🎉 New Subscriber</h2>

        <p>
          <strong>Email:</strong>
          ${safeEmail}
        </p>

      </div>
      `,
    });

    if (notify.error) {
      console.error("Notify:", notify.error);
    }

    /* ----------------------------- */
    /* Auto Reply */
    /* ----------------------------- */

    const autoReply = await resend.emails.send({
      from: "Hydrogen Labs <onboarding@resend.dev>",
      to: email,
      subject: "Welcome to Hydrogen Labs 🚀",
      html: `
      <div style="font-family:Arial,sans-serif;padding:24px;max-width:600px;margin:auto">

      <h2>Welcome 👋</h2>

      <p>
      Thank you for subscribing to the
      <strong>Hydrogen Labs Newsletter</strong>.
      </p>

      <p>
      You'll receive updates, new articles,
      offers and web development tips.
      </p>

      <div
      style="
      margin:24px 0;
      padding:18px;
      background:#f5f5f5;
      border-radius:10px;
      ">
      🚀 Thanks for joining our community.
      </div>

      <p>
      Best Regards,
      <br />
      <strong>Hydrogen Labs Team</strong>
      </p>

      </div>
      `,
    });

    if (autoReply.error) {
      console.error("Auto Reply:", autoReply.error);
    }

    return NextResponse.json({
      success: true,
      message: "Successfully subscribed.",
    });

  } catch (error) {
    console.error("API:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Something went wrong.",
      },
      {
        status: 500,
      }
    );
  }
}