export async function onRequestPost(context) {
  const { env } = context;
  let body;
  try {
    body = await context.request.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON." }), {
      status: 400,
      headers: { "content-type": "application/json" }
    });
  }

  const email = String(body?.email || "").trim().toLowerCase();

  if (!email || !email.includes("@")) {
    return new Response(JSON.stringify({ error: "A valid email is required." }), {
      status: 400,
      headers: { "content-type": "application/json" }
    });
  }

  const resendKey = env.RESEND_API_KEY;
  if (!resendKey) {
    return new Response(JSON.stringify({ error: "Email service not configured." }), {
      status: 500,
      headers: { "content-type": "application/json" }
    });
  }

  const resendHeaders = {
    "authorization": `Bearer ${resendKey}`,
    "content-type": "application/json"
  };

  const contactResponse = await fetch("https://api.resend.com/contacts", {
    method: "POST",
    headers: resendHeaders,
    body: JSON.stringify({
      email,
      unsubscribed: false
    })
  });

  if (!contactResponse.ok && contactResponse.status !== 409) {
    const text = await contactResponse.text();
    return new Response(JSON.stringify({ error: `Failed to subscribe: ${text}` }), {
      status: 500,
      headers: { "content-type": "application/json" }
    });
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "content-type": "application/json" }
  });
}
