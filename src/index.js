export default {
  async fetch(req, env) {
    const url = new URL(req.url);

    if (url.pathname === "/upload" && req.method === "POST") {
      const apiKey = (env.ALOOZ_API_KEY || "").trim();
      if (!apiKey) {
        return new Response(JSON.stringify({ error: "ALOOZ_API_KEY secret is not set" }), {
          status: 500,
          headers: { "Content-Type": "application/json" }
        });
      }

      const targetUrl = (url.searchParams.get("target") || "https://aloozstorage.alozfam.workers.dev")
        .trim()
        .replace(/\/+$/, "");

      const headers = new Headers();
      headers.set("X-API-Key", apiKey);

      const upstreamRes = await fetch(`${targetUrl}/v1/upload`, {
        method: "POST",
        headers,
        body: req.body
      });

      const bodyText = await upstreamRes.text();
      return new Response(bodyText, {
        status: upstreamRes.status,
        headers: {
          "Content-Type": upstreamRes.headers.get("Content-Type") || "application/json"
        }
      });
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(req);
    }

    return new Response("Not found", { status: 404 });
  }
};
