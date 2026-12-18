export default {
  async fetch(req, env) {
    const url = new URL(req.url);

    if (url.pathname === "/api/wish") {
      if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });

      let body;
      try { body = await req.json(); } catch { return new Response("Bad request", { status: 400 }); }

      const wish = String(body.wish || "").trim().slice(0, 100);
      const time = new Date().toLocaleString("id-ID", { timeZone: "Asia/Jakarta" });
      const text = `🎂 Erham baru aja tiup lilin!\n\n✨ Wish: ${wish || "(tidak menulis wish)"}\n🕐 ${time} WIB`;

      const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: env.CHAT_ID, text }),
      });
      return new Response(null, { status: r.ok ? 204 : 502 });
    }

    // selain /api/wish, serahkan ke file statis (index.html, style.css, dll)
    return env.ASSETS.fetch(req);
  },
};
