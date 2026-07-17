// ../../mnt/user-data/outputs/worker.ts
var TTL_LANGS = 7 * 24 * 3600;
var TTL_LINKS = 24 * 3600;
var BGRefreshThreshold = 4 * 3600;
var LOCALE = "en-US";
var ORG_ID = "y6jn8c31";
var PROFILE_ID = "606624d44113";
var INST_ID = "560dc9f3-1aa5-4a2f-b63c-9e18f8d0e175";
var UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";
var BH = {
  "User-Agent": UA,
  "Accept": "text/html,application/xhtml+xml,*/*;q=0.8",
  "Accept-Language": "en-US,en;q=0.9",
  "DNT": "1",
  "Connection": "keep-alive",
  "Upgrade-Insecure-Requests": "1",
  "Sec-Fetch-Dest": "document",
  "Sec-Fetch-Mode": "navigate",
  "Sec-Fetch-Site": "none",
  "Sec-Fetch-User": "?1",
  "Sec-CH-UA": '"Chromium";v="124", "Google Chrome";v="124"',
  "Sec-CH-UA-Mobile": "?0",
  "Sec-CH-UA-Platform": '"Windows"'
};
var AH = {
  "User-Agent": UA,
  "Accept": "application/json, text/plain, */*",
  "Accept-Language": "en-US,en;q=0.9",
  "DNT": "1",
  "Connection": "keep-alive",
  "Sec-Fetch-Dest": "empty",
  "Sec-Fetch-Mode": "cors",
  "Sec-Fetch-Site": "same-origin",
  "X-Requested-With": "XMLHttpRequest"
};
var WIN_VERSIONS = [
  {
    name: "Windows 11",
    dl_page: "https://www.microsoft.com/software-download/windows11",
    releases: [
      {
        label: "25H2 v2 (Build 26200.8037 \u2014 2026.03)",
        editions: [
          { name: "Windows 11 Home/Pro/Edu", ids: [3321, 3324] }
        ]
      }
    ]
  },
  {
    name: "Windows 10",
    dl_page: "https://www.microsoft.com/software-download/windows10ISO",
    releases: [
      {
        label: "22H2 v1 (Build 19045.2965 \u2014 2023.05)",
        editions: [
          { name: "Windows 10 Home/Pro/Edu", ids: [2618] }
        ]
      }
    ]
  }
];
var STATIC = {
  server: {
    label: "\u{1F5A5} Windows Server (Eval)",
    items: [
      { name: "Windows Server 2025 Eval (RU)", url: "https://software-static.download.prss.microsoft.com/dbazure/888969d5-f34g-4e03-ac9d-1f9786c66749/26100.1742.240906-0331.ge_release_svc_refresh_SERVER_EVAL_x64FRE_ru-ru.iso" },
      { name: "Windows Server 2022 Eval (RU)", url: "https://software-static.download.prss.microsoft.com/sg/download/888969d5-f34g-4e03-ac9d-1f9786c66749/SERVER_EVAL_x64FRE_ru-ru.iso" },
      { name: "Windows Server 2019 Eval (RU)", url: "https://software-download.microsoft.com/download/pr/17763.737.190906-2324.rs5_release_svc_refresh_SERVER_EVAL_x64FRE_ru-ru_1.iso" },
      { name: "Windows Server 2016 Eval (RU)", url: "https://download.microsoft.com/download/0/D/4/0D41501C-EEBC-4481-8A37-14A56A64BFDA/14393.0.161119-1705.RS1_REFRESH_SERVER_EVAL_X64FRE_RU-RU.ISO" }
    ]
  },
  office: {
    label: "\u{1F4BC} Microsoft Office (\u043F\u0430\u043A\u0435\u0442\u044B, RU)",
    items: [
      { name: "Office 365 Home Premium", url: "https://officecdn.microsoft.com/db/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/ru-RU/O365HomePremRetail.img" },
      { name: "Office 365 Business", url: "https://officecdn.microsoft.com/db/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/ru-RU/O365BusinessRetail.img" },
      { name: "Office 365 ProPlus", url: "https://officecdn.microsoft.com/db/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/ru-RU/O365ProPlusRetail.img" },
      { name: "Office 2024 Home", url: "https://officecdn.microsoft.com/pr/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/ru-RU/Home2024Retail.img" },
      { name: "Office 2024 Home & Business", url: "https://officecdn.microsoft.com/db/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/ru-RU/HomeBusiness2024Retail.img" },
      { name: "Office 2024 ProPlus", url: "https://officecdn.microsoft.com/db/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/ru-RU/ProPlus2024Retail.img" },
      { name: "Office 2021 Home & Student", url: "https://officecdn.microsoft.com/db/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/ru-RU/HomeStudent2021Retail.img" },
      { name: "Office 2021 Home & Business", url: "https://officecdn.microsoft.com/db/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/ru-RU/HomeBusiness2021Retail.img" },
      { name: "Office 2021 Professional", url: "https://officecdn.microsoft.com/db/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/ru-RU/Professional2021Retail.img" },
      { name: "Office 2021 ProPlus", url: "https://officecdn.microsoft.com/db/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/ru-RU/ProPlus2021Retail.img" },
      { name: "Office 2019 Home & Student", url: "https://officecdn.microsoft.com/pr/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/ru-RU/HomeStudent2019Retail.img" },
      { name: "Office 2019 Home & Business", url: "https://officecdn.microsoft.com/pr/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/ru-RU/HomeBusiness2019Retail.img" },
      { name: "Office 2019 Professional", url: "https://officecdn.microsoft.com/pr/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/ru-RU/Professional2019Retail.img" },
      { name: "Office 2019 ProPlus", url: "https://officecdn.microsoft.com/pr/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/ru-RU/ProPlus2019Retail.img" },
      { name: "Office 2016 Home & Student", url: "https://officecdn.microsoft.com/db/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/ru-RU/HomeStudentRetail.img" },
      { name: "Office 2016 Home & Business", url: "https://officecdn.microsoft.com/db/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/ru-RU/HomeBusinessRetail.img" },
      { name: "Office 2016 Professional", url: "https://officecdn.microsoft.com/db/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/ru-RU/ProfessionalRetail.img" },
      { name: "Office 2016 ProPlus", url: "https://officecdn.microsoft.com/db/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/ru-RU/ProPlusRetail.img" }
    ]
  },
  office_apps: {
    label: "\u{1F4C4} Word / Excel \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E (RU)",
    items: [
      { name: "Word 2021", url: "https://officecdn.microsoft.com/db/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/ru-RU/Word2021Retail.img" },
      { name: "Word 2019", url: "https://officecdn.microsoft.com/db/492350F6-3A01-4F97-B9C0-C7C6DDF67D60/media/ru-RU/Word2019Retail.img" },
      { name: "Word 2013", url: "https://officecdn.microsoft.com/pr/39168D7E-077B-48E7-872C-B232C3E72675/media/ru-RU/WordRetail.img" },
      { name: "Excel 2021", url: "https://officecdn.microsoft.com/db/492350f6-3a01-4f97-b9c0-c7c6ddf67d60/media/ru-RU/Excel2021Retail.img" },
      { name: "Excel 2019", url: "https://officecdn.microsoft.com/db/492350F6-3A01-4F97-B9C0-C7C6DDF67D60/media/ru-RU/Excel2019Retail.img" },
      { name: "Excel 2013", url: "https://officecdn.microsoft.com/pr/39168D7E-077B-48E7-872C-B232C3E72675/media/ru-RU/ExcelRetail.img" }
    ]
  },
  mct: {
    label: "\u{1F6E0} Media Creation Tool",
    items: [
      { name: "MCT Windows 11 25H2", url: "https://download.microsoft.com/download/4e211187-7e51-429a-a93f-5bf9a77ad77e/MediaCreationTool.exe" },
      { name: "MCT Windows 11 24H2", url: "https://software-static.download.prss.microsoft.com/dbazure/888969d5-f34g-4e03-ac9d-1f9786c66749/mediacreationtool.exe" },
      { name: "MCT Windows 11 23H2", url: "https://download.microsoft.com/download/e/c/d/ecd532eb-bed0-465a-9b7a-330066bec3ce/MediaCreationTool_Win11_23H2.exe" },
      { name: "MCT Windows 11 22H2", url: "https://software-static.download.prss.microsoft.com/dbazure/988969d5-f34g-4e03-ac9d-1f9786c66749/mediacreationtool.exe" },
      { name: "MCT Windows 11 21H2", url: "https://software-download.microsoft.com/download/pr/888969d5-f34g-4e03-ac9d-1f9786c69161/MediaCreationToolW11.exe" },
      { name: "MCT Windows 10 22H2", url: "https://download.microsoft.com/download/9/e/a/9eac306f-d134-4609-9c58-35d1638c2363/MediaCreationTool_22H2.exe" },
      { name: "MCT Windows 10 21H2", url: "https://download.microsoft.com/download/b/0/5/b053c6bc-fc07-4785-a66a-63c5aeb715a9/MediaCreationTool21H2.exe" },
      { name: "MCT Windows 10 21H1", url: "https://download.microsoft.com/download/d/5/2/d528a4e0-03f3-452d-a98e-3e479226d166/MediaCreationTool21H1.exe" },
      { name: "MCT Windows 10 20H2", url: "https://download.microsoft.com/download/4/c/c/4cc6c15c-75a5-4d1b-a3fe-140a5e09c9ff/MediaCreationTool20H2.exe" },
      { name: "MCT Windows 10 2004", url: "https://software-download.microsoft.com/download/pr/8d71966f-05fd-4d64-900b-f49135257fa5/MediaCreationTool2004.exe" },
      { name: "MCT Windows 10 1909", url: "https://download.microsoft.com/download/c/0/b/c0b2b254-54f1-42de-bfe5-82effe499ee0/MediaCreationTool1909.exe" },
      { name: "MCT Windows 10 1903", url: "https://download.microsoft.com/download/9/8/8/9886d5ac-8d7c-4570-a3af-e887ce89cf65/MediaCreationTool1903.exe" },
      { name: "MCT Windows 10 1809", url: "https://software-download.microsoft.com/download/pr/MediaCreationTool1809.exe" },
      { name: "MCT Windows 10 1803", url: "https://software-download.microsoft.com/download/pr/MediaCreationTool1803.exe" }
    ]
  }
};
async function kvGet(kv, key, ttl) {
  const raw = await kv.get(key);
  if (!raw) return null;
  try {
    const entry = JSON.parse(raw);
    if (Math.floor(Date.now() / 1e3) - entry.created_at > ttl) return null;
    return { data: entry.data, created_at: entry.created_at };
  } catch {
    return null;
  }
}
async function kvSet(kv, key, value, ttl) {
  const entry = { data: value, created_at: Math.floor(Date.now() / 1e3) };
  await kv.put(key, JSON.stringify(entry), { expirationTtl: ttl });
}
async function kvSaveUrl(kv, chatId, url) {
  await kv.put(`url:${chatId}`, url, { expirationTtl: 3600 });
}
var CookieJar = class {
  cookies = /* @__PURE__ */ new Map();
  collect(response) {
    this.collectRaw(response.headers.get("set-cookie"));
  }
  collectRaw(raw) {
    if (!raw) return;
    for (const entry of raw.split(/,\s*(?=[A-Za-z_][^=]+=)/)) {
      const pair = entry.split(";")[0].trim();
      const eq = pair.indexOf("=");
      if (eq > 0) {
        const name = pair.slice(0, eq).trim();
        const val = pair.slice(eq + 1).trim();
        if (name) this.cookies.set(name, val);
      }
    }
  }
  header() {
    return Array.from(this.cookies.entries()).map(([k, v]) => `${k}=${v}`).join("; ");
  }
  has() {
    return this.cookies.size > 0;
  }
};
async function doFetch(url, init, viaProxy, env) {
  if (!viaProxy || !env.DENO_PROXY_URL) {
    const r = await fetch(url, {
      method: init.method || "GET",
      headers: init.headers,
      redirect: init.redirect || "follow",
      signal: AbortSignal.timeout(15e3)
    });
    const text = await r.text().catch(() => "");
    return { status: r.status, location: r.headers.get("location"), setCookie: r.headers.get("set-cookie"), text };
  }
  const resp = await fetch(env.DENO_PROXY_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Proxy-Secret": env.DENO_PROXY_SECRET || "" },
    body: JSON.stringify({ url, method: init.method || "GET", headers: init.headers || {}, redirect: init.redirect || "follow" }),
    signal: AbortSignal.timeout(2e4)
  });
  if (!resp.ok) throw new Error(`PROXY_HTTP_${resp.status}`);
  const data = await resp.json();
  if (data.error) throw new Error(`PROXY_ERROR: ${data.error}`);
  return { status: data.status, location: data.location, setCookie: data.setCookie, text: data.body };
}
async function shouldSkipDirect(kv) {
  return await kv.get("proxy_required") === "1";
}
async function markProxyRequired(kv) {
  await kv.put("proxy_required", "1", { expirationTtl: 600 });
}
async function preVisit(url, jar, viaProxy, env) {
  try {
    const h = { ...BH };
    if (jar.has()) h["Cookie"] = jar.header();
    const r = await doFetch(url, { headers: h, redirect: "follow" }, viaProxy, env);
    jar.collectRaw(r.setCookie);
  } catch {
  }
}
async function whitelist(sid, jar, viaProxy, env) {
  const h = { ...BH, "Sec-Fetch-Site": "cross-site" };
  if (jar.has()) h["Cookie"] = jar.header();
  try {
    const r = await doFetch(
      `https://vlscppe.microsoft.com/tags?org_id=${ORG_ID}&session_id=${sid}`,
      { headers: h, redirect: "manual" },
      viaProxy,
      env
    );
    jar.collectRaw(r.setCookie);
  } catch {
  }
}
async function ovdf(sid, jar, viaProxy, env) {
  const h1 = { ...BH, "Referer": "https://www.microsoft.com/", "Sec-Fetch-Site": "cross-site" };
  if (jar.has()) h1["Cookie"] = jar.header();
  const mdtUrl = `https://ov-df.microsoft.com/mdt.js?instanceId=${INST_ID}&PageId=si&session_id=${sid}`;
  let w = "", rticks = "";
  const r1 = await doFetch(mdtUrl, { headers: h1, redirect: "manual" }, viaProxy, env).catch(() => null);
  if (r1) {
    jar.collectRaw(r1.setCookie);
    const loc = r1.location || "";
    if (loc) {
      const wm = loc.match(/[?&]w=([A-Fa-f0-9]+)/i);
      const rm = loc.match(/[?&]rticks=(\d+)/i);
      if (wm) w = wm[1].toUpperCase();
      if (rm) rticks = rm[1];
    }
    if (!w) {
      const txt = r1.text || "";
      const wm = txt.match(/[?&]w=([A-Fa-f0-9]+)/i);
      const rm = txt.match(/rticks\s*=\s*["'\+]*(\d+)/i);
      if (wm) w = wm[1].toUpperCase();
      if (rm) rticks = rm[1];
    }
  }
  if (!w || !rticks) {
    const r2 = await doFetch(mdtUrl, { headers: h1, redirect: "follow" }, viaProxy, env).catch(() => null);
    if (r2) {
      jar.collectRaw(r2.setCookie);
      const txt = r2.text || "";
      const urlM = txt.match(/\burl\s*:\s*['"]([^'"]+)['"]/);
      if (urlM) {
        const replyUrl2 = urlM[1] + `&mdt=${Date.now()}`;
        const h22 = { ...BH, "Referer": "https://www.microsoft.com/", "Sec-Fetch-Site": "cross-site" };
        if (jar.has()) h22["Cookie"] = jar.header();
        const r32 = await doFetch(replyUrl2, { headers: h22, redirect: "manual" }, viaProxy, env).catch(() => null);
        if (r32) jar.collectRaw(r32.setCookie);
        return;
      }
      const wm = txt.match(/[?&]w=([A-Fa-f0-9]+)/i);
      const rm = txt.match(/rticks\s*=\s*["'\+]*(\d+)/i);
      if (wm) w = wm[1].toUpperCase();
      if (rm) rticks = rm[1];
    }
  }
  if (!w || !rticks) return;
  const replyUrl = `https://ov-df.microsoft.com/?session_id=${sid}&CustomerId=${INST_ID}&PageId=si&w=${w}&mdt=${Date.now()}&rticks=${rticks}`;
  const h2 = { ...BH, "Referer": "https://www.microsoft.com/", "Sec-Fetch-Site": "cross-site" };
  if (jar.has()) h2["Cookie"] = jar.header();
  const r3 = await doFetch(replyUrl, { headers: h2, redirect: "manual" }, viaProxy, env).catch(() => null);
  if (r3) jar.collectRaw(r3.setCookie);
}
function isSentinelBlock(text) {
  const t = text.toLowerCase();
  return t.includes("715-123130") || t.includes("sentinel");
}
function parseApiResp(body) {
  if (isSentinelBlock(body)) throw new Error("BLOCKED_715");
  if (!body || body.trim().length === 0) throw new Error("EMPTY_RESPONSE");
  const t = body.trim();
  if (t.startsWith("<")) throw new Error(`HTML_RESPONSE: ${body.replace(/<[^>]+>/g, " ").trim().slice(0, 200)}`);
  try {
    const p = JSON.parse(body);
    if (typeof p === "object" && p !== null) return p;
  } catch {
  }
  throw new Error(`\u041D\u0435\u043E\u0436\u0438\u0434\u0430\u043D\u043D\u044B\u0439 \u043E\u0442\u0432\u0435\u0442 (${body.length}\u0431): ${body.slice(0, 120)}`);
}
async function fetchLanguagesImpl(vi, editionIds, viaProxy, env) {
  const referer = WIN_VERSIONS[vi].dl_page;
  const langs = {};
  const jar = new CookieJar();
  await preVisit(referer, jar, viaProxy, env);
  await new Promise((r) => setTimeout(r, 1e3 + Math.random() * 1e3));
  for (let si = 0; si < editionIds.length; si++) {
    const sid = crypto.randomUUID();
    await whitelist(sid, jar, viaProxy, env);
    await ovdf(sid, jar, viaProxy, env);
    const apiUrl = `https://www.microsoft.com/software-download-connector/api/getskuinformationbyproductedition?profile=${PROFILE_ID}&productEditionId=${editionIds[si]}&SKU=undefined&friendlyFileName=undefined&Locale=${LOCALE}&sessionID=${sid}`;
    const reqH = { ...AH, "Referer": referer, "Origin": "https://www.microsoft.com" };
    if (jar.has()) reqH["Cookie"] = jar.header();
    let data = null;
    let lastErr = "";
    for (let attempt = 0; attempt < 2; attempt++) {
      if (attempt > 0) await new Promise((r) => setTimeout(r, 2e3));
      try {
        const resp = await doFetch(apiUrl, { headers: reqH }, viaProxy, env);
        data = parseApiResp(resp.text);
        const errs = data["Errors"];
        if (errs?.length) {
          const val = String(errs[0]["Value"] || "");
          if (Number(errs[0]["Type"]) === 9 || isSentinelBlock(val)) throw new Error("BLOCKED_715");
          lastErr = val || "API error";
          data = null;
          continue;
        }
        break;
      } catch (e) {
        const msg = String(e);
        if (msg.includes("BLOCKED_715")) throw new Error("BLOCKED_715");
        lastErr = msg;
        data = null;
      }
    }
    if (!data) throw new Error(lastErr || "API error");
    const skus = data["Skus"] || [];
    if (!skus.length) throw new Error("EMPTY_SKU");
    for (const sku of skus) {
      const lg = String(sku["Language"]);
      if (!langs[lg]) langs[lg] = { display: String(sku["LocalizedLanguage"]), data: [] };
      langs[lg].data.push({ session_id: sid, sku_id: String(sku["Id"]) });
    }
    if (si < editionIds.length - 1) await new Promise((r) => setTimeout(r, 500 + Math.random() * 500));
  }
  const result = Object.entries(langs).map(([k, v]) => ({ display: v.display, name: k, data: v.data }));
  if (!result.length) throw new Error("EMPTY_LANGUAGES");
  return result;
}
async function fetchLanguages(kv, vi, editionIds, env) {
  const ck = `lang:v2:${vi}:${editionIds.join(",")}`;
  const cached = await kvGet(kv, ck, TTL_LANGS);
  if (cached) return cached.data;
  const skipDirect = await shouldSkipDirect(kv);
  let result;
  if (skipDirect && env.DENO_PROXY_URL) {
    result = await fetchLanguagesImpl(vi, editionIds, true, env);
  } else {
    try {
      result = await fetchLanguagesImpl(vi, editionIds, false, env);
    } catch (e) {
      if (String(e).includes("BLOCKED_715") && env.DENO_PROXY_URL) {
        console.error("[PROXY] Sentinel-\u0431\u043B\u043E\u043A \u043D\u0430 \u043F\u0440\u044F\u043C\u043E\u043C \u0437\u0430\u043F\u0440\u043E\u0441\u0435 \u044F\u0437\u044B\u043A\u043E\u0432, \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u044E\u0441\u044C \u043D\u0430 Deno...");
        await markProxyRequired(kv);
        result = await fetchLanguagesImpl(vi, editionIds, true, env);
      } else {
        throw e;
      }
    }
  }
  await kvSet(kv, ck, result, TTL_LANGS);
  return result;
}
async function fetchLinks(kv, vi, ri, ei, lang, ctx, env) {
  const ck = `link:${vi}:${ri}:${lang.name}`;
  const cached = await kvGet(kv, ck, TTL_LINKS);
  if (cached) {
    const age = Math.floor(Date.now() / 1e3) - cached.created_at;
    if (ctx && age > TTL_LINKS - BGRefreshThreshold) {
      const editionIds2 = WIN_VERSIONS[vi].releases[ri].editions[ei].ids;
      ctx.waitUntil(fetchLinksFromMS(kv, vi, editionIds2, lang, ck, env));
    }
    return cached.data;
  }
  const editionIds = WIN_VERSIONS[vi].releases[ri].editions[ei].ids;
  return fetchLinksFromMS(kv, vi, editionIds, lang, ck, env);
}
async function fetchLinksFromMSImpl(vi, editionIds, lang, viaProxy, env) {
  const referer = WIN_VERSIONS[vi].dl_page;
  const archMap = { 0: "x86", 1: "x64", 2: "ARM64" };
  const links = [];
  let lastErr = "";
  for (let ei = 0; ei < editionIds.length; ei++) {
    const eid = editionIds[ei];
    const jar = new CookieJar();
    await preVisit(referer, jar, viaProxy, env);
    const sid = crypto.randomUUID();
    await whitelist(sid, jar, viaProxy, env);
    await ovdf(sid, jar, viaProxy, env);
    const apiH = { ...AH, "Referer": referer, "Origin": "https://www.microsoft.com" };
    if (jar.has()) apiH["Cookie"] = jar.header();
    console.error(`[SKU] eid=${eid} sid=${sid} proxy=${viaProxy}`);
    const skuUrl = `https://www.microsoft.com/software-download-connector/api/getskuinformationbyproductedition?profile=${PROFILE_ID}&productEditionId=${eid}&SKU=undefined&friendlyFileName=undefined&Locale=${LOCALE}&sessionID=${sid}`;
    let skuId = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      if (attempt > 0) await new Promise((r) => setTimeout(r, 2e3));
      try {
        const r = await doFetch(skuUrl, { headers: apiH }, viaProxy, env);
        const data = parseApiResp(r.text);
        const errs = data["Errors"];
        if (errs?.length) {
          const val = String(errs[0]["Value"] || "");
          if (Number(errs[0]["Type"]) === 9 || isSentinelBlock(val)) throw new Error("BLOCKED_715");
          lastErr = val || "SKU error";
          continue;
        }
        const skus = data["Skus"] || [];
        const target = skus.find((s) => String(s["Language"]).toLowerCase() === lang.name.toLowerCase()) || skus[0];
        if (target) {
          skuId = String(target["Id"]);
          break;
        }
        lastErr = `SKU \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D \u0434\u043B\u044F ${lang.name}`;
      } catch (e) {
        const msg = String(e);
        if (msg.includes("BLOCKED_715")) throw new Error("BLOCKED_715");
        lastErr = msg;
      }
    }
    if (!skuId) {
      console.error(`[SKU] skip eid=${eid}: ${lastErr}`);
      continue;
    }
    if (jar.has()) apiH["Cookie"] = jar.header();
    console.error(`[DL] skuId=${skuId} sid=${sid} proxy=${viaProxy}`);
    const dlUrl = `https://www.microsoft.com/software-download-connector/api/GetProductDownloadLinksBySku?profile=${PROFILE_ID}&productEditionId=undefined&SKU=${skuId}&friendlyFileName=undefined&Locale=${LOCALE}&sessionID=${sid}`;
    for (let attempt = 0; attempt < 2; attempt++) {
      if (attempt > 0) await new Promise((r) => setTimeout(r, 2e3));
      try {
        const r = await doFetch(dlUrl, { headers: apiH }, viaProxy, env);
        console.error(`[DL] status=${r.status} preview=${r.text.slice(0, 300)}`);
        const data = parseApiResp(r.text);
        const errs = data["Errors"];
        if (errs?.length) {
          const val = String(errs[0]["Value"] || "");
          if (Number(errs[0]["Type"]) === 9 || isSentinelBlock(val)) throw new Error("BLOCKED_715");
          lastErr = val || "unknown";
          continue;
        }
        for (const opt of data["ProductDownloadOptions"] || []) {
          const arch = archMap[Number(opt["DownloadType"])] || "?";
          if (!links.find((l) => l.arch === arch)) links.push({ arch, url: String(opt["Uri"]) });
        }
        break;
      } catch (e) {
        const msg = String(e);
        if (msg.includes("BLOCKED_715")) throw new Error("BLOCKED_715");
        lastErr = msg;
      }
    }
    if (ei < editionIds.length - 1) await new Promise((r) => setTimeout(r, 600 + Math.random() * 600));
  }
  if (!links.length) throw new Error(lastErr || "EMPTY_LINKS");
  links.sort((a, b2) => ["x64", "x86", "ARM64"].indexOf(a.arch) - ["x64", "x86", "ARM64"].indexOf(b2.arch));
  return links;
}
async function fetchLinksFromMS(kv, vi, editionIds, lang, ck, env) {
  const skipDirect = await shouldSkipDirect(kv);
  let links;
  if (skipDirect && env.DENO_PROXY_URL) {
    links = await fetchLinksFromMSImpl(vi, editionIds, lang, true, env);
  } else {
    try {
      links = await fetchLinksFromMSImpl(vi, editionIds, lang, false, env);
    } catch (e) {
      if (String(e).includes("BLOCKED_715") && env.DENO_PROXY_URL) {
        console.error("[PROXY] Sentinel-\u0431\u043B\u043E\u043A \u043D\u0430 \u043F\u0440\u044F\u043C\u043E\u043C \u0437\u0430\u043F\u0440\u043E\u0441\u0435 \u0441\u0441\u044B\u043B\u043E\u043A, \u043F\u0435\u0440\u0435\u043A\u043B\u044E\u0447\u0430\u044E\u0441\u044C \u043D\u0430 Deno...");
        await markProxyRequired(kv);
        links = await fetchLinksFromMSImpl(vi, editionIds, lang, true, env);
      } else {
        throw e;
      }
    }
  }
  const result = { links, created_at: Math.floor(Date.now() / 1e3) };
  await kvSet(kv, ck, result, TTL_LINKS);
  return result;
}
function expiryText(createdAt) {
  const rem = Math.floor(createdAt + TTL_LINKS - Date.now() / 1e3);
  if (rem <= 0) return "\u23F0 \u0421\u0441\u044B\u043B\u043A\u0430 \u0438\u0441\u0442\u0435\u043A\u043B\u0430";
  const h = Math.floor(rem / 3600), m = Math.floor(rem % 3600 / 60);
  return h > 0 ? `\u23F3 \u0418\u0441\u0442\u0435\u043A\u0430\u0435\u0442 \u0447\u0435\u0440\u0435\u0437 ${h}\u0447 ${m}\u043C` : `\u23F3 \u0418\u0441\u0442\u0435\u043A\u0430\u0435\u0442 \u0447\u0435\u0440\u0435\u0437 ${m}\u043C`;
}
function errMsg(e, vi) {
  const dp = WIN_VERSIONS[vi]?.dl_page || "";
  const ref = dp ? `

\u{1F310} <a href="${dp}">\u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0432\u0440\u0443\u0447\u043D\u0443\u044E</a>` : "";
  if (e.includes("BLOCKED_715"))
    return `\u26D4 <b>Microsoft \u0437\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043B \u044D\u0442\u043E\u0442 IP (Sentinel/715-123130)</b>

\u042D\u0442\u043E IP-\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0430 \u043D\u0430 \u0441\u0442\u043E\u0440\u043E\u043D\u0435 Microsoft, \u0430 \u043D\u0435 \u043E\u0448\u0438\u0431\u043A\u0430 \u0431\u043E\u0442\u0430. \u041F\u043E\u0434\u043E\u0436\u0434\u0438\u0442\u0435 1\u20132 \u0447\u0430\u0441\u0430 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0441\u043D\u043E\u0432\u0430, \u0438\u043B\u0438 \u0441\u043A\u0430\u0447\u0430\u0439\u0442\u0435 \u0432\u0440\u0443\u0447\u043D\u0443\u044E.${ref}`;
  if (e.includes("SKU_LOCALE") || e.includes("SKU ID"))
    return `\u26A0\uFE0F <b>\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u0435\u0441\u0441\u0438\u0438</b>

\u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0447\u0435\u0440\u0435\u0437 60 \u0441\u0435\u043A\u0443\u043D\u0434.${ref}`;
  if (e.includes("EMPTY"))
    return `\u26A0\uFE0F <b>Microsoft \u0432\u0435\u0440\u043D\u0443\u043B \u043F\u0443\u0441\u0442\u043E\u0439 \u043E\u0442\u0432\u0435\u0442.</b>
\u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0447\u0435\u0440\u0435\u0437 \u043C\u0438\u043D\u0443\u0442\u0443.${ref}`;
  return `\u274C <b>\u041E\u0448\u0438\u0431\u043A\u0430:</b>
<code>${e.slice(0, 300)}</code>${ref}`;
}
async function tg(token, method, body) {
  await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
}
var edit = (token, chatId, msgId, text, kb) => tg(token, "editMessageText", { chat_id: chatId, message_id: msgId, text, parse_mode: "HTML", disable_web_page_preview: true, reply_markup: kb });
var send = (token, chatId, text, kb) => tg(token, "sendMessage", { chat_id: chatId, text, parse_mode: "HTML", disable_web_page_preview: true, reply_markup: kb });
var ack = (token, id, text, alert = false) => tg(token, "answerCallbackQuery", { callback_query_id: id, text, show_alert: alert });
var b = (t, d) => ({ text: t, callback_data: d });
var ub = (t, u) => ({ text: t, url: u });
var mk = (rows) => ({ inline_keyboard: rows });
var BM = [[b("\u{1F3E0} \u0413\u043B\u0430\u0432\u043D\u043E\u0435 \u043C\u0435\u043D\u044E", "main")]];
var mainKb = () => mk([
  [b("\u{1F4BF} Windows 10 / 11 (ISO)", "sec:fido")],
  [b("\u{1F5A5} Windows Server (Eval)", "sec:server")],
  [b("\u{1F4BC} Microsoft Office (RU)", "sec:office")],
  [b("\u{1F4C4} Word / Excel \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E (RU)", "sec:office_apps")],
  [b("\u{1F6E0} Media Creation Tool", "sec:mct")],
  [b("\u{1F4B8} \u0417\u0430\u0434\u043E\u043D\u0430\u0442\u0438\u0442\u044C", "donate")]
]);
var donateKb = () => mk([
  [ub("\u{1F4E2} \u041A\u0430\u043D\u0430\u043B @mywebpc", "https://t.me/mywebpc")],
  ...BM
]);
var versionKb = () => mk([
  ...WIN_VERSIONS.map((v, i) => [b(`\u{1F5A5} ${v.name}`, `ver:${i}`)]),
  ...BM
]);
var releaseKb = (vi) => mk([
  ...WIN_VERSIONS[vi].releases.map((r, i) => [b(r.label, `rel:${vi}:${i}`)]),
  [b("\u2B05\uFE0F \u041D\u0430\u0437\u0430\u0434", "sec:fido")],
  ...BM
]);
var editionKb = (vi, ri) => mk([
  ...WIN_VERSIONS[vi].releases[ri].editions.map((e, i) => [b(e.name, `ed:${vi}:${ri}:${i}`)]),
  [b("\u2B05\uFE0F \u041D\u0430\u0437\u0430\u0434", `rel:${vi}:0`)],
  ...BM
]);
var archKb = (vi, ri, ei, li, links, createdAt) => {
  const em = { x64: "\u{1F4BF}", x86: "\u{1F4C0}", ARM64: "\u{1F537}" };
  return mk([
    ...links.map((l, i) => [b(`${em[l.arch] || "\u{1F4BE}"} ${l.arch}`, `arch:${vi}:${ri}:${ei}:${li}:${i}:${createdAt}`)]),
    [b("\u2B05\uFE0F \u041D\u0430\u0437\u0430\u0434", `ed:${vi}:${ri}:${ei}`)],
    ...BM
  ]);
};
var resultKb = (url, vi, ri, ei) => mk([
  [ub("\u2B07\uFE0F \u0421\u043A\u0430\u0447\u0430\u0442\u044C ISO", url)],
  [b("\u{1F4CB} \u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443", "show_url")],
  [b("\u2B05\uFE0F \u041D\u0430\u0437\u0430\u0434", `ed:${vi}:${ri}:${ei}`)],
  [b("\u{1F4B8} \u0417\u0430\u0434\u043E\u043D\u0430\u0442\u0438\u0442\u044C", "donate")],
  [b("\u{1F504} \u0414\u0440\u0443\u0433\u043E\u0439 \u043E\u0431\u0440\u0430\u0437", "sec:fido")],
  ...BM
]);
var blockedKb = (dlPage, vi, ri, ei) => mk([
  [ub("\u{1F310} \u0421\u043A\u0430\u0447\u0430\u0442\u044C \u0432\u0440\u0443\u0447\u043D\u0443\u044E", dlPage)],
  [b("\u{1F504} \u041F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C \u0441\u043D\u043E\u0432\u0430", `ed:${vi}:${ri}:${ei}`)],
  ...BM
]);
var staticKb = (sec) => mk([
  ...STATIC[sec].items.map((item, i) => [b(item.name, `si:${sec}:${i}`)]),
  [b("\u2B05\uFE0F \u041D\u0430\u0437\u0430\u0434", "main")],
  ...BM
]);
var staticResultKb = (url) => mk([
  [ub("\u2B07\uFE0F \u0421\u043A\u0430\u0447\u0430\u0442\u044C", url)],
  [b("\u{1F4CB} \u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443", "show_url")],
  [b("\u{1F4B8} \u0417\u0430\u0434\u043E\u043D\u0430\u0442\u0438\u0442\u044C", "donate")],
  ...BM
]);
var WELCOME = `\u{1F5C2} <b>Microsoft ISO Link by @mywebpc</b>

\u041E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0435 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438 \u043D\u0430\u043F\u0440\u044F\u043C\u0443\u044E \u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u0432 Microsoft.

\u{1F4BF} <b>Windows 10 / 11</b> \u2014 \u0432\u0441\u0435 \u044F\u0437\u044B\u043A\u0438 \xB7 x64 / x86 / ARM64
\u{1F5A5} <b>Windows Server</b> \u2014 Eval ISO (180 \u0434\u043D\u0435\u0439)
\u{1F4BC} <b>Microsoft Office 2016\u20132024 / 365</b> \u2014 \u0430\u0432\u0442\u043E\u043D\u043E\u043C\u043D\u044B\u0435 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u0449\u0438\u043A\u0438
\u{1F4C4} <b>Word / Excel</b> \u2014 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0435 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u044F
\u{1F6E0} <b>Media Creation Tool</b> \u2014 \u0432\u0441\u0435 \u0432\u0435\u0440\u0441\u0438\u0438

\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0440\u0430\u0437\u0434\u0435\u043B:`;
var DONATE_TEXT = `\u{1F4B8} <b>\u041F\u043E\u0434\u0434\u0435\u0440\u0436\u0430\u0442\u044C \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0443 \u0431\u043E\u0442\u0430</b>

\u0421\u043F\u0430\u0441\u0438\u0431\u043E \u0437\u0430 \u0436\u0435\u043B\u0430\u043D\u0438\u0435 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0430\u0442\u044C \u043F\u0440\u043E\u0435\u043A\u0442! \u041B\u044E\u0431\u0430\u044F \u0441\u0443\u043C\u043C\u0430 \u043F\u043E\u043C\u043E\u0433\u0430\u0435\u0442.

<b>\u0427\u0435\u0440\u0435\u0437 \u043A\u0430\u0440\u0442\u0443</b>
<a href="https://yoomoney.ru/fundraise/1H3JR6SC0ON.260412">\u{1F4B3} \u041E\u043F\u043B\u0430\u0442\u0438\u0442\u044C</a>

<b>\u{1FA99} TON \u0411\u043B\u043E\u043A\u0447\u0435\u0439\u043D (TON, Notcoin, USDT TON, Dogs, NFT \u0438 \u0434\u0440.):</b>
<code>UQARgaMSvODHBT9YNnf1m6gLL-Lmat64KV0IBTWOOXwiNkDp</code>

<b>\u{1F9FE} TRC20 USDT:</b>
<code>TDZEdxy9zFxHAE4bvsZeL8Ytbyw922kd3Y</code>

<b>\u{1F9FE} ERC20 (USDT/ETH/XAUT):</b>
<code>0xA42145FACc44E0b31Df2569B85846a7fA8DEed55</code>

<b>\u20BF BTC:</b>
<code>bc1qteffasa377wy5r9hx7cwu3saf7lp077hyp2wxj</code>`;
async function handleUpdate(update, env, ctx) {
  const token = env.BOT_TOKEN;
  const kv = env.ISO_CACHE;
  if (update.message) {
    const chatId2 = update.message.chat.id;
    const text = update.message.text || "";
    if (text.startsWith("/start") || text.startsWith("/help")) {
      await send(token, chatId2, WELCOME, mainKb());
    } else {
      await send(token, chatId2, "\u041E\u0442\u043F\u0440\u0430\u0432\u044C\u0442\u0435 /start \u0434\u043B\u044F \u0433\u043B\u0430\u0432\u043D\u043E\u0433\u043E \u043C\u0435\u043D\u044E.");
    }
    return;
  }
  if (!update.callback_query) return;
  const cq = update.callback_query;
  const data = cq.data || "";
  const chatId = cq.message.chat.id;
  const msgId = cq.message.message_id;
  if (data === "main") {
    await edit(token, chatId, msgId, WELCOME, mainKb());
    await ack(token, cq.id);
    return;
  }
  if (data === "donate") {
    await edit(token, chatId, msgId, DONATE_TEXT, donateKb());
    await ack(token, cq.id);
    return;
  }
  if (data === "show_url") {
    const url = await kv.get(`url:${chatId}`);
    if (url) await send(token, chatId, `\u{1F517} <b>\u041F\u043E\u043B\u043D\u0430\u044F \u0441\u0441\u044B\u043B\u043A\u0430:</b>
<code>${url}</code>`);
    await ack(token, cq.id);
    return;
  }
  if (data.startsWith("sec:")) {
    const sec = data.split(":")[1];
    if (sec === "fido") {
      await edit(token, chatId, msgId, "\u{1F5A5} <b>\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0432\u0435\u0440\u0441\u0438\u044E Windows:</b>", versionKb());
    } else if (STATIC[sec]) {
      await edit(token, chatId, msgId, `<b>${STATIC[sec].label}</b>

\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043F\u0440\u043E\u0434\u0443\u043A\u0442:`, staticKb(sec));
    }
    await ack(token, cq.id);
    return;
  }
  if (data.startsWith("si:")) {
    const [, sec, idxS] = data.split(":");
    const item = STATIC[sec]?.items[parseInt(idxS)];
    if (!item) {
      await ack(token, cq.id, "\u041D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E");
      return;
    }
    const ext = item.url.split(".").pop()?.toUpperCase() || "";
    const note = {
      IMG: "\u{1F4E6} .img \u2014 \u0441\u043C\u043E\u043D\u0442\u0438\u0440\u0443\u0439 \u0447\u0435\u0440\u0435\u0437 ODT \u0438\u043B\u0438 \u043E\u0442\u043A\u0440\u043E\u0439 \u0447\u0435\u0440\u0435\u0437 7-Zip",
      ISO: "\u{1F4BF} .iso \u2014 \u0437\u0430\u043F\u0438\u0448\u0438 \u043D\u0430 \u0444\u043B\u0435\u0448\u043A\u0443 (Rufus / Ventoy)",
      EXE: "\u{1F527} .exe \u2014 \u0437\u0430\u043F\u0443\u0441\u0442\u0438 \u0434\u043B\u044F \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0438"
    };
    await kvSaveUrl(kv, chatId, item.url);
    await edit(
      token,
      chatId,
      msgId,
      `\u2705 <b>${item.name}</b>

${note[ext] || "\u{1F4CE} \u0424\u0430\u0439\u043B Microsoft"}

<i>\u041F\u043E\u0441\u0442\u043E\u044F\u043D\u043D\u0430\u044F \u0441\u0441\u044B\u043B\u043A\u0430 \u2014 \u043D\u0435 \u0438\u0441\u0442\u0435\u043A\u0430\u0435\u0442</i>`,
      staticResultKb(item.url)
    );
    await ack(token, cq.id, "\u2705 \u0421\u0441\u044B\u043B\u043A\u0430 \u0433\u043E\u0442\u043E\u0432\u0430!");
    return;
  }
  if (data.startsWith("ver:")) {
    const vi = parseInt(data.split(":")[1]);
    await edit(token, chatId, msgId, `\u{1F4C5} <b>${WIN_VERSIONS[vi].name}</b> \u2014 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0440\u0435\u043B\u0438\u0437:`, releaseKb(vi));
    await ack(token, cq.id);
    return;
  }
  if (data.startsWith("rel:")) {
    const [, vs, rs] = data.split(":");
    const vi = parseInt(vs), ri = parseInt(rs);
    await edit(
      token,
      chatId,
      msgId,
      `\u{1F4E6} <b>${WIN_VERSIONS[vi].releases[ri].label}</b> \u2014 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0440\u0435\u0434\u0430\u043A\u0446\u0438\u044E:`,
      editionKb(vi, ri)
    );
    await ack(token, cq.id);
    return;
  }
  if (data.startsWith("ed:")) {
    const [, vs, rs, es] = data.split(":");
    const vi = parseInt(vs), ri = parseInt(rs), ei = parseInt(es);
    const edition = WIN_VERSIONS[vi].releases[ri].editions[ei];
    await edit(token, chatId, msgId, `\u23F3 <b>${edition.name}</b>
\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u044E \u0441\u0441\u044B\u043B\u043A\u0438\u2026`);
    await ack(token, cq.id);
    try {
      const langs = await fetchLanguages(kv, vi, edition.ids, env);
      const ruLang = langs.find((l) => l.name.toLowerCase() === "russian") || langs.find((l) => l.display.toLowerCase().includes("russian")) || langs[0];
      const li = langs.indexOf(ruLang);
      const cl = await fetchLinks(kv, vi, ri, ei, ruLang, ctx, env);
      await edit(
        token,
        chatId,
        msgId,
        `\u{1F3D7} <b>${edition.name}</b> \xB7 \u{1F310} ${ruLang.display}

\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0430\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0443:`,
        archKb(vi, ri, ei, li, cl.links, cl.created_at)
      );
    } catch (e) {
      await edit(token, chatId, msgId, errMsg(String(e), vi), blockedKb(WIN_VERSIONS[vi].dl_page, vi, ri, ei));
    }
    return;
  }
  if (data.startsWith("arch:")) {
    const parts = data.split(":");
    const vi = parseInt(parts[1]), ri = parseInt(parts[2]);
    const ei = parseInt(parts[3]), li = parseInt(parts[4]);
    const archIdx = parseInt(parts[5]), ca = parseInt(parts[6]) || 0;
    const edition = WIN_VERSIONS[vi].releases[ri].editions[ei];
    const version = WIN_VERSIONS[vi];
    const release = version.releases[ri];
    const langCached = await kvGet(kv, `lang:v2:${vi}:${edition.ids.join(",")}`, TTL_LANGS);
    if (!langCached) {
      await edit(
        token,
        chatId,
        msgId,
        "\u26A0\uFE0F \u041A\u044D\u0448 \u0443\u0441\u0442\u0430\u0440\u0435\u043B. \u041D\u0430\u0447\u043D\u0438\u0442\u0435 \u0437\u0430\u043D\u043E\u0432\u043E.",
        mk([[b("\u{1F504} \u041F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C \u0441\u043D\u043E\u0432\u0430", `ed:${vi}:${ri}:${ei}`)]])
      );
      await ack(token, cq.id);
      return;
    }
    const lang = langCached.data[li];
    const linkCached = await kvGet(kv, `link:${vi}:${ri}:${lang.name}`, TTL_LINKS);
    if (!linkCached) {
      await edit(
        token,
        chatId,
        msgId,
        "\u26A0\uFE0F \u0421\u0441\u044B\u043B\u043A\u0438 \u0443\u0441\u0442\u0430\u0440\u0435\u043B\u0438. \u041D\u0430\u0447\u043D\u0438\u0442\u0435 \u0437\u0430\u043D\u043E\u0432\u043E.",
        mk([[b("\u{1F504} \u041F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C \u0441\u043D\u043E\u0432\u0430", `ed:${vi}:${ri}:${ei}`)]])
      );
      await ack(token, cq.id);
      return;
    }
    const link = linkCached.data.links[archIdx];
    if (!link) {
      await ack(token, cq.id, "\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u0430");
      return;
    }
    await kvSaveUrl(kv, chatId, link.url);
    await edit(
      token,
      chatId,
      msgId,
      `\u2705 <b>\u0421\u0441\u044B\u043B\u043A\u0430 \u0433\u043E\u0442\u043E\u0432\u0430!</b>

\u{1F5A5} ${version.name} \xB7 ${release.label}
\u{1F4E6} ${edition.name}
\u{1F310} ${lang.display} \xB7 \u{1F3D7} ${link.arch}

\u2B07\uFE0F <a href="${link.url}">\u041D\u0430\u0436\u043C\u0438 \u0434\u043B\u044F \u0441\u043A\u0430\u0447\u0438\u0432\u0430\u043D\u0438\u044F</a>

<i>\u26A0\uFE0F ${expiryText(ca || linkCached.data.created_at)}</i>`,
      resultKb(link.url, vi, ri, ei)
    );
    await ack(token, cq.id, "\u2705 \u0421\u0441\u044B\u043B\u043A\u0430 \u0433\u043E\u0442\u043E\u0432\u0430!");
    return;
  }
  await ack(token, cq.id);
}
var worker_default = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/health") return new Response("OK");
    if (url.pathname === "/setWebhook") {
      const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/setWebhook?url=${url.origin}/webhook`);
      return new Response(await r.text(), { headers: { "Content-Type": "application/json" } });
    }
    if (url.pathname === "/webhook" && request.method === "POST") {
      try {
        const update = await request.json();
        ctx.waitUntil(handleUpdate(update, env, ctx));
      } catch {
      }
      return new Response("OK");
    }
    return new Response("Not Found", { status: 404 });
  }
};
export {
  worker_default as default
};