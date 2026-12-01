// Cloudflare Pages Function: POST /api/leads
// Saves a quote request from the website form into the D1 database.
// Requires a D1 binding named "DB" (Pages project → Settings → Bindings).

const MAX = { name: 120, phone: 40, business: 160, location: 120, services: 400, message: 2000, source: 80, email: 160 };

function clean(v, max) {
  return String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
}

export async function onRequestPost({ request, env }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const lead = {};
  for (const [k, max] of Object.entries(MAX)) lead[k] = clean(body[k], max);

  if (!lead.name || lead.phone.replace(/\D/g, "").length < 9) {
    return Response.json({ ok: false, error: "Name and a valid phone number are required" }, { status: 400 });
  }

  // Matches the existing silversyncai-leads "leads" table used by the CRM dashboard.
  const message = [
    lead.location && `Location: ${lead.location}`,
    lead.message,
    `Source: ${lead.source || "silversyncx.com"}`
  ].filter(Boolean).join("\n");

  try {
    await env.DB.prepare(
      `INSERT INTO leads (business_name, contact_name, phone, email, service, message, status)
       VALUES (?, ?, ?, ?, ?, ?, 'New')`
    )
      .bind(lead.business, lead.name, lead.phone, lead.email, lead.services, message)
      .run();
  } catch (e) {
    return Response.json({ ok: false, error: "Could not save lead" }, { status: 500 });
  }

  return Response.json({ ok: true });
}

export function onRequest() {
  return new Response("Method not allowed", { status: 405, headers: { Allow: "POST" } });
}
