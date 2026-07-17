// Env:
// BOT_TOKEN — Secret в Cloudflare Workers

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

// --- КНОПКИ ГЛАВНОГО МЕНЮ ---

function getMainKeyboard() {
  return {
    inline_keyboard: [
      [
        { text: "🧩 Microsoft Visual C++ (MSVC)", callback_data: "menu_msvc" },
      ],
      [
        { text: "🟣 .NET Desktop Runtime", callback_data: "menu_net_desktop" },
      ],
      [
        { text: "🔵 .NET Framework", callback_data: "menu_netfx" },
      ],
      [
        { text: "🎮 DirectX", callback_data: "menu_directx" },
      ],
      [
        { text: "💝 Задонатить", callback_data: "menu_donate" },
      ],
      [
        {
          text: "🌐 Открыть сайт myWEBpc",
          url: "https://mywebpc.ru/komponenty-microsoft-windows/",
        },
      ],
    ],
  };
}

// --- MSVC: УРОВЕНЬ 1 — ВЕРСИИ ---

function getMsvcVersionsKeyboard() {
  return {
    inline_keyboard: [
      [
        { text: "VC++ 2015–2022", callback_data: "msvc_2015_2022" },
        { text: "VC++ 2013", callback_data: "msvc_2013" },
      ],
      [
        { text: "VC++ 2012", callback_data: "msvc_2012" },
        { text: "VC++ 2010", callback_data: "msvc_2010" },
      ],
      [
        { text: "VC++ 2008", callback_data: "msvc_2008" },
        { text: "VC++ 2005", callback_data: "msvc_2005" },
      ],
      [
        { text: "↩️ Главное меню", callback_data: "menu_main" },
        {
          text: "🌐 Статья Visual C++",
          url: "https://mywebpc.ru/komponenty-microsoft-windows/microsoft-visual-c-redistributable/",
        },
      ],
    ],
  };
}

// --- MSVC: УРОВЕНЬ 2 — РАЗРЯДНОСТИ ---

function getMsvc2015to2022Keyboard() {
  return {
    inline_keyboard: [
      [
        { text: "x86", url: "https://aka.ms/vs/17/release/vc_redist.x86.exe" },
        { text: "x64", url: "https://aka.ms/vs/17/release/vc_redist.x64.exe" },
      ],
      [
        { text: "ARM64", url: "https://aka.ms/vs/17/release/vc_redist.arm64.exe" },
      ],
      [
        { text: "⬅️ К версиям MSVC", callback_data: "menu_msvc_versions" },
      ],
    ],
  };
}

function getMsvc2013Keyboard() {
  return {
    inline_keyboard: [
      [
        { text: "x86", url: "https://aka.ms/highdpimfc2013x64enu" },
        { text: "x64", url: "https://aka.ms/highdpimfc2013x86enu" },
      ],
      [
        {
          text: "ARM",
          url: "https://download.microsoft.com/download/4/9/b/49bac912-b6ef-4a34-a17c-06673338a7fc/vcredist_arm.exe",
        },
      ],
      [
        { text: "⬅️ К версиям MSVC", callback_data: "menu_msvc_versions" },
      ],
    ],
  };
}

function getMsvc2012Keyboard() {
  return {
    inline_keyboard: [
      [
        {
          text: "x86",
          url: "https://download.microsoft.com/download/1/6/B/16B06F60-3B20-4FF2-B699-5E9B7962F9AE/VSU_4/vcredist_x86.exe",
        },
        {
          text: "x64",
          url: "https://download.microsoft.com/download/1/6/B/16B06F60-3B20-4FF2-B699-5E9B7962F9AE/VSU_4/vcredist_x64.exe",
        },
      ],
      [
        {
          text: "ARM",
          url: "https://download.microsoft.com/download/e/c/c/eccd0a46-78bf-4580-804c-ce0b61cf921e/VSU4/vcredist_arm.exe",
        },
      ],
      [
        { text: "⬅️ К версиям MSVC", callback_data: "menu_msvc_versions" },
      ],
    ],
  };
}

