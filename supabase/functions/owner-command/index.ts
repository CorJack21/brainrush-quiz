const siteOrigin = Deno.env.get("KINGKIT_SITE_ORIGIN") ?? "https://corjack21.github.io";
const corsHeaders = {
  "Access-Control-Allow-Origin": siteOrigin,
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json"
};

function respond(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), { status, headers: corsHeaders });
}

function requiredEnv(name: string) {
  const value = Deno.env.get(name);
  if (!value) throw new Error(`Missing required Supabase setting: ${name}`);
  return value;
}

async function authenticate(request: Request, supabaseUrl: string, anonKey: string) {
  const authorization = request.headers.get("Authorization");
  if (!authorization?.startsWith("Bearer ")) return null;

  const response = await fetch(`${supabaseUrl}/auth/v1/user`, {
    headers: {
      apikey: anonKey,
      Authorization: authorization
    }
  });
  if (!response.ok) return null;

  const user = await response.json();
  if (!user.email || !(user.email_confirmed_at || user.confirmed_at)) return null;
  return {
    email: String(user.email).trim().toLowerCase(),
    id: String(user.id)
  };
}

async function serviceRequest(
  supabaseUrl: string,
  serviceRoleKey: string,
  rpc: string,
  body: Record<string, unknown>
) {
  const response = await fetch(`${supabaseUrl}/rest/v1/rpc/${rpc}`, {
    method: "POST",
    headers: {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    const detail = await response.text();
    console.error(`Supabase RPC ${rpc} failed:`, response.status, detail);
    throw new Error("The requested owner command could not be completed.");
  }
  return response.json();
}

type ParsedCommand =
 | { type: "coins"; amount: number; target: string | null }
 | { type: "crate"; target: string }
 | { type: "free_boxes" };

function parseCommand(command: unknown): ParsedCommand | null {
  if (typeof command !== "string" || command.length > 120) return null;
  const normalized = command.trim();
  const selfGrant = normalized.match(/^give coins ([1-9]\d{0,6})$/i);
  if (selfGrant) return { type: "coins", amount: Number(selfGrant[1]), target: null };

  const targetedGrant = normalized.match(/^give coins ([1-9]\d{0,6}) to ([a-z0-9_]{3,20})$/i);
  if (targetedGrant) {
    return { type: "coins", amount: Number(targetedGrant[1]), target: targetedGrant[2].toLowerCase() };
  }

  const crateGrant = normalized.match(/^give loot box to ([a-z0-9_]{3,20})$/i);
  if (crateGrant) return { type: "crate", target: crateGrant[1].toLowerCase() };

  if (/^free loot boxes$/i.test(normalized)) return { type: "free_boxes" };
  return null;
}

Deno.serve(async request => {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders });
  }
  if (request.method !== "POST") return respond(405, { error: "Method not allowed." });

  try {
    const supabaseUrl = requiredEnv("SUPABASE_URL").replace(/\/+$/, "");
    const anonKey = requiredEnv("SUPABASE_ANON_KEY");
    const serviceRoleKey = requiredEnv("SUPABASE_SERVICE_ROLE_KEY");
    const ownerEmails = new Set(
      (Deno.env.get("KINGKIT_OWNER_EMAILS") ?? "")
        .split(",")
        .map(email => email.trim().toLowerCase())
        .filter(Boolean)
    );
    if (ownerEmails.size === 0) {
      console.error("KINGKIT_OWNER_EMAILS is not configured.");
      return respond(503, { error: "Owner tools are not configured yet." });
    }

    const user = await authenticate(request, supabaseUrl, anonKey);
    if (!user) return respond(401, { error: "Sign in with a verified email to continue." });
    const isOwner = ownerEmails.has(user.email);

    let payload: { action?: unknown; command?: unknown };
    try {
      payload = await request.json();
    } catch {
      return respond(400, { error: "Request body must be valid JSON." });
    }

    if (payload.action === "status") {
      if (!isOwner) return respond(200, { isOwner: false, ownerFreeBoxes: false });
      const settings = await fetch(
        `${supabaseUrl}/rest/v1/kingkit_settings?select=owner_free_boxes&id=eq.true`,
        { headers: { apikey: serviceRoleKey, Authorization: `Bearer ${serviceRoleKey}` } }
      );
      if (!settings.ok) throw new Error("Could not read KingKit owner settings.");
      const rows = await settings.json();
      return respond(200, { isOwner: true, ownerFreeBoxes: rows[0]?.owner_free_boxes === true });
    }
    if (payload.action !== "command") return respond(400, { error: "Unknown action." });
    if (!isOwner) return respond(403, { error: "Owner access is required." });

    const parsed = parseCommand(payload.command);
    if (!parsed) {
      return respond(400, {
        error: "Try: give coins 500, give coins 500 to username, free loot boxes, or give loot box to username."
      });
    }

    if (parsed.type === "coins") {
      let username = parsed.target;
      if (!username) {
        const profileResponse = await fetch(
          `${supabaseUrl}/rest/v1/profiles?select=username&id=eq.${encodeURIComponent(user.id)}`,
          { headers: { apikey: serviceRoleKey, Authorization: `Bearer ${serviceRoleKey}` } }
        );
        if (!profileResponse.ok) throw new Error("Could not load the owner profile.");
        const profiles = await profileResponse.json();
        username = profiles[0]?.username;
      }
      if (!username) return respond(404, { error: "No KingKit profile was found for that account." });
      const result = await serviceRequest(supabaseUrl, serviceRoleKey, "kingkit_admin_add_coins", {
        target_username: username,
        coin_amount: parsed.amount
      });
      if (!Array.isArray(result) || result.length === 0) {
        return respond(404, { error: "That KingKit username was not found or its coin balance is at the limit." });
      }
      return respond(200, {
        message: `Added ${parsed.amount.toLocaleString()} coins to ${result[0].username}.`,
        result: result[0]
      });
    }

    if (parsed.type === "crate") {
      const result = await serviceRequest(supabaseUrl, serviceRoleKey, "kingkit_admin_grant_crate", {
        target_username: parsed.target
      });
      if (!Array.isArray(result) || result.length === 0) {
        return respond(404, { error: "That KingKit username was not found or has too many crate credits." });
      }
      return respond(200, {
        message: `Added one crate credit to ${result[0].username}.`,
        result: result[0]
      });
    }

    const enabled = await serviceRequest(
      supabaseUrl,
      serviceRoleKey,
      "kingkit_admin_enable_owner_free_boxes",
      {}
    );
    if (enabled !== true) return respond(500, { error: "Could not enable free crates for verified owners." });
    return respond(200, { message: "All crates are now free for verified owner accounts." });
  } catch (error) {
    console.error("Owner command failed:", error);
    const message = error instanceof Error ? error.message : "The owner command failed.";
    return respond(500, { error: message });
  }
});
