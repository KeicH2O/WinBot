// deno-proxy.ts — fallback-прокси для Microsoft API
// Используется когда Cloudflare Worker получает блокировку Sentinel/715-123130
// Запросы идут с IP Deno Deploy (другой диапазон, обычно не забанен)
//
// Деплой:
//   1. deno.com/deploy → New Project → загрузить этот файл как entry point
//   2. В Settings → Environment Variables добавить PROXY_SECRET (любая длинная случайная строка)
//   3. Скопировать URL проекта (https://xxx.deno.dev) — он нужен в wrangler.toml как DENO_PROXY_URL
//   4. Тот же PROXY_SECRET прописать в Cloudflare: wrangler secret put DENO_PROXY_SECRET

const SECRET = Deno.env.get("PROXY_SECRET") || "";

// Только домены Microsoft, нужные для Fido-пайплайна — защита от использования как открытый проксм
const ALLOWED_HOSTS = new Set([
  "www.microsoft.com",
  "vlscppe.microsoft.com",
  "ov-df.microsoft.com",
]);

interface ProxyPayload {
  url: string;
  method?: string;
  headers?: Record<string, string>;
  redirect?: "follow" | "manual";
}

Deno.serve(async (req: Request): Promise<Response> => {
  if (req.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  const auth = req.headers.get("x-proxy-secret");
  if (!SECRET || auth !== SECRET) {
    return new Response(JSON.stringify({ error: "UNAUTHORIZED" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  let payload: ProxyPayload;
  try {
    payload = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: "BAD_REQUEST" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const { url, method = "GET", headers = {}, redirect = "follow" } = payload;

  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return new Response(JSON.stringify({ error: "INVALID_URL" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }
  if (!ALLOWED_HOSTS.has(parsed.hostname)) {
    return new Response(JSON.stringify({ error: "HOST_NOT_ALLOWED" }), {
      status: 403,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const resp = await fetch(url, {
      method,
      headers,
      redirect,
      signal: AbortSignal.timeout(20_000),
    });

    // Set-Cookie может быть несколько штук — собираем все, склеиваем через ", "
    // (так же, как это делает Cloudflare Workers при .headers.get("set-cookie"))
    const setCookies: string[] = [];
    for (const [k, v] of resp.headers.entries()) {
      if (k.toLowerCase() === "set-cookie") setCookies.push(v);
    }

    const body = await resp.text().catch(() => "");

    return new Response(JSON.stringify({
      status: resp.status,
      location: resp.headers.get("location"),
      setCookie: setCookies.length ? setCookies.join(", ") : null,
      body,
    }), { headers: { "Content-Type": "application/json" } });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), {
      status: 502,
      headers: { "Content-Type": "application/json" },
    });
  }
});