function getMsvc2010Keyboard() {
  return {
    inline_keyboard: [
      [
        {
          text: "x86",
          url: "https://download.microsoft.com/download/1/6/5/165255E7-1014-4D0A-B094-B6A430A6BFFC/vcredist_x86.exe",
        },
        {
          text: "x64",
          url: "https://download.microsoft.com/download/1/6/5/165255E7-1014-4D0A-B094-B6A430A6BFFC/vcredist_x64.exe",
        },
      ],
      [
        {
          text: "IA64",
          url: "https://download.microsoft.com/download/1/6/5/165255e7-1014-4d0a-b094-b6a430a6bffc/vcredist_ia64.exe",
        },
      ],
      [
        { text: "⬅️ К версиям MSVC", callback_data: "menu_msvc_versions" },
      ],
    ],
  };
}

function getMsvc2008Keyboard() {
  return {
    inline_keyboard: [
      [
        {
          text: "x86",
          url: "https://download.microsoft.com/download/5/D/8/5D8C65CB-C849-4025-8E95-C3966CAFD8AE/vcredist_x86.exe",
        },
        {
          text: "x64",
          url: "https://download.microsoft.com/download/5/D/8/5D8C65CB-C849-4025-8E95-C3966CAFD8AE/vcredist_x64.exe",
        },
      ],
      [
        {
          text: "IA64",
          url: "https://download.microsoft.com/download/5/d/8/5d8c65cb-c849-4025-8e95-c3966cafd8ae/vcredist_IA64.exe",
        },
      ],
      [
        { text: "⬅️ К версиям MSVC", callback_data: "menu_msvc_versions" },
      ],
    ],
  };
}

function getMsvc2005Keyboard() {
  return {
    inline_keyboard: [
      [
        {
          text: "x86",
          url: "https://download.microsoft.com/download/8/b/4/8b42259f-5d70-43f4-ac2e-4b208fd8d66a/vcredist_x86.EXE",
        },
        {
          text: "x64",
          url: "https://download.microsoft.com/download/8/b/4/8b42259f-5d70-43f4-ac2e-4b208fd8d66a/vcredist_x64.EXE",
        },
      ],
      [
        {
          text: "IA64",
          url: "https://download.microsoft.com/download/8/b/4/8b42259f-5d70-43f4-ac2e-4b208fd8d66a/vcredist_IA64.EXE",
        },
      ],
      [
        { text: "⬅️ К версиям MSVC", callback_data: "menu_msvc_versions" },
      ],
    ],
  };
}

// --- .NET DESKTOP: УРОВЕНЬ 1 — ВЕРСИИ ---

function getNetDesktopVersionsKeyboard() {
  return {
    inline_keyboard: [
      [
        { text: ".NET 10", callback_data: "net_10" },
        { text: ".NET 9", callback_data: "net_9" },
      ],
      [
        { text: ".NET 8", callback_data: "net_8" },
        { text: ".NET 7", callback_data: "net_7" },
      ],
      [
        { text: ".NET 6", callback_data: "net_6" },
        { text: ".NET 5", callback_data: "net_5" },
      ],
      [
        { text: "Core 3.1", callback_data: "net_core31" },
        { text: "Core 3.0", callback_data: "net_core30" },
      ],
      [
        { text: "Core 2.2", callback_data: "net_core22" },
        { text: "Core 2.1", callback_data: "net_core21" },
      ],
      [
        { text: "Core 2.0", callback_data: "net_core20" },
        { text: "Core 1.1", callback_data: "net_core11" },
      ],
      [
        { text: "Core 1.0", callback_data: "net_core10" },
      ],
      [
        { text: "↩️ Главное меню", callback_data: "menu_main" },
        {
          text: "🌐 Статья .NET Desktop",
          url: "https://mywebpc.ru/komponenty-microsoft-windows/net-desktop-runtime/",
        },
      ],
    ],
  };
}

// --- .NET DESKTOP: УРОВЕНЬ 2 — РАЗРЯДНОСТИ ---

function getNet10Keyboard() {
  return {
    inline_keyboard: [
      [
        {
          text: "x64 (preview)",
          url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/10.0.0-preview.7.25380.108/windowsdesktop-runtime-10.0.0-preview.7.25380.108-win-x64.exe",
        },
      ],
      [
        {
          text: "x86",
          url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/10.0.0-preview.7.25380.108/windowsdesktop-runtime-10.0.0-preview.7.25380.108-win-x86.exe",
        },
        {
          text: "ARM64",
          url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/10.0.0-preview.7.25380.108/windowsdesktop-runtime-10.0.0-preview.7.25380.108-win-arm64.exe",
        },
      ],
      [
        { text: "⬅️ К версиям .NET", callback_data: "menu_net_desktop_versions" },
      ],
    ],
  };
}

