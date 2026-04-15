import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    // Use Formspree endpoint — replace FORM_ID with your actual Formspree form ID
    // Sign up free at https://formspree.io and paste your form ID in .env.local:
    // FORMSPREE_FORM_ID=your_form_id
    const formspreeId = process.env.FORMSPREE_FORM_ID;

    if (!formspreeId) {
      // Dev mode: log and return success so the UI works during development
      console.log("📨 Contact form submission (no Formspree ID set):", { name, email, subject, message });
      return NextResponse.json({ success: true, dev: true });
    }

    const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ name, email, subject, message, _replyto: email }),
    });

    if (!res.ok) {
      const data = await res.json();
      return NextResponse.json({ error: data?.errors?.[0]?.message ?? "Failed to send" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
