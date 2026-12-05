// Shipment status-change notification
// Called by the admin dashboard after an update. Sends a styled email to the
// customer via Resend (https://resend.com) using the NOTIFICATIONS_RESEND_API_KEY secret.

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

import { createClient } from "npm:@supabase/supabase-js@2";

interface NotifyPayload {
  tracking_number: string;
  status: string;
  recipient_email: string;
  recipient_name: string;
  origin_city: string;
  dest_city: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get("Authorization") ?? "";
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "Missing authorization" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { tracking_number, status, recipient_email, recipient_name, origin_city, dest_city } =
      (await req.json()) as NotifyPayload;

    if (!tracking_number || !status || !recipient_email) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Server-side enable check — the client cannot force a send
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );
    const { data: setting } = await supabase
      .from("app_settings")
      .select("value")
      .eq("key", "notifications_enabled")
      .maybeSingle();

    if (!setting || setting.value !== "true") {
      return new Response(JSON.stringify({ sent: false, reason: "notifications_disabled" }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const apiKey = Deno.env.get("NOTIFICATIONS_RESEND_API_KEY");
    if (!apiKey) {
      return new Response(JSON.stringify({ sent: false, reason: "resend_key_not_configured" }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { data: fromSetting } = await supabase
      .from("app_settings")
      .select("value")
      .eq("key", "notifications_from")
      .maybeSingle();
    const from = fromSetting?.value ?? "Meridian Express <onboarding@resend.dev>";

    const delivered = status === "Delivered";
    const subject = delivered
      ? `Delivered: shipment ${tracking_number}`
      : `Update on shipment ${tracking_number}: ${status}`;

    const html = `
      <div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;padding:24px;">
        <div style="background:#0a1429;padding:16px 24px;border-radius:12px 12px 0 0;">
          <span style="color:#f9600f;font-weight:bold;font-size:15px;letter-spacing:1px;">MERIDIAN EXPRESS</span>
        </div>
        <div style="border:1px solid #e5e7eb;border-top:0;border-radius:0 0 12px 12px;padding:24px;">
          <h2 style="color:#0a1429;margin:0 0 8px;font-size:18px;">
            ${delivered ? "Your package was delivered" : "Your shipment status changed"}
          </h2>
          <p style="color:#4b5563;font-size:14px;line-height:1.6;">
            Hi ${recipient_name || "there"},<br/><br/>
            Shipment <strong>${tracking_number}</strong>
            ${origin_city ? `from ${origin_city} ` : ""}${dest_city ? `to ${dest_city} ` : ""}
            is now <strong>${status}</strong>.
          </p>
          <p style="color:#4b5563;font-size:14px;">
            Track it any time on the Meridian Express website using the number above.
          </p>
          <div style="margin-top:24px;padding-top:16px;border-top:1px solid #e5e7eb;color:#9ca3af;font-size:12px;">
            Questions? Reply to this email or call +1 (262) 374-5619.
          </div>
        </div>
      </div>`;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from, to: recipient_email, subject, html }),
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error("resend error", detail);
      return new Response(JSON.stringify({ sent: false, reason: "provider_error" }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ sent: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("notify error", err);
    return new Response(JSON.stringify({ sent: false, reason: "internal" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