function getNet9Keyboard() {
  return {
    inline_keyboard: [
      [
        {
          text: "x64",
          url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/9.0.8/windowsdesktop-runtime-9.0.8-win-x64.exe",
        },
      ],
      [
        {
          text: "x86",
          url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/9.0.8/windowsdesktop-runtime-9.0.8-win-x86.exe",
        },
        {
          text: "ARM64",
          url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/9.0.8/windowsdesktop-runtime-9.0.8-win-arm64.exe",
        },
      ],
      [
        { text: "⬅️ К версиям .NET", callback_data: "menu_net_desktop_versions" },
      ],
    ],
  };
}

function getNet8Keyboard() {
  return {
    inline_keyboard: [
      [
        {
          text: "x64",
          url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/8.0.19/windowsdesktop-runtime-8.0.19-win-x64.exe",
        },
      ],
      [
        {
          text: "x86",
          url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/8.0.19/windowsdesktop-runtime-8.0.19-win-x86.exe",
        },
        {
          text: "ARM64",
          url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/8.0.19/windowsdesktop-runtime-8.0.19-win-arm64.exe",
        },
      ],
      [
        { text: "⬅️ К версиям .NET", callback_data: "menu_net_desktop_versions" },
      ],
    ],
  };
}

function getNet7Keyboard() {
  return {
    inline_keyboard: [
      [
        {
          text: "x64",
          url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/7.0.20/windowsdesktop-runtime-7.0.20-win-x64.exe",
        },
      ],
      [
        {
          text: "x86",
          url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/7.0.20/windowsdesktop-runtime-7.0.20-win-x86.exe",
        },
        {
          text: "ARM64",
          url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/7.0.20/windowsdesktop-runtime-7.0.20-win-arm64.exe",
        },
      ],
      [
        { text: "⬅️ К версиям .NET", callback_data: "menu_net_desktop_versions" },
      ],
    ],
  };
}

function getNet6Keyboard() {
  return {
    inline_keyboard: [
      [
        {
          text: "x64",
          url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/6.0.36/windowsdesktop-runtime-6.0.36-win-x64.exe",
        },
      ],
      [
        {
          text: "x86",
          url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/6.0.36/windowsdesktop-runtime-6.0.36-win-x86.exe",
        },
        {
          text: "ARM64",
          url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/6.0.36/windowsdesktop-runtime-6.0.36-win-arm64.exe",
        },
      ],
      [
        { text: "⬅️ К версиям .NET", callback_data: "menu_net_desktop_versions" },
      ],
    ],
  };
}

function getNet5Keyboard() {
  return {
    inline_keyboard: [
      [
        {
          text: "x64",
          url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/5.0.17/windowsdesktop-runtime-5.0.17-win-x64.exe",
        },
        {
          text: "x86",
          url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/5.0.17/windowsdesktop-runtime-5.0.17-win-x86.exe",
        },
      ],
      [
        {
          text: "ARM64",
          url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/5.0.17/windowsdesktop-runtime-5.0.17-win-arm64.exe",
        },
      ],
      [
        { text: "⬅️ К версиям .NET", callback_data: "menu_net_desktop_versions" },
      ],
    ],
  };
}

function getNetCore31Keyboard() {
  return {
    inline_keyboard: [
      [
        {
          text: "x64",
          url: "https://download.visualstudio.microsoft.com/download/pr/b92958c6-ae36-4efa-aafe-569fced953a5/1654639ef3b20eb576174c1cc200f33a/windowsdesktop-runtime-3.1.32-win-x64.exe",
        },
        {
          text: "x86",
          url: "https://download.visualstudio.microsoft.com/download/pr/3f353d2c-0431-48c5-bdf6-fbbe8f901bb5/542a4af07c1df5136a98a1c2df6f3d62/windowsdesktop-runtime-3.1.32-win-x86.exe",
        },
      ],
      [
        { text: "⬅️ К версиям .NET", callback_data: "menu_net_desktop_versions" },
      ],
    ],
  };
}

function getNetCore30Keyboard() {
  return {
    inline_keyboard: [
      [
        {
          text: "x64",
          url: "https://download.visualstudio.microsoft.com/download/pr/c525a2bb-6e98-4e6e-849e-45241d0db71c/d21612f02b9cae52fa50eb54de905986/windowsdesktop-runtime-3.0.3-win-x64.exe",
        },
        {
          text: "x86",
          url: "https://download.visualstudio.microsoft.com/download/pr/e312618d-85c4-4cad-b660-569b5522eca9/e951e76ebe011b5d3ea1289ef68e8281/windowsdesktop-runtime-3.0.3-win-x86.exe",
        },
      ],
      [
        { text: "⬅️ К версиям .NET", callback_data: "menu_net_desktop_versions" },
      ],
    ],
  };
}

