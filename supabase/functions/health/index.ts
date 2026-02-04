import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

console.log("Health check function up and running!");

serve(async (req) => {
  return new Response(
    JSON.stringify({ ok: true, version: "0.1", timestamp: new Date().toISOString() }),
    { headers: { "Content-Type": "application/json" } },
  );
});
