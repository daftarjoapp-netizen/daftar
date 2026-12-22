// Daftar sur Cloudflare Workers.
// Remplace ce que Netlify faisait en coulisses :
//  - _redirects : /sitemap.xml (servi par Supabase), /nom-boutique/ -> /nom-boutique, et page unique (SPA) ;
//  - la fonction « apercu-boutique » : nom, description et photo de la boutique dans l'aperçu des liens
//    partagés sur WhatsApp, Facebook, Instagram…
const OLD_ORIGIN = "https://daftar-jo.netlify.app";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/sitemap.xml") {
      const cfg = await readConfig(env, url);
      if (!cfg.SU) return new Response("Introuvable", { status: 404 });
      const r = await fetch(`${cfg.SU}/functions/v1/sitemap`);
      return new Response(r.body, { status: r.status, headers: { "Content-Type": r.headers.get("content-type") || "application/xml" } });
    }

    const slash = /^\/([^/.]+)\/$/.exec(url.pathname);
    if (slash) return Response.redirect(`${url.origin}/${slash[1]}${url.search}`, 301);

    // Fichiers du site ; toute autre adresse renvoie index.html (application à page unique).
    const res = await env.ASSETS.fetch(request);
    if (!(res.headers.get("content-type") || "").includes("text/html")) return res;

    let html = (await res.text()).replaceAll(OLD_ORIGIN, url.origin);
    html = await previewTags(html, url, env);
    const h = new Headers(res.headers);
    h.delete("content-length");
    return new Response(html, { status: res.status, headers: h });
  },
};

async function readConfig(env, url) {
  try {
    const txt = await (await env.ASSETS.fetch(new URL("/config.js", url))).text();
    return {
      SU: (txt.match(/SUPABASE_URL:\s*"([^"]+)"/) || [])[1],
      KEY: (txt.match(/SUPABASE_ANON_KEY:\s*"([^"]+)"/) || [])[1],
    };
  } catch { return {}; }
}

async function previewTags(html, url, env) {
  const m = /^\/([a-z0-9-]{3,40})\/?$/i.exec(url.pathname);
  const slug = url.searchParams.get("shop") || (m && !["index", "login"].includes(m[1].toLowerCase()) ? m[1].toLowerCase() : "");
  if (!slug) return html;
  try {
    const { SU, KEY } = await readConfig(env, url);
    if (!SU || !KEY) return html;
    const r = await fetch(`${SU}/rest/v1/rpc/get_shop`, {
      method: "POST",
      headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ p_slug: slug }),
    });
    const d = await r.json();
    if (!d || !d.shop) return html;
    const sh = d.shop, prods = d.products || [];
    let title = sh.name, desc = sh.about || "اطلبي بنقرة واحدة ✨", img = sh.cover || sh.logo || "";
    const pid = url.searchParams.get("p"), p = pid && prods.find((x) => x.id === pid);
    if (p) { title = `${p.name} — ${Number(p.price)} د.أ · ${sh.name}`; desc = p.description || desc; img = p.image_url || img; }
    if (!img) { const f = prods.find((x) => x.image_url); img = f ? f.image_url : `${url.origin}/icons/og-image.jpg`; }
    const e = (s) => String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const tags = `<!--og--><meta name="description" content="${e(desc)}"><meta property="og:type" content="website"><meta property="og:site_name" content="${e(sh.name)}">
<meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(desc).slice(0, 300)}"><meta property="og:image" content="${e(img)}">
<meta property="og:url" content="${e(url.href)}"><meta name="twitter:card" content="summary_large_image"><!--/og-->`;
    return html.replace(/<!--og-->[\s\S]*?<!--\/og-->/, tags).replace(/<title>[^<]*<\/title>/, `<title>${e(sh.name)} – Daftar</title>`);
  } catch { return html; }
}