function getNetCore22Keyboard() {
  return {
    inline_keyboard: [
      [
        {
          text: "x64",
          url: "https://builds.dotnet.microsoft.com/dotnet/Runtime/2.2.8/dotnet-runtime-2.2.8-win-x64.exe",
        },
        {
          text: "x86",
          url: "https://builds.dotnet.microsoft.com/dotnet/Runtime/2.2.8/dotnet-runtime-2.2.8-win-x86.exe",
        },
      ],
      [
        { text: "⬅️ К версиям .NET", callback_data: "menu_net_desktop_versions" },
      ],
    ],
  };
}

function getNetCore21Keyboard() {
  return {
    inline_keyboard: [
      [
        {
          text: "x64",
          url: "https://builds.dotnet.microsoft.com/dotnet/Runtime/2.1.30/dotnet-runtime-2.1.30-win-x64.exe",
        },
        {
          text: "x86",
          url: "https://builds.dotnet.microsoft.com/dotnet/Runtime/2.1.30/dotnet-runtime-2.1.30-win-x86.exe",
        },
      ],
      [
        { text: "⬅️ К версиям .NET", callback_data: "menu_net_desktop_versions" },
      ],
    ],
  };
}

function getNetCore20Keyboard() {
  return {
    inline_keyboard: [
      [
        {
          text: "x64",
          url: "https://builds.dotnet.microsoft.com/dotnet/Runtime/2.0.9/dotnet-runtime-2.0.9-win-x64.exe",
        },
        {
          text: "x86",
          url: "https://builds.dotnet.microsoft.com/dotnet/Runtime/2.0.9/dotnet-runtime-2.0.9-win-x86.exe",
        },
      ],
      [
        { text: "⬅️ К версиям .NET", callback_data: "menu_net_desktop_versions" },
      ],
    ],
  };
}

function getNetCore11Keyboard() {
  return {
    inline_keyboard: [
      [
        {
          text: "x64",
          url: "https://builds.dotnet.microsoft.com/dotnet/Runtime/1.1.13/dotnet-win-x64.1.1.13.exe",
        },
        {
          text: "x86",
          url: "https://builds.dotnet.microsoft.com/dotnet/Runtime/1.1.13/dotnet-win-x86.1.1.13.exe",
        },
      ],
      [
        { text: "⬅️ К версиям .NET", callback_data: "menu_net_desktop_versions" },
      ],
    ],
  };
}

function getNetCore10Keyboard() {
  return {
    inline_keyboard: [
      [
        {
          text: "x64",
          url: "https://builds.dotnet.microsoft.com/dotnet/Runtime/1.0.16/dotnet-win-x64.1.0.16.exe",
        },
        {
          text: "x86",
          url: "https://builds.dotnet.microsoft.com/dotnet/Runtime/1.0.16/dotnet-win-x86.1.0.16.exe",
        },
      ],
      [
        { text: "⬅️ К версиям .NET", callback_data: "menu_net_desktop_versions" },
      ],
    ],
  };
}

// --- .NET FRAMEWORK ---

