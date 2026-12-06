import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { supabase } from "@/lib/supabase";

const resend = new Resend(process.env.RESEND_API_KEY);

/* ----------------------------- */
/* Zod Validation Schema */
/* ----------------------------- */

const ContactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name is too short.")
    .max(80, "Name is too long."),

  email: z
    .string()
    .trim()
    .email("Invalid email address."),

  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(3000, "Message is too long."),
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

    const result = ContactSchema.safeParse(body);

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

    let { name, email, message } = result.data;

    /* ----------------------------- */
    /* Sanitize Plain Text */
    /* ----------------------------- */

    name = sanitizeText(name);
    email = sanitizeText(email);
    message = sanitizeText(message);

    /* ----------------------------- */
    /* Escape HTML */
    /* ----------------------------- */

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message);

    /* ----------------------------- */
    /* Save to Supabase */
    /* ----------------------------- */

    const { error: dbError } = await supabase
      .from("contacts")
      .insert([
        {
          name,
          email,
          message,
          source: "contact-form",
          status: "new",
        },
      ]);

    if (dbError) {
      console.error("Supabase:", dbError);

      return NextResponse.json(
        {
          success: false,
          error: "Failed to save message.",
        },
        {
          status: 500,
        }
      );
    }

    /* ----------------------------- */
    /* Notify Owner */
    /* ----------------------------- */

    const notify = await resend.emails.send({
      from: "Hydrogen Labs <onboarding@resend.dev>",
      to: ["akshuvo166@gmail.com"],
      replyTo: email,
      subject: `🔥 New Contact Lead from ${safeName}`,
      html: `
      <div style="font-family:Arial,sans-serif;padding:30px;max-width:600px;margin:auto">

      <h2>🚀 New Contact Message</h2>

      <table style="width:100%;border-collapse:collapse">

      <tr>
      <td><strong>Name</strong></td>
      <td>${safeName}</td>
      </tr>

      <tr>
      <td><strong>Email</strong></td>
      <td>${safeEmail}</td>
      </tr>

      </table>

      <h3 style="margin-top:25px">Message</h3>

      <div
      style="
      background:#f5f5f5;
      padding:20px;
      border-radius:10px;
      white-space:pre-wrap;
      ">
      ${safeMessage}
      </div>

      </div>
      `,
    });

    if (notify.error) {
      console.error("Notify Error:", notify.error);
    }

    /* ----------------------------- */
    /* Auto Reply */
    /* ----------------------------- */

    const autoReply = await resend.emails.send({
      from: "Hydrogen Labs <onboarding@resend.dev>",
      to: email,
      subject: "We received your message 🚀",
      html: `
      <div style="font-family:Arial,sans-serif;padding:30px;max-width:600px;margin:auto">

      <h2>Hello ${safeName} 👋</h2>

      <p>
      Thank you for contacting
      <strong>Hydrogen Labs</strong>.
      </p>

      <p>
      Your message has been received successfully.
      We'll get back to you as soon as possible.
      </p>

      <div
      style="
      margin:25px 0;
      padding:18px;
      background:#f5f5f5;
      border-radius:10px;
      ">
      ⚡ Average response time:
      <strong>Within a few hours</strong>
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
      message: "Message sent successfully.",
    });
  } catch (error) {
    console.error(error);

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