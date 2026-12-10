import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

const jsonResponse = (
  body: Record<string, string>,
  status: number,
  origin: string | null,
  allowedOrigins: Set<string>,
) => {
  const headers = new Headers(corsHeaders);
  headers.set("Content-Type", "application/json");
  headers.set("Vary", "Origin");
  headers.delete("Access-Control-Allow-Origin");
  if (origin && allowedOrigins.has(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
  }
  return new Response(JSON.stringify(body), { status, headers });
};

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  const allowedOrigins = new Set(
    (Deno.env.get("CONTACT_ALLOWED_ORIGINS") ?? "")
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean),
  );

  if (req.method === "OPTIONS") {
    if (origin && !allowedOrigins.has(origin)) {
      return new Response("Origin not allowed", { status: 403 });
    }
    const headers = new Headers(corsHeaders);
    headers.delete("Access-Control-Allow-Origin");
    if (origin && allowedOrigins.has(origin)) {
      headers.set("Access-Control-Allow-Origin", origin);
    }
    headers.set("Vary", "Origin");
    return new Response("ok", { headers });
  }

  if (req.method !== "POST") {
    return jsonResponse({ error: "Method not allowed." }, 405, origin, allowedOrigins);
  }
  if (origin && !allowedOrigins.has(origin)) {
    return jsonResponse({ error: "Origin not allowed." }, 403, origin, allowedOrigins);
  }

  const apiKey = Deno.env.get("RESEND_API_KEY");
  const recipient = Deno.env.get("CONTACT_EMAIL");
  const sender = Deno.env.get("CONTACT_FROM_EMAIL");
  if (!apiKey || !recipient || !sender || allowedOrigins.size === 0) {
    console.error("Contact function is missing required server configuration.");
    return jsonResponse({ error: "The contact service is temporarily unavailable." }, 503, origin, allowedOrigins);
  }

  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return jsonResponse({ error: "Invalid request body." }, 400, origin, allowedOrigins);
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return jsonResponse({ error: "Invalid request body." }, 400, origin, allowedOrigins);
  }

  const fields = payload as Record<string, unknown>;
  const name = typeof fields.name === "string" ? fields.name.trim() : "";
  const email = typeof fields.email === "string" ? fields.email.trim() : "";
  const subject = typeof fields.subject === "string"
    ? fields.subject.replace(/[\r\n]+/g, " ").trim()
    : "";
  const message = typeof fields.message === "string" ? fields.message.trim() : "";

  if (
    !name || name.length > 120 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
    !subject || subject.length > 100 ||
    !message || message.length > 500
  ) {
    return jsonResponse({ error: "Please check your name, email, topic, and message." }, 400, origin, allowedOrigins);
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: email,
        subject: `Portfolio contact: ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!response.ok) {
      console.error("Contact email provider returned status", response.status);
      return jsonResponse({ error: "Your message could not be sent right now. Please email me directly." }, 502, origin, allowedOrigins);
    }

    return jsonResponse({ ok: "Message sent." }, 200, origin, allowedOrigins);
  } catch (error) {
    console.error("Contact email delivery failed:", error instanceof Error ? error.message : "Unknown error");
    return jsonResponse({ error: "Your message could not be sent right now. Please email me directly." }, 502, origin, allowedOrigins);
  }
});