function getNetFrameworkKeyboard() {
  return {
    inline_keyboard: [
      [
        {
          text: "4.8.1 онлайн",
          url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net481-web-installer",
        },
        {
          text: "4.8.1 офлайн",
          url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net481-offline-installer",
        },
      ],
      [
        {
          text: "4.8 онлайн",
          url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net48-web-installer",
        },
        {
          text: "4.8 офлайн",
          url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net48-offline-installer",
        },
      ],
      [
        {
          text: "4.7.2 онлайн",
          url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net472-web-installer",
        },
        {
          text: "4.7.2 офлайн",
          url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net472-offline-installer",
        },
      ],
      [
        {
          text: "4.7.1 онлайн",
          url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net471-web-installer",
        },
        {
          text: "4.7.1 офлайн",
          url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net471-offline-installer",
        },
      ],
      [
        {
          text: "4.7 онлайн",
          url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net47-web-installer",
        },
        {
          text: "4.7 офлайн",
          url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net47-offline-installer",
        },
      ],
      [
        {
          text: "4.6.2 онлайн",
          url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net462-web-installer",
        },
        {
          text: "4.6.2 офлайн",
          url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net462-offline-installer",
        },
      ],
      [
        {
          text: "4.6.1 онлайн",
          url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net461-web-installer",
        },
        {
          text: "4.6.1 офлайн",
          url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net461-offline-installer",
        },
      ],
      [
        {
          text: "4.6 онлайн",
          url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net46-web-installer",
        },
        {
          text: "4.6 офлайн",
          url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net46-offline-installer",
        },
      ],
      [
        {
          text: "4.5.2 онлайн",
          url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net452-web-installer",
        },
        {
          text: "4.5.2 офлайн",
          url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net452-offline-installer",
        },
      ],
      [
        {
          text: "4.5.1 онлайн",
          url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net451-web-installer",
        },
        {
          text: "4.5.1 офлайн",
          url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net451-offline-installer",
        },
      ],
      [
        {
          text: "4.5 онлайн",
          url: "https://download.microsoft.com/download/B/A/4/BA4A7E71-2906-4B2D-A0E1-80CF16844F5F/dotNetFx45_Full_setup.exe",
        },
      ],
      [
        {
          text: "4.0 онлайн",
          url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net40-web-installer",
        },
        {
          text: "4.0 офлайн",
          url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net40-offline-installer",
        },
      ],
      [
        {
          text: "3.5 SP1 онлайн",
          url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net35-sp1-web-installer",
        },
        {
          text: "3.5 SP1 офлайн",
          url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net35-sp1-offline-installer",
        },
      ],
      [
        { text: "↩️ Главное меню", callback_data: "menu_main" },
        {
          text: "🌐 Статья .NET Framework",
          url: "https://mywebpc.ru/komponenty-microsoft-windows/net-framework/",
        },
      ],
    ],
  };
}

// --- DirectX ---

function getDirectXKeyboard() {
  return {
    inline_keyboard: [
      [
        {
          text: "Веб-установщик DirectX",
          url: "https://download.microsoft.com/download/1/7/1/1718ccc4-6315-4d8e-9543-8e28a4e18c4c/dxwebsetup.exe",
        },
      ],
      [
        { text: "↩️ Главное меню", callback_data: "menu_main" },
        {
          text: "🌐 Статья DirectX",
          url: "https://mywebpc.ru/komponenty-microsoft-windows/directx/",
        },
      ],
    ],
  };
}

// --- ОБРАБОТКА СООБЩЕНИЙ ---

async function handleMessage(msg, env) {
  const chatId = msg.chat.id;
  const text = (msg.text || "").trim();

  if (text === "/start" || text.startsWith("/start@")) {
    const keyboard = getMainKeyboard();
    await callTelegram(env, "sendMessage", {
      chat_id: chatId,
      text: "Выберите компонент Microsoft для скачивания:",
      reply_markup: keyboard,
    });
  } else if (text === "/donate" || text.startsWith("/donate@")) {
    await callTelegram(env, "sendMessage", {
      chat_id: chatId,
      text: DONATE_TEXT,
      parse_mode: "HTML",
      disable_web_page_preview: true,
    });
  }
}

// --- ОБРАБОТКА CALLBACK QUERY ---

