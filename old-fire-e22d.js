// Env:
// BOT_TOKEN — положи в Settings → Variables → Secret

const API = "https://api.telegram.org";

async function callTelegram(env, method, payload) {
  const url = `${API}/bot${env.BOT_TOKEN}/${method}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    console.error("Telegram API error", method, await res.text());
  }
}

// --- ТЕКСТ ДОНАТА ---

const DONATE_TEXT = `
<b>Через карту</b>
<a href="https://yoomoney.ru/fundraise/1H3JR6SC0ON.260412">💳 Оплатить</a>

<b>🪙 TON Блокчейн (TON, Notcoin, USDT TON, Dogs, NFT и др.):</b>
<code>UQARgaMSvODHBT9YNnf1m6gLL-Lmat64KV0IBTWOOXwiNkDp</code>

<b>🧾 TRC20 USDT:</b>
<code>TDZEdxy9zFxHAE4bvsZeL8Ytbyw922kd3Y</code>

<b>🧾 ERC20 (USDT/ETH/XAUT):</b>
<code>0xA42145FACc44E0b31Df2569B85846a7fA8DEed55</code>

<b>₿ BTC:</b>
<code>bc1qteffasa377wy5r9hx7cwu3saf7lp077hyp2wxj</code>
`;

async function handleUpdate(update, env) {
  const msg = update.message;
  if (!msg || !msg.text) return;

  const chatId = msg.chat.id;
  const text = msg.text.trim();

  // /start и /start@mywebpc_bot
  if (text === "/start" || text.startsWith("/start@mywebpc_bot")) {
    const keyboard = {
      inline_keyboard: [
        [
          {
            text: "💿 Скачать Windows/Server/Office",
            url: "https://t.me/WinOfficeSrv_bot",
          },
        ],
        [
          {
            text: "🔑 Активировать Windows/Office",
            url: "https://t.me/WinOffice_key",
          },
        ],
        [
          {
            text: "💾 WinPE для ремонта системы",
            url: "https://t.me/WinPE_LiveCD",
          },
        ],
        [
          {
            text: "🧩 Компоненты Windows",
            url: "https://t.me/comnents_bot",
          },
        ],
        [
          {
            text: "🔉 Чат помощь",
            url: "https://t.me/mywebpc_QA",
          },
        ],
        [
          {
            text: "📢 Канал myWEBpc",
            url: "https://t.me/mywebpc",
          },
        ],
        [
          {
            text: "💝 Задонатить",
            callback_data: "menu_donate",
          },
        ],
      ],
    };

    await callTelegram(env, "sendMessage", {
      chat_id: chatId,
      text: "Выберите нужный раздел:",
      reply_markup: keyboard,
    });
  }
}

// обработка callback_data от кнопки "Задонатить"
async function handleCallbackQuery(update, env) {
  const cbq = update.callback_query;
  if (!cbq) return;

  const data = cbq.data;
  const chatId = cbq.message?.chat?.id;
  if (!chatId || !data) return;

  if (data === "menu_donate") {
    await callTelegram(env, "sendMessage", {
      chat_id: chatId,
      text: DONATE_TEXT,
      parse_mode: "HTML",
      disable_web_page_preview: true,
    });

    await callTelegram(env, "answerCallbackQuery", {
      callback_query_id: cbq.id,
    });
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Healthcheck
    if (url.pathname === "/" && request.method === "GET") {
      return new Response("OK: mywebpc_bot worker", { status: 200 });
    }

    // /registerWebhook?url=...
    if (url.pathname === "/registerWebhook" && request.method === "GET") {
      const provided = url.searchParams.get("url");
      const webhookUrl =
        provided || request.url.replace("/registerWebhook", "/telegram");

      const res = await fetch(`${API}/bot${env.BOT_TOKEN}/setWebhook`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: webhookUrl }),
      });

      const data = await res.text();
      return new Response(`Webhook response: ${data}`, { status: 200 });
    }

    // Вебхук Telegram
    if (url.pathname === "/telegram" && request.method === "POST") {
      let update;
      try {
        update = await request.json();
      } catch {
        return new Response("Bad update", { status: 400 });
      }

      // параллельно обрабатываем message и callback_query
      if (update.message) {
        ctx.waitUntil(handleUpdate(update, env));
      } else if (update.callback_query) {
        ctx.waitUntil(handleCallbackQuery(update, env));
      }

      return new Response("OK", { status: 200 });
    }

    return new Response("Not Found", { status: 404 });
  },
};