import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { getGitHubPulse } from "../_shared/github.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "GET" && req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed." }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const data = await getGitHubPulse();
    return new Response(JSON.stringify(data), {
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=300, s-maxage=300, stale-while-revalidate=300",
      },
    });
  } catch (error) {
    console.error("github-stats error:", error instanceof Error ? error.message : "Unknown error");
    return new Response(JSON.stringify({ error: "GitHub data is temporarily unavailable." }), {
      status: 502,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