async function handleCallbackQuery(cbq, env) {
  const chatId = cbq.message?.chat?.id;
  const data = cbq.data;
  if (!chatId || !data) return;

  let text = "";
  let keyboard = null;

  if (data === "menu_main") {
    text = "Выберите компонент Microsoft для скачивания:";
    keyboard = getMainKeyboard();

    // MSVC: уровни
  } else if (data === "menu_msvc") {
    text = "Выберите версию Microsoft Visual C++ Redistributable:";
    keyboard = getMsvcVersionsKeyboard();
  } else if (data === "menu_msvc_versions") {
    text = "Выберите версию Microsoft Visual C++ Redistributable:";
    keyboard = getMsvcVersionsKeyboard();
  } else if (data === "msvc_2015_2022") {
    text = "VC++ 2015–2022: выберите разрядность:";
    keyboard = getMsvc2015to2022Keyboard();
  } else if (data === "msvc_2013") {
    text = "VC++ 2013: выберите разрядность:";
    keyboard = getMsvc2013Keyboard();
  } else if (data === "msvc_2012") {
    text = "VC++ 2012: выберите разрядность:";
    keyboard = getMsvc2012Keyboard();
  } else if (data === "msvc_2010") {
    text = "VC++ 2010: выберите разрядность:";
    keyboard = getMsvc2010Keyboard();
  } else if (data === "msvc_2008") {
    text = "VC++ 2008: выберите разрядность:";
    keyboard = getMsvc2008Keyboard();
  } else if (data === "msvc_2005") {
    text = "VC++ 2005: выберите разрядность:";
    keyboard = getMsvc2005Keyboard();

    // .NET Desktop: уровни
  } else if (data === "menu_net_desktop") {
    text = "Выберите версию .NET Desktop Runtime / .NET Core:";
    keyboard = getNetDesktopVersionsKeyboard();
  } else if (data === "menu_net_desktop_versions") {
    text = "Выберите версию .NET Desktop Runtime / .NET Core:";
    keyboard = getNetDesktopVersionsKeyboard();
  } else if (data === "net_10") {
    text = ".NET 10: выберите разрядность:";
    keyboard = getNet10Keyboard();
  } else if (data === "net_9") {
    text = ".NET 9: выберите разрядность:";
    keyboard = getNet9Keyboard();
  } else if (data === "net_8") {
    text = ".NET 8: выберите разрядность:";
    keyboard = getNet8Keyboard();
  } else if (data === "net_7") {
    text = ".NET 7: выберите разрядность:";
    keyboard = getNet7Keyboard();
  } else if (data === "net_6") {
    text = ".NET 6: выберите разрядность:";
    keyboard = getNet6Keyboard();
  } else if (data === "net_5") {
    text = ".NET 5: выберите разрядность:";
    keyboard = getNet5Keyboard();
  } else if (data === "net_core31") {
    text = ".NET Core 3.1: выберите разрядность:";
    keyboard = getNetCore31Keyboard();
  } else if (data === "net_core30") {
    text = ".NET Core 3.0: выберите разрядность:";
    keyboard = getNetCore30Keyboard();
  } else if (data === "net_core22") {
    text = ".NET Core 2.2: выберите разрядность:";
    keyboard = getNetCore22Keyboard();
  } else if (data === "net_core21") {
    text = ".NET Core 2.1: выберите разрядность:";
    keyboard = getNetCore21Keyboard();
  } else if (data === "net_core20") {
    text = ".NET Core 2.0: выберите разрядность:";
    keyboard = getNetCore20Keyboard();
  } else if (data === "net_core11") {
    text = ".NET Core 1.1: выберите разрядность:";
    keyboard = getNetCore11Keyboard();
  } else if (data === "net_core10") {
    text = ".NET Core 1.0: выберите разрядность:";
    keyboard = getNetCore10Keyboard();

    // .NET Framework
  } else if (data === "menu_netfx") {
    text = "Скачать .NET Framework (онлайн и офлайн установщики):";
    keyboard = getNetFrameworkKeyboard();

    // DirectX
  } else if (data === "menu_directx") {
    text = "Скачать веб-установщик DirectX:";
    keyboard = getDirectXKeyboard();

    // Донат
  } else if (data === "menu_donate") {
    await callTelegram(env, "sendMessage", {
      chat_id: chatId,
      text: DONATE_TEXT,
      parse_mode: "HTML",
      disable_web_page_preview: true,
    });

    await callTelegram(env, "answerCallbackQuery", {
      callback_query_id: cbq.id,
    });
    return;
  }

  if (keyboard) {
    await callTelegram(env, "editMessageText", {
      chat_id: chatId,
      message_id: cbq.message.message_id,
      text,
      reply_markup: keyboard,
    });

    await callTelegram(env, "answerCallbackQuery", {
      callback_query_id: cbq.id,
    });
  }
}

// --- РАУТЕР АПДЕЙТОВ ---

async function handleUpdate(update, env) {
  if (update.message) {
    await handleMessage(update.message, env);
  } else if (update.callback_query) {
    await handleCallbackQuery(update.callback_query, env);
  }
}

// --- CLOUDFLARE WORKER ---

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === "/" && request.method === "GET") {
      return new Response("OK: components bot worker", { status: 200 });
    }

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

    if (url.pathname === "/telegram" && request.method === "POST") {
      let update;
      try {
        update = await request.json();
      } catch {
        return new Response("Bad update", { status: 400 });
      }
      ctx.waitUntil(handleUpdate(update, env));
      return new Response("OK", { status: 200 });
    }

    return new Response("Not Found", { status: 404 });
  },
};