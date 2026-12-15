const json = (payload, init = {}) =>
  new Response(JSON.stringify(payload), {
    headers: {
      "content-type": "application/json; charset=utf-8"
    },
    ...init
  });

const PORTAL_INTAKE_URL = "https://portal.fluentzkidz.com/api/intake";

function wantsHtml(request) {
  return (request.headers.get("accept") ?? "").includes("text/html");
}

function done(request, status, payload, httpStatus = 200) {
  if (wantsHtml(request)) {
    const origin = new URL(request.url).origin;
    return Response.redirect(`${origin}/contact?status=${status}`, 303);
  }
  return json(payload, { status: httpStatus });
}

// Cloudflare Turnstile: stops the bot submissions that were most of the inbox.
// TURNSTILE_SECRET_KEY unset = the check is skipped (so the form keeps working
// while the keys are being set up), but nothing is auto-enrolled without it.
async function verifyTurnstile(env, token, ip) {
  if (!env.TURNSTILE_SECRET_KEY) return { ok: false, configured: false };
  if (!token) return { ok: false, configured: true };
  const body = new FormData();
  body.append("secret", env.TURNSTILE_SECRET_KEY);
  body.append("response", token);
  if (ip) body.append("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  const data = await res.json().catch(() => ({}));
  return { ok: !!data.success, configured: true };
}

// Hands a verified inquiry to the portal, which creates the family, adds the
// welcome credit and emails the parent their link. Never fails the form: if the
// portal is down, Gina still gets the inquiry and can set the family up by hand.
async function sendToPortal(env, { name, email, message }) {
  if (!env.INTAKE_SECRET) return "Portal: not sent (INTAKE_SECRET is not set) — set up this family by hand.";
  try {
    const res = await fetch(PORTAL_INTAKE_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${env.INTAKE_SECRET}`, "content-type": "application/json" },
      body: JSON.stringify({ name, email, message })
    });
    const r = await res.json().catch(() => ({}));
    if (r.existing) return `Portal: family "${r.family_name}" already exists for this email — nothing new created or sent.`;
    if (r.ok) {
      const mail = r.email?.ok ? "welcome email SENT" : `welcome email FAILED (${r.email?.error || "unknown"}) — use "Send welcome email" in the portal`;
      return `Portal: AUTO-ENROLLED — family "${r.family_name}" created, teacher assigned, $${(r.credit_cents / 100).toFixed(0)} credit added, ${mail}.`;
    }
    return `Portal: not auto-enrolled (${r.skipped || r.error || `HTTP ${res.status}`}).`;
  } catch (e) {
    return `Portal: not reached (${String(e?.message || e).slice(0, 120)}) — set up this family by hand.`;
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const formData = await request.formData();
  const name = formData.get("name")?.toString().trim() ?? "";
  const email = formData.get("email")?.toString().trim() ?? "";
  const message = formData.get("message")?.toString().trim() ?? "";

  if (!name || !email || !message) {
    return json({ error: "Missing required fields." }, { status: 400 });
  }

  if (!env.RESEND_API_KEY || !env.CONTACT_TO_EMAIL) {
    return json(
      { error: "Missing CONTACT_TO_EMAIL or RESEND_API_KEY environment variables." },
      { status: 500 }
    );
  }

  const human = await verifyTurnstile(
    env,
    formData.get("cf-turnstile-response")?.toString(),
    request.headers.get("cf-connecting-ip")
  );
  // A failed challenge is a bot: drop it quietly (no email to Gina, no family),
  // and tell a real person whose check glitched to try again.
  if (human.configured && !human.ok) {
    return done(request, "error", { error: "Verification failed. Please try again." }, 400);
  }

  try {
    const portalLine = human.ok
      ? await sendToPortal(env, { name, email, message })
      : "Portal: not auto-enrolled (Turnstile is not configured yet).";

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: "Fluentz Kidz <info@fluentzkidz.com>",
        to: [env.CONTACT_TO_EMAIL],
        reply_to: email,
        subject: `New Fluentz Kidz inquiry from ${name}`,
        text: [`Name: ${name}`, `Email: ${email}`, "", "Message:", message, "", "---", portalLine].join("\n")
      })
    });

    if (!response.ok) {
      const detail = await response.text();
      return json({ error: "Email delivery failed.", detail }, { status: 502 });
    }

    return done(request, "success", { ok: true });
  } catch {
    return done(request, "error", { error: "Unexpected server error." }, 500);
  }
}
