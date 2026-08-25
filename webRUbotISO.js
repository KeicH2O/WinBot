// Unified Web logic for Cloudflare Worker & Deno Deploy
// Ported from telegram bots: old-fire-e22d.js, komponent.js, windownloa.js

const TTL_LANGS = 7 * 24 * 3600;
const TTL_LINKS = 24 * 3600;
const BGRefreshThreshold = 4 * 3600;
const LOCALE = "en-US";
const ORG_ID = "y6jn8c31";
const PROFILE_ID = "606624d44113";
const INST_ID = "560dc9f3-1aa5-4a2f-b63c-9e18f8d0e175";
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

const BH = {
  "User-Agent": UA,
  "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
  "Accept-Language": "en-US,en;q=0.9,ru;q=0.8",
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

const AH = {
  "User-Agent": UA,
  "Accept": "application/json, text/plain, */*",
  "Accept-Language": "en-US,en;q=0.9,ru;q=0.8",
  "DNT": "1",
  "Connection": "keep-alive",
  "Sec-Fetch-Dest": "empty",
  "Sec-Fetch-Mode": "cors",
  "Sec-Fetch-Site": "same-origin",
  "X-Requested-With": "XMLHttpRequest"
};

const WIN_VERSIONS = [
  {
    name: "Windows 11",
    dl_page: "https://www.microsoft.com/software-download/windows11",
    releases: [
      {
        label: "25H2 v2 (Build 26200.8037 — 2026.03)",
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
        label: "22H2 v1 (Build 19045.2965 — 2023.05)",
        editions: [
          { name: "Windows 10 Home/Pro/Edu", ids: [2618] }
        ]
      }
    ]
  }
];

const STATIC = {
  server: {
    label: "Windows Server (Eval)",
    items: [
      { name: "Windows Server 2025 Eval (RU)", url: "https://software-static.download.prss.microsoft.com/dbazure/888969d5-f34g-4e03-ac9d-1f9786c66749/26100.1742.240906-0331.ge_release_svc_refresh_SERVER_EVAL_x64FRE_ru-ru.iso" },
      { name: "Windows Server 2022 Eval (RU)", url: "https://software-static.download.prss.microsoft.com/sg/download/888969d5-f34g-4e03-ac9d-1f9786c66749/SERVER_EVAL_x64FRE_ru-ru.iso" },
      { name: "Windows Server 2019 Eval (RU)", url: "https://software-download.microsoft.com/download/pr/17763.737.190906-2324.rs5_release_svc_refresh_SERVER_EVAL_x64FRE_ru-ru_1.iso" },
      { name: "Windows Server 2016 Eval (RU)", url: "https://download.microsoft.com/download/0/D/4/0D41501C-EEBC-4481-8A37-14A56A64BFDA/14393.0.161119-1705.RS1_REFRESH_SERVER_EVAL_X64FRE_RU-RU.ISO" }
    ]
  },
  office: {
    label: "Microsoft Office (пакеты, RU)",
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
    label: "Word / Excel отдельно (RU)",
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
    label: "Media Creation Tool",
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

const COMPONENTS = {
  msvc: {
    label: "Microsoft Visual C++ (MSVC)",
    versions: [
      {
        name: "VC++ 2015–2022",
        links: [
          { arch: "x86", url: "https://aka.ms/vs/17/release/vc_redist.x86.exe" },
          { arch: "x64", url: "https://aka.ms/vs/17/release/vc_redist.x64.exe" },
          { arch: "ARM64", url: "https://aka.ms/vs/17/release/vc_redist.arm64.exe" }
        ]
      },
      {
        name: "VC++ 2013",
        links: [
          { arch: "x86", url: "https://aka.ms/highdpimfc2013x64enu" },
          { arch: "x64", url: "https://aka.ms/highdpimfc2013x86enu" },
          { arch: "ARM", url: "https://download.microsoft.com/download/4/9/b/49bac912-b6ef-4a34-a17c-06673338a7fc/vcredist_arm.exe" }
        ]
      },
      {
        name: "VC++ 2012",
        links: [
          { arch: "x86", url: "https://download.microsoft.com/download/1/6/B/16B06F60-3B20-4FF2-B699-5E9B7962F9AE/VSU_4/vcredist_x86.exe" },
          { arch: "x64", url: "https://download.microsoft.com/download/1/6/B/16B06F60-3B20-4FF2-B699-5E9B7962F9AE/VSU_4/vcredist_x64.exe" },
          { arch: "ARM", url: "https://download.microsoft.com/download/e/c/c/eccd0a46-78bf-4580-804c-ce0b61cf921e/VSU4/vcredist_arm.exe" }
        ]
      },
      {
        name: "VC++ 2010",
        links: [
          { arch: "x86", url: "https://download.microsoft.com/download/1/6/5/165255E7-1014-4D0A-B094-B6A430A6BFFC/vcredist_x86.exe" },
          { arch: "x64", url: "https://download.microsoft.com/download/1/6/5/165255E7-1014-4D0A-B094-B6A430A6BFFC/vcredist_x64.exe" },
          { arch: "IA64", url: "https://download.microsoft.com/download/1/6/5/165255e7-1014-4d0a-b094-b6a430a6bffc/vcredist_ia64.exe" }
        ]
      },
      {
        name: "VC++ 2008",
        links: [
          { arch: "x86", url: "https://download.microsoft.com/download/5/D/8/5D8C65CB-C849-4025-8E95-C3966CAFD8AE/vcredist_x86.exe" },
          { arch: "x64", url: "https://download.microsoft.com/download/5/D/8/5D8C65CB-C849-4025-8E95-C3966CAFD8AE/vcredist_x64.exe" },
          { arch: "IA64", url: "https://download.microsoft.com/download/5/d/8/5d8c65cb-c849-4025-8e95-c3966cafd8ae/vcredist_IA64.exe" }
        ]
      },
      {
        name: "VC++ 2005",
        links: [
          { arch: "x86", url: "https://download.microsoft.com/download/8/b/4/8b42259f-5d70-43f4-ac2e-4b208fd8d66a/vcredist_x86.EXE" },
          { arch: "x64", url: "https://download.microsoft.com/download/8/b/4/8b42259f-5d70-43f4-ac2e-4b208fd8d66a/vcredist_x64.EXE" },
          { arch: "IA64", url: "https://download.microsoft.com/download/8/b/4/8b42259f-5d70-43f4-ac2e-4b208fd8d66a/vcredist_IA64.EXE" }
        ]
      }
    ]
  },
  net_desktop: {
    label: ".NET Desktop Runtime",
    versions: [
      {
        name: ".NET 10 (preview)",
        links: [
          { arch: "x64", url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/10.0.0-preview.7.25380.108/windowsdesktop-runtime-10.0.0-preview.7.25380.108-win-x64.exe" },
          { arch: "x86", url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/10.0.0-preview.7.25380.108/windowsdesktop-runtime-10.0.0-preview.7.25380.108-win-x86.exe" },
          { arch: "ARM64", url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/10.0.0-preview.7.25380.108/windowsdesktop-runtime-10.0.0-preview.7.25380.108-win-arm64.exe" }
        ]
      },
      {
        name: ".NET 9",
        links: [
          { arch: "x64", url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/9.0.8/windowsdesktop-runtime-9.0.8-win-x64.exe" },
          { arch: "x86", url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/9.0.8/windowsdesktop-runtime-9.0.8-win-x86.exe" },
          { arch: "ARM64", url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/9.0.8/windowsdesktop-runtime-9.0.8-win-arm64.exe" }
        ]
      },
      {
        name: ".NET 8",
        links: [
          { arch: "x64", url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/8.0.19/windowsdesktop-runtime-8.0.19-win-x64.exe" },
          { arch: "x86", url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/8.0.19/windowsdesktop-runtime-8.0.19-win-x86.exe" },
          { arch: "ARM64", url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/8.0.19/windowsdesktop-runtime-8.0.19-win-arm64.exe" }
        ]
      },
      {
        name: ".NET 7",
        links: [
          { arch: "x64", url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/7.0.20/windowsdesktop-runtime-7.0.20-win-x64.exe" },
          { arch: "x86", url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/7.0.20/windowsdesktop-runtime-7.0.20-win-x86.exe" },
          { arch: "ARM64", url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/7.0.20/windowsdesktop-runtime-7.0.20-win-arm64.exe" }
        ]
      },
      {
        name: ".NET 6",
        links: [
          { arch: "x64", url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/6.0.36/windowsdesktop-runtime-6.0.36-win-x64.exe" },
          { arch: "x86", url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/6.0.36/windowsdesktop-runtime-6.0.36-win-x86.exe" },
          { arch: "ARM64", url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/6.0.36/windowsdesktop-runtime-6.0.36-win-arm64.exe" }
        ]
      },
      {
        name: ".NET 5",
        links: [
          { arch: "x64", url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/5.0.17/windowsdesktop-runtime-5.0.17-win-x64.exe" },
          { arch: "x86", url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/5.0.17/windowsdesktop-runtime-5.0.17-win-x86.exe" },
          { arch: "ARM64", url: "https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/5.0.17/windowsdesktop-runtime-5.0.17-win-arm64.exe" }
        ]
      },
      {
        name: "Core 3.1",
        links: [
          { arch: "x64", url: "https://download.visualstudio.microsoft.com/download/pr/b92958c6-ae36-4efa-aafe-569fced953a5/1654639ef3b20eb576174c1cc200f33a/windowsdesktop-runtime-3.1.32-win-x64.exe" },
          { arch: "x86", url: "https://download.visualstudio.microsoft.com/download/pr/3f353d2c-0431-48c5-bdf6-fbbe8f901bb5/542a4af07c1df5136a98a1c2df6f3d62/windowsdesktop-runtime-3.1.32-win-x86.exe" }
        ]
      },
      {
        name: "Core 3.0",
        links: [
          { arch: "x64", url: "https://download.visualstudio.microsoft.com/download/pr/c525a2bb-6e98-4e6e-849e-45241d0db71c/d21612f02b9cae52fa50eb54de905986/windowsdesktop-runtime-3.0.3-win-x64.exe" },
          { arch: "x86", url: "https://download.visualstudio.microsoft.com/download/pr/e312618d-85c4-4cad-b660-569b5522eca9/e951e76ebe011b5d3ea1289ef68e8281/windowsdesktop-runtime-3.0.3-win-x86.exe" }
        ]
      },
      {
        name: "Core 2.2",
        links: [
          { arch: "x64", url: "https://builds.dotnet.microsoft.com/dotnet/Runtime/2.2.8/dotnet-runtime-2.2.8-win-x64.exe" },
          { arch: "x86", url: "https://builds.dotnet.microsoft.com/dotnet/Runtime/2.2.8/dotnet-runtime-2.2.8-win-x86.exe" }
        ]
      },
      {
        name: "Core 2.1",
        links: [
          { arch: "x64", url: "https://builds.dotnet.microsoft.com/dotnet/Runtime/2.1.30/dotnet-runtime-2.1.30-win-x64.exe" },
          { arch: "x86", url: "https://builds.dotnet.microsoft.com/dotnet/Runtime/2.1.30/dotnet-runtime-2.1.30-win-x86.exe" }
        ]
      },
      {
        name: "Core 2.0",
        links: [
          { arch: "x64", url: "https://builds.dotnet.microsoft.com/dotnet/Runtime/2.0.9/dotnet-runtime-2.0.9-win-x64.exe" },
          { arch: "x86", url: "https://builds.dotnet.microsoft.com/dotnet/Runtime/2.0.9/dotnet-runtime-2.0.9-win-x86.exe" }
        ]
      },
      {
        name: "Core 1.1",
        links: [
          { arch: "x64", url: "https://builds.dotnet.microsoft.com/dotnet/Runtime/1.1.13/dotnet-win-x64.1.1.13.exe" },
          { arch: "x86", url: "https://builds.dotnet.microsoft.com/dotnet/Runtime/1.1.13/dotnet-win-x86.1.1.13.exe" }
        ]
      },
      {
        name: "Core 1.0",
        links: [
          { arch: "x64", url: "https://builds.dotnet.microsoft.com/dotnet/Runtime/1.0.16/dotnet-win-x64.1.0.16.exe" },
          { arch: "x86", url: "https://builds.dotnet.microsoft.com/dotnet/Runtime/1.0.16/dotnet-win-x86.1.0.16.exe" }
        ]
      }
    ]
  },
  net_framework: {
    label: ".NET Framework",
    versions: [
      {
        name: "4.8.1",
        links: [
          { arch: "Онлайн", url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net481-web-installer" },
          { arch: "Офлайн", url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net481-offline-installer" }
        ]
      },
      {
        name: "4.8",
        links: [
          { arch: "Онлайн", url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net48-web-installer" },
          { arch: "Офлайн", url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net48-offline-installer" }
        ]
      },
      {
        name: "4.7.2",
        links: [
          { arch: "Онлайн", url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net472-web-installer" },
          { arch: "Офлайн", url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net472-offline-installer" }
        ]
      },
      {
        name: "4.7.1",
        links: [
          { arch: "Онлайн", url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net471-web-installer" },
          { arch: "Офлайн", url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net471-offline-installer" }
        ]
      },
      {
        name: "4.7",
        links: [
          { arch: "Онлайн", url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net47-web-installer" },
          { arch: "Офлайн", url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net47-offline-installer" }
        ]
      },
      {
        name: "4.6.2",
        links: [
          { arch: "Онлайн", url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net462-web-installer" },
          { arch: "Офлайн", url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net462-offline-installer" }
        ]
      },
      {
        name: "4.6.1",
        links: [
          { arch: "Онлайн", url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net461-web-installer" },
          { arch: "Офлайн", url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net461-offline-installer" }
        ]
      },
      {
        name: "4.6",
        links: [
          { arch: "Онлайн", url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net46-web-installer" },
          { arch: "Офлайн", url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net46-offline-installer" }
        ]
      },
      {
        name: "4.5.2",
        links: [
          { arch: "Онлайн", url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net452-web-installer" },
          { arch: "Офлайн", url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net452-offline-installer" }
        ]
      },
      {
        name: "4.5.1",
        links: [
          { arch: "Онлайн", url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net451-web-installer" },
          { arch: "Офлайн", url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net451-offline-installer" }
        ]
      },
      {
        name: "4.5",
        links: [
          { arch: "Онлайн", url: "https://download.microsoft.com/download/B/A/4/BA4A7E71-2906-4B2D-A0E1-80CF16844F5F/dotNetFx45_Full_setup.exe" }
        ]
      },
      {
        name: "4.0",
        links: [
          { arch: "Онлайн", url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net40-web-installer" },
          { arch: "Офлайн", url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net40-offline-installer" }
        ]
      },
      {
        name: "3.5 SP1",
        links: [
          { arch: "Онлайн", url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net35-sp1-web-installer" },
          { arch: "Офлайн", url: "https://dotnet.microsoft.com/ru-ru/download/dotnet-framework/thank-you/net35-sp1-offline-installer" }
        ]
      }
    ]
  },
  directx: {
    label: "DirectX",
    versions: [
      {
        name: "DirectX Web Installer",
        links: [
          { arch: "Скачать Web-установщик DirectX", url: "https://download.microsoft.com/download/1/7/1/1718ccc4-6315-4d8e-9543-8e28a4e18c4c/dxwebsetup.exe" }
        ]
      }
    ]
  }
};

class CookieJar {
  constructor() {
    this.cookies = new Map();
  }
  collect(response) {
    if (!response || !response.headers) return;
    if (typeof response.headers.getSetCookie === "function") {
      for (const h of response.headers.getSetCookie()) {
        this.collectRaw(h);
      }
    } else {
      this.collectRaw(response.headers.get("set-cookie"));
    }
  }
  collectRaw(raw) {
    if (!raw) return;
    const headers = Array.isArray(raw) ? raw : [raw];
    for (const h of headers) {
      if (!h) continue;
      // Split on commas that are followed by key=val, avoiding HTTP date strings (e.g. Expires=Mon, 25 Aug 2026)
      const entries = h.split(/,\s*(?=[A-Za-z0-9_\-%]+=[^;])/);
      for (const entry of entries) {
        const pair = entry.split(";")[0].trim();
        const eq = pair.indexOf("=");
        if (eq > 0) {
          const name = pair.slice(0, eq).trim();
          const val = pair.slice(eq + 1).trim();
          const reserved = ["expires", "max-age", "path", "domain", "samesite", "secure", "httponly"];
          if (name && !reserved.includes(name.toLowerCase())) {
            this.cookies.set(name, val);
          }
        }
      }
    }
  }
  header() {
    return Array.from(this.cookies.entries()).map(([k, v]) => `${k}=${v}`).join("; ");
  }
  has() {
    return this.cookies.size > 0;
  }
}

function getEnvVar(env, key) {
  if (env && env[key]) return env[key];
  if (typeof Deno !== "undefined" && Deno.env && Deno.env.get) return Deno.env.get(key) || "";
  if (typeof process !== "undefined" && process.env) return process.env[key] || "";
  return "";
}

async function doFetch(url, init, viaProxy, env) {
  const proxyUrl = getEnvVar(env, "DENO_PROXY_URL");
  const proxySecret = getEnvVar(env, "DENO_PROXY_SECRET");

  if (!viaProxy || !proxyUrl) {
    const r = await fetch(url, {
      method: init.method || "GET",
      headers: init.headers,
      redirect: init.redirect || "follow",
      signal: AbortSignal.timeout(15000)
    });
    const text = await r.text().catch(() => "");
    return {
      status: r.status,
      location: r.headers.get("location"),
      setCookie: typeof r.headers.getSetCookie === "function" ? r.headers.getSetCookie() : r.headers.get("set-cookie"),
      text
    };
  }

  const resp = await fetch(proxyUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Proxy-Secret": proxySecret || ""
    },
    body: JSON.stringify({
      url,
      method: init.method || "GET",
      headers: init.headers || {},
      redirect: init.redirect || "follow"
    }),
    signal: AbortSignal.timeout(20000)
  });

  if (!resp.ok) throw new Error(`PROXY_HTTP_${resp.status}`);
  const data = await resp.json();
  if (data.error) throw new Error(`PROXY_ERROR: ${data.error}`);
  return {
    status: data.status,
    location: data.location,
    setCookie: data.setCookie,
    text: data.body
  };
}

async function shouldSkipDirect(kv) {
  if (!kv) return false;
  try {
    return (await kv.get("proxy_required")) === "1";
  } catch {
    return false;
  }
}

async function markProxyRequired(kv) {
  if (!kv) return;
  try {
    await kv.put("proxy_required", "1", { expirationTtl: 600 });
  } catch {}
}

async function kvGet(kv, key, ttl) {
  if (!kv) return null;
  try {
    const raw = await kv.get(key);
    if (!raw) return null;
    const entry = JSON.parse(raw);
    if (Math.floor(Date.now() / 1000) - entry.created_at > ttl) return null;
    return { data: entry.data, created_at: entry.created_at };
  } catch {
    return null;
  }
}

async function kvSet(kv, key, value, ttl) {
  if (!kv) return;
  try {
    const entry = { data: value, created_at: Math.floor(Date.now() / 1000) };
    await kv.put(key, JSON.stringify(entry), { expirationTtl: ttl });
  } catch {}
}

async function preVisit(url, jar, viaProxy, env) {
  try {
    const h = { ...BH };
    if (jar.has()) h["Cookie"] = jar.header();
    const r = await doFetch(url, { headers: h, redirect: "follow" }, viaProxy, env);
    jar.collectRaw(r.setCookie);
  } catch {}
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
  } catch {}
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
  if (!text) return false;
  const t = String(text).toLowerCase();
  return (
    t.includes("715-123130") ||
    t.includes("sentinel") ||
    t.includes("unable to complete your request") ||
    t.includes("we are unable to complete your request at this time")
  );
}

function parseApiResp(body) {
  if (isSentinelBlock(body)) throw new Error("BLOCKED_715");
  if (!body || body.trim().length === 0) throw new Error("EMPTY_RESPONSE");
  const t = body.trim();
  if (t.startsWith("<")) {
    throw new Error(`HTML_RESPONSE: ${body.replace(/<[^>]+>/g, " ").trim().slice(0, 200)}`);
  }
  try {
    const p = JSON.parse(body);
    if (typeof p === "object" && p !== null) return p;
  } catch {}
  throw new Error(`Неожиданный ответ: ${body.slice(0, 120)}`);
}

async function fetchLanguagesImpl(vi, editionIds, viaProxy, env) {
  const referer = WIN_VERSIONS[vi].dl_page;
  const langs = {};
  const jar = new CookieJar();
  await preVisit(referer, jar, viaProxy, env);
  await new Promise((r) => setTimeout(r, 800 + Math.random() * 800));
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
      if (attempt > 0) await new Promise((r) => setTimeout(r, 1500));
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
    if (si < editionIds.length - 1) await new Promise((r) => setTimeout(r, 400 + Math.random() * 400));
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
  const proxyUrl = getEnvVar(env, "DENO_PROXY_URL");
  let result;
  if (skipDirect && proxyUrl) {
    result = await fetchLanguagesImpl(vi, editionIds, true, env);
  } else {
    try {
      result = await fetchLanguagesImpl(vi, editionIds, false, env);
    } catch (e) {
      if (String(e).includes("BLOCKED_715") && proxyUrl) {
        console.error("[PROXY] Sentinel-блок на прямом запросе языков, переключаюсь на Прокси...");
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
    const skuUrl = `https://www.microsoft.com/software-download-connector/api/getskuinformationbyproductedition?profile=${PROFILE_ID}&productEditionId=${eid}&SKU=undefined&friendlyFileName=undefined&Locale=${LOCALE}&sessionID=${sid}`;
    let skuId = null;
    for (let attempt = 0; attempt < 2; attempt++) {
      if (attempt > 0) await new Promise((r) => setTimeout(r, 1500));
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
        lastErr = `SKU не найден для ${lang.name}`;
      } catch (e) {
        const msg = String(e);
        if (msg.includes("BLOCKED_715")) throw new Error("BLOCKED_715");
        lastErr = msg;
      }
    }
    if (!skuId) {
      continue;
    }
    if (jar.has()) apiH["Cookie"] = jar.header();
    const dlUrl = `https://www.microsoft.com/software-download-connector/api/GetProductDownloadLinksBySku?profile=${PROFILE_ID}&productEditionId=undefined&SKU=${skuId}&friendlyFileName=undefined&Locale=${LOCALE}&sessionID=${sid}`;
    for (let attempt = 0; attempt < 2; attempt++) {
      if (attempt > 0) await new Promise((r) => setTimeout(r, 1500));
      try {
        const r = await doFetch(dlUrl, { headers: apiH }, viaProxy, env);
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
    if (eid < editionIds.length - 1) await new Promise((r) => setTimeout(r, 500 + Math.random() * 500));
  }
  if (!links.length) throw new Error(lastErr || "EMPTY_LINKS");
  links.sort((a, b2) => ["x64", "x86", "ARM64"].indexOf(a.arch) - ["x64", "x86", "ARM64"].indexOf(b2.arch));
  return links;
}

async function fetchLinksFromMS(kv, vi, editionIds, lang, ck, env) {
  const skipDirect = await shouldSkipDirect(kv);
  const proxyUrl = getEnvVar(env, "DENO_PROXY_URL");
  let links;
  if (skipDirect && proxyUrl) {
    links = await fetchLinksFromMSImpl(vi, editionIds, lang, true, env);
  } else {
    try {
      links = await fetchLinksFromMSImpl(vi, editionIds, lang, false, env);
    } catch (e) {
      if (String(e).includes("BLOCKED_715") && proxyUrl) {
        console.error("[PROXY] Sentinel-блок на прямом запросе ссылок, переключаюсь на Прокси...");
        await markProxyRequired(kv);
        links = await fetchLinksFromMSImpl(vi, editionIds, lang, true, env);
      } else {
        throw e;
      }
    }
  }
  const result = { links, created_at: Math.floor(Date.now() / 1000) };
  await kvSet(kv, ck, result, TTL_LINKS);
  return result;
}

async function fetchLinks(kv, vi, ri, ei, lang, ctx, env) {
  const ck = `link:${vi}:${ri}:${lang.name}`;
  const cached = await kvGet(kv, ck, TTL_LINKS);
  if (cached) {
    const age = Math.floor(Date.now() / 1000) - cached.created_at;
    if (ctx && ctx.waitUntil && age > TTL_LINKS - BGRefreshThreshold) {
      const editionIds2 = WIN_VERSIONS[vi].releases[ri].editions[ei].ids;
      ctx.waitUntil(fetchLinksFromMS(kv, vi, editionIds2, lang, ck, env));
    }
    return cached.data;
  }
  const editionIds = WIN_VERSIONS[vi].releases[ri].editions[ei].ids;
  return fetchLinksFromMS(kv, vi, editionIds, lang, ck, env);
}

const DONATE_TEXT_HTML = `
<div class="space-y-4">
  <div class="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
    <h4 class="font-semibold text-emerald-400 mb-2">💳 Через банковскую карту</h4>
    <a href="https://yoomoney.ru/fundraise/1H3JR6SC0ON.260412" target="_blank" class="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 transition text-white rounded-lg font-medium shadow-lg shadow-emerald-600/20">
      Оплатить через YooMoney
    </a>
  </div>

  <div class="space-y-3">
    <h4 class="font-semibold text-zinc-300">🪙 Криптовалюты</h4>

    <div class="p-3 bg-zinc-800/50 border border-zinc-700/50 rounded-xl space-y-1">
      <div class="text-xs text-zinc-400 font-medium">TON Блокчейн (TON, Notcoin, USDT, Dogs и др.):</div>
      <div class="flex items-center justify-between gap-2">
        <code class="text-xs font-mono text-zinc-200 select-all break-all">UQARgaMSvODHBT9YNnf1m6gLL-Lmat64KV0IBTWOOXwiNkDp</code>
        <button onclick="copyText('UQARgaMSvODHBT9YNnf1m6gLL-Lmat64KV0IBTWOOXwiNkDp', this)" class="text-xs text-sky-400 hover:text-sky-300 font-semibold px-2 py-1 bg-zinc-700/50 rounded hover:bg-zinc-700 transition">Copy</button>
      </div>
    </div>

    <div class="p-3 bg-zinc-800/50 border border-zinc-700/50 rounded-xl space-y-1">
      <div class="text-xs text-zinc-400 font-medium">🧾 TRC20 USDT:</div>
      <div class="flex items-center justify-between gap-2">
        <code class="text-xs font-mono text-zinc-200 select-all break-all">TDZEdxy9zFxHAE4bvsZeL8Ytbyw922kd3Y</code>
        <button onclick="copyText('TDZEdxy9zFxHAE4bvsZeL8Ytbyw922kd3Y', this)" class="text-xs text-sky-400 hover:text-sky-300 font-semibold px-2 py-1 bg-zinc-700/50 rounded hover:bg-zinc-700 transition">Copy</button>
      </div>
    </div>

    <div class="p-3 bg-zinc-800/50 border border-zinc-700/50 rounded-xl space-y-1">
      <div class="text-xs text-zinc-400 font-medium">🧾 ERC20 (USDT / ETH / XAUT):</div>
      <div class="flex items-center justify-between gap-2">
        <code class="text-xs font-mono text-zinc-200 select-all break-all">0xA42145FACc44E0b31Df2569B85846a7fA8DEed55</code>
        <button onclick="copyText('0xA42145FACc44E0b31Df2569B85846a7fA8DEed55', this)" class="text-xs text-sky-400 hover:text-sky-300 font-semibold px-2 py-1 bg-zinc-700/50 rounded hover:bg-zinc-700 transition">Copy</button>
      </div>
    </div>

    <div class="p-3 bg-zinc-800/50 border border-zinc-700/50 rounded-xl space-y-1">
      <div class="text-xs text-zinc-400 font-medium">₿ BTC:</div>
      <div class="flex items-center justify-between gap-2">
        <code class="text-xs font-mono text-zinc-200 select-all break-all">bc1qteffasa377wy5r9hx7cwu3saf7lp077hyp2wxj</code>
        <button onclick="copyText('bc1qteffasa377wy5r9hx7cwu3saf7lp077hyp2wxj', this)" class="text-xs text-sky-400 hover:text-sky-300 font-semibold px-2 py-1 bg-zinc-700/50 rounded hover:bg-zinc-700 transition">Copy</button>
      </div>
    </div>
  </div>
</div>
`;

const makeHtmlPage = () => {
  let html = `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>myWEBpc — Загрузка Windows, Office и Компонентов</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Inter', sans-serif; }
  </style>
</head>
<body class="bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 text-zinc-100 min-h-screen selection:bg-sky-500 selection:text-white">

  <!-- Header -->
  <header class="border-b border-zinc-800/80 bg-zinc-900/40 backdrop-blur-md sticky top-0 z-50">
    <div class="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <div>
          <h1 class="text-lg font-bold tracking-tight text-zinc-100 flex items-center gap-2">
            KeicH2O <span class="text-xs bg-sky-500/10 text-sky-400 border border-sky-500/20 px-2 py-0.5 rounded-full font-semibold">Web Hub</span>
          </h1>
          <p class="text-xs text-zinc-400">Официальные загрузки с серверов Microsoft & Активация</p>
        </div>
      </div>
      <div class="flex items-center gap-3">
        <a href="https://t.me/mywebpc" target="_blank" class="text-xs font-semibold px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 transition rounded-lg text-zinc-300 border border-zinc-700/50 flex items-center gap-1.5">
          <svg class="w-3.5 h-3.5 text-sky-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.11.02-1.93 1.23-5.46 3.62-.51.35-.98.53-1.4.52-.46-.01-1.35-.26-2.01-.48-.81-.27-1.46-.42-1.4-.88.03-.24.37-.49 1.02-.75 4-.1.73-1.74 5.91-3.92.93-.38 1.94-.57 2.07-.57.28 0 .37.05.47.16.09.11.13.25.11.45z"/></svg>
          Канал Telegram
        </a>
        <a href="https://t.me/mywebpc_QA" target="_blank" class="text-xs font-semibold px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 transition rounded-lg text-zinc-300 border border-zinc-700/50 flex items-center gap-1.5">
          Чат Помощь QA
        </a>
      </div>
    </div>
  </header>

  <!-- Hero Info Box -->
  <section class="max-w-6xl mx-auto px-4 pt-8">
    <div class="relative overflow-hidden p-6 rounded-2xl bg-gradient-to-r from-sky-950/40 to-indigo-950/40 border border-sky-500/10">
      <div class="absolute -right-16 -bottom-16 w-48 h-48 bg-sky-500/10 rounded-full blur-3xl"></div>
      <h3 class="text-xl font-bold text-sky-400 mb-2">Официальные ISO образы напрямую от Microsoft</h3>
      <p class="text-sm text-zinc-300 max-w-3xl leading-relaxed">
        Все ссылки генерируются на лету непосредственно с серверов Microsoft и действуют в течение 24 часов.
      </p>
    </div>
  </section>

  <!-- Navigation Tabs -->
  <main class="max-w-6xl mx-auto px-4 py-8">
    <div class="flex flex-wrap gap-2 border-b border-zinc-800 pb-4 mb-8">
      <button onclick="switchTab('win_iso')" id="tab-win_iso" class="px-4 py-2 text-sm font-semibold rounded-lg bg-sky-600 text-white shadow-lg shadow-sky-600/20 transition">
        💿 Windows 10 / 11
      </button>
      <button onclick="switchTab('static_soft')" id="tab-static_soft" class="px-4 py-2 text-sm font-semibold rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 transition">
        💼 Server / Office / MCT
      </button>
      <button onclick="switchTab('components')" id="tab-components" class="px-4 py-2 text-sm font-semibold rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 transition">
        🧩 Компоненты (VC++, .NET)
      </button>
      <button onclick="switchTab('activation')" id="tab-activation" class="px-4 py-2 text-sm font-semibold rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 transition">
        🔑 Активация на странице
      </button>
      <button onclick="switchTab('donate')" id="tab-donate" class="px-4 py-2 text-sm font-semibold rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 transition">
        💝 Задонатить проекту
      </button>
    </div>

    <!-- TAB: Windows Dynamic ISO -->
    <section id="content-win_iso" class="tab-content block space-y-6">
      <div class="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-6 space-y-6">
        <h2 class="text-lg font-bold text-zinc-100 flex items-center gap-2">
          <span>💿</span> Получение ссылок Windows 10 / 11 ISO
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <!-- Step 1: Version Selection -->
          <div class="space-y-2">
            <label class="block text-xs font-semibold uppercase tracking-wider text-zinc-400">1. Выберите версию Windows</label>
            <select id="win-version" onchange="onVersionChange()" class="w-full bg-zinc-800/80 border border-zinc-700 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-sky-500 transition">
              <option value="">-- Выберите версию --</option>
              <option value="0">Windows 11</option>
              <option value="1">Windows 10</option>
            </select>
          </div>

          <!-- Step 2: Release Selection -->
          <div class="space-y-2">
            <label class="block text-xs font-semibold uppercase tracking-wider text-zinc-400">2. Выберите релиз / сборку</label>
            <select id="win-release" onchange="onReleaseChange()" disabled class="w-full bg-zinc-800/50 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-500 focus:outline-none transition">
              <option value="">-- Сначала выберите версию --</option>
            </select>
          </div>

          <!-- Step 3: Edition Selection -->
          <div class="space-y-2">
            <label class="block text-xs font-semibold uppercase tracking-wider text-zinc-400">3. Выберите редакцию</label>
            <select id="win-edition" onchange="onEditionChange()" disabled class="w-full bg-zinc-800/50 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-500 focus:outline-none transition">
              <option value="">-- Сначала выберите релиз --</option>
            </select>
          </div>
        </div>

        <!-- Language and download links area -->
        <div id="dynamic-download-area" class="border-t border-zinc-800/60 pt-6 hidden space-y-6">
          <div class="flex items-center gap-4">
            <div class="h-8 w-8 rounded-full bg-sky-500/10 flex items-center justify-center text-sky-400">
              🌍
            </div>
            <div>
              <h4 class="font-bold text-zinc-200">Выберите язык и скачайте ISO образ</h4>
              <p class="text-xs text-zinc-400">Русский язык по умолчанию будет предложен первым</p>
            </div>
          </div>

          <div class="p-4 bg-zinc-950/40 rounded-xl border border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <div class="w-full md:w-1/3 space-y-1.5">
              <label class="text-xs text-zinc-400 font-medium">Язык интерфейса</label>
              <select id="win-language" onchange="onLanguageChange()" class="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none">
                <!-- Loaded dynamically -->
              </select>
            </div>

            <!-- Loader / Link container -->
            <div id="links-container" class="w-full md:w-2/3 flex flex-wrap gap-3 items-center justify-end">
              <!-- Dynamically populated or loader -->
            </div>
          </div>
        </div>

        <div id="error-message-box" class="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-sm hidden space-y-2">
          <!-- Populated if MS blocked IP or API failed -->
        </div>
      </div>
    </section>

    <!-- TAB: Static Soft (Server / Office / MCT) -->
    <section id="content-static_soft" class="tab-content hidden space-y-8">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- Windows Server Eval -->
        <div class="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-6 space-y-4">
          <h3 class="text-lg font-bold text-zinc-100 flex items-center gap-2">
            <span>🖥️</span> Windows Server (Eval ISO)
          </h3>
          <p class="text-xs text-zinc-400">Официальные ознакомительные версии Windows Server на 180 дней.</p>
          <div class="space-y-2" id="server-list"></div>
        </div>

        <!-- Media Creation Tools -->
        <div class="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-6 space-y-4">
          <h3 class="text-lg font-bold text-zinc-100 flex items-center gap-2">
            <span>🛠️</span> Media Creation Tool (MCT)
          </h3>
          <p class="text-xs text-zinc-400">Утилиты от Microsoft для создания загрузочных флешек.</p>
          <div class="space-y-2 h-[280px] overflow-y-auto pr-2" id="mct-list"></div>
        </div>

        <!-- Microsoft Office Full Packages -->
        <div class="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-6 space-y-4 md:col-span-2">
          <h3 class="text-lg font-bold text-zinc-100 flex items-center gap-2">
            <span>💼</span> Microsoft Office (Офлайн-установщики .img)
          </h3>
          <p class="text-xs text-zinc-400">Оригинальные пакеты Microsoft Office со всеми приложениями (Word, Excel, PowerPoint, Outlook).</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3" id="office-list"></div>
        </div>

        <!-- Microsoft Office Standalone Apps -->
        <div class="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-6 space-y-4 md:col-span-2">
          <h3 class="text-lg font-bold text-zinc-100 flex items-center gap-2">
            <span>📝</span> Word / Excel отдельно (Офлайн .img)
          </h3>
          <p class="text-xs text-zinc-400">Скачивайте только нужные приложения отдельно, если не требуется весь офисный пакет.</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3" id="office-apps-list"></div>
        </div>
      </div>
    </section>

    <!-- TAB: System Components -->
    <section id="content-components" class="tab-content hidden space-y-8">
      <div class="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-6 space-y-6">
        <h2 class="text-lg font-bold text-zinc-100 flex items-center gap-2">
          <span>🧩</span> Системные компоненты Windows
        </h2>
        <p class="text-sm text-zinc-400">
          Сборник необходимых библиотек и системных пакетов .NET, C++ Redistributable и DirectX.
        </p>

        <!-- Sub Tabs inside Components -->
        <div class="flex flex-wrap gap-2 border-b border-zinc-800 pb-3">
          <button onclick="switchSubTab('msvc')" id="subtab-msvc" class="px-3 py-1.5 text-xs font-semibold rounded-lg bg-zinc-800 text-sky-400 transition">
            Visual C++ Redist
          </button>
          <button onclick="switchSubTab('net_desktop')" id="subtab-net_desktop" class="px-3 py-1.5 text-xs font-semibold rounded-lg text-zinc-400 hover:bg-zinc-800 transition">
            .NET Desktop Runtime
          </button>
          <button onclick="switchSubTab('net_framework')" id="subtab-net_framework" class="px-3 py-1.5 text-xs font-semibold rounded-lg text-zinc-400 hover:bg-zinc-800 transition">
            .NET Framework
          </button>
          <button onclick="switchSubTab('directx')" id="subtab-directx" class="px-3 py-1.5 text-xs font-semibold rounded-lg text-zinc-400 hover:bg-zinc-800 transition">
            DirectX Setup
          </button>
        </div>

        <!-- Components List area -->
        <div id="components-list-container" class="space-y-4">
          <!-- Dynamic Content -->
        </div>
      </div>
    </section>

    <!-- TAB: Activation Guide on-page -->
    <section id="content-activation" class="tab-content hidden space-y-6">
      <div class="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-6 space-y-6">
        <h2 class="text-xl font-bold text-zinc-100 flex items-center gap-2">
          <span>🔑</span> Моментальная активация Windows / Office прямо на странице
        </h2>
        <p class="text-sm text-zinc-400 leading-relaxed">
          Официальные решения с открытым исходным кодом.
        </p>

        <!-- Script 1: MAS (Microsoft Activation Scripts) -->
        <div class="p-5 bg-zinc-950/50 rounded-xl border border-zinc-800 space-y-4">
          <div class="flex items-center justify-between flex-wrap gap-2">
            <h4 class="font-bold text-sky-400 flex items-center gap-2">
              <span>🌟</span> Способ №1: Microsoft Activation Scripts (MAS) — HWID / KMS38 / KMS
            </h4>
            <span class="text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded">Рекомендуемый</span>
          </div>
          <p class="text-xs text-zinc-300">
            Этот метод активирует любую версию Windows 10/11 навсегда (HWID привязка к материнской плате) и Office 2016-2024 на 180 дней с автопродлением.
          </p>
          <div class="space-y-2">
            <div class="text-xs font-semibold text-zinc-400">Инструкция по запуску:</div>
            <ol class="text-xs text-zinc-300 list-decimal pl-5 space-y-1">
              <li>Нажмите правой кнопкой мыши по меню «Пуск» и выберите <b>PowerShell</b> или <b>Терминал (Администратор)</b>.</li>
              <li>Скопируйте команду ниже, вставьте её в консоль и нажмите <b>Enter</b>.</li>
              <li>В открывшемся интерактивном меню выберите нужный пункт (напр., 1 — для активации Windows навсегда, 2 — для Office).</li>
            </ol>
          </div>
          <div class="flex items-center justify-between gap-3 bg-zinc-900 p-3 rounded-lg border border-zinc-800 font-mono text-sm overflow-x-auto">
            <code id="cmd-mas" class="text-sky-300 select-all whitespace-nowrap">irm https://get.activated.win | iex</code>
            <button onclick="copyText('irm https://get.activated.win | iex', this)" class="px-3 py-1 bg-zinc-800 hover:bg-zinc-700 text-sky-400 hover:text-sky-300 font-bold text-xs rounded transition flex items-center gap-1">Копировать</button>
          </div>
        </div>

        <!-- Script 2: Manual KMS Activation -->
        <div class="p-5 bg-zinc-950/50 rounded-xl border border-zinc-800 space-y-4">
          <h4 class="font-bold text-indigo-400 flex items-center gap-2">
            <span>💻</span> Способ №2: Ручная активация Windows через KMS сервер
          </h4>
          <p class="text-xs text-zinc-300">
            Для корпоративных сетей или классической активации через встроенный инструмент Windows «slmgr».
          </p>
          <div class="space-y-3">
            <div class="space-y-1">
              <div class="text-xs text-zinc-400">Шаг 1: Установка KMS ключа (на примере Windows 10/11 Pro)</div>
              <div class="flex items-center justify-between gap-3 bg-zinc-900 p-2.5 rounded-lg border border-zinc-800 font-mono text-xs">
                <code class="text-zinc-300">slmgr /ipk W269N-WFGWX-YVC9B-4J6C9-T83GX</code>
                <button onclick="copyText('slmgr /ipk W269N-WFGWX-YVC9B-4J6C9-T83GX', this)" class="text-sky-400 font-bold hover:underline">Copy</button>
              </div>
            </div>

            <div class="space-y-1">
              <div class="text-xs text-zinc-400">Шаг 2: Указание KMS сервера</div>
              <div class="flex items-center justify-between gap-3 bg-zinc-900 p-2.5 rounded-lg border border-zinc-800 font-mono text-xs">
                <code class="text-zinc-300">slmgr /skms kms.digiboy.ir</code>
                <button onclick="copyText('slmgr /skms kms.digiboy.ir', this)" class="text-sky-400 font-bold hover:underline">Copy</button>
              </div>
            </div>

            <div class="space-y-1">
              <div class="text-xs text-zinc-400">Шаг 3: Выполнение активации</div>
              <div class="flex items-center justify-between gap-3 bg-zinc-900 p-2.5 rounded-lg border border-zinc-800 font-mono text-xs">
                <code class="text-zinc-300">slmgr /ato</code>
                <button onclick="copyText('slmgr /ato', this)" class="text-sky-400 font-bold hover:underline">Copy</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- TAB: Donate Project -->
    <section id="content-donate" class="tab-content hidden space-y-6">
      <div class="bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-6 space-y-6">
        <h2 class="text-xl font-bold text-zinc-100 flex items-center gap-2">
          <span>💝</span> Поддержать проект KeicH2O
        </h2>
        <p class="text-sm text-zinc-400 leading-relaxed">
          Создание и поддержка этого веб-сервиса, а также оплата Прокси серверов для бесперебойного обхода ограничений Microsoft, требуют затрат.
        </p>

        <div id="donate-addresses-box">
          <!-- Filled dynamically -->
        </div>
      </div>
    </section>
  </main>

  <!-- Footer -->
  <footer class="border-t border-zinc-800/80 bg-zinc-950 mt-16 py-8 text-zinc-500 text-xs">
    <div class="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p>© ${new Date().getFullYear()} myWEBpc Web Hub. Все права защищены. Напрямую с серверов Microsoft.</p>
      <div class="flex items-center gap-4">
        <a href="https://t.me/mywebpc_QA" target="_blank" class="hover:text-zinc-300 transition">Помощь</a>
        <span>•</span>
        <a href="https://mywebpc.ru" target="_blank" class="hover:text-zinc-300 transition">Блог myWEBpc</a>
      </div>
    </div>
  </footer>

  <script>
    const WIN_VERSIONS = ${JSON.stringify(WIN_VERSIONS)};
    const STATIC_SOFT = ${JSON.stringify(STATIC)};
    const COMPONENTS = ${JSON.stringify(COMPONENTS)};
    const DONATE_HTML = ${JSON.stringify(DONATE_TEXT_HTML)};

    document.addEventListener("DOMContentLoaded", () => {
      renderStaticList("server", "server-list");
      renderStaticList("mct", "mct-list");
      renderStaticList("office", "office-list", true);
      renderStaticList("office_apps", "office-apps-list", true);
      document.getElementById("donate-addresses-box").innerHTML = DONATE_HTML;
      switchSubTab("msvc");
    });

    function copyText(text, btn) {
      navigator.clipboard.writeText(text).then(() => {
        const oldText = btn.innerText;
        btn.innerText = "Скопировано!";
        btn.classList.add("bg-emerald-600", "text-white");
        setTimeout(() => {
          btn.innerText = oldText;
          btn.classList.remove("bg-emerald-600", "text-white");
        }, 2000);
      });
    }

    function switchTab(tabId) {
      document.querySelectorAll(".tab-content").forEach(el => el.classList.add("hidden"));
      document.querySelectorAll(".tab-content").forEach(el => el.classList.remove("block"));

      document.querySelectorAll("[id^='tab-']").forEach(btn => {
        btn.classList.remove("bg-sky-600", "text-white", "shadow-lg", "shadow-sky-600/20");
        btn.classList.add("text-zinc-400", "hover:text-zinc-200", "hover:bg-zinc-800/50");
      });

      const target = document.getElementById("content-" + tabId);
      if (target) {
        target.classList.remove("hidden");
        target.classList.add("block");
      }

      const activeBtn = document.getElementById("tab-" + tabId);
      if (activeBtn) {
        activeBtn.classList.add("bg-sky-600", "text-white", "shadow-lg", "shadow-sky-600/20");
        activeBtn.classList.remove("text-zinc-400", "hover:text-zinc-200", "hover:bg-zinc-800/50");
      }
    }

    function renderStaticList(category, targetId, grid = false) {
      const container = document.getElementById(targetId);
      if (!container) return;

      const categoryData = STATIC_SOFT[category];
      if (!categoryData) return;

      let html = '';
      categoryData.items.forEach(item => {
        const ext = item.url.split(".").pop().toUpperCase();
        const extBadges = {
          IMG: '<span class="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono font-bold">.img</span>',
          ISO: '<span class="text-[10px] px-1.5 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20 font-mono font-bold">.iso</span>',
          EXE: '<span class="text-[10px] px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20 font-mono font-bold">.exe</span>'
        };
        const extBadge = extBadges[ext] || ("<span class='text-[10px] px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400 font-mono font-bold'>." + ext.toLowerCase() + "</span>");

        if (grid) {
          html += '<div class="p-3.5 bg-zinc-950/40 border border-zinc-800 hover:border-zinc-700/80 transition rounded-xl flex flex-col justify-between gap-3">';
          html += '<div class="space-y-1">';
          html += '<div class="flex items-center gap-2 flex-wrap">' + extBadge + '<span class="text-xs text-zinc-400 font-medium font-mono">Microsoft</span></div>';
          html += '<h4 class="text-sm font-bold text-zinc-200 leading-tight">' + item.name + '</h4>';
          html += '</div>';
          html += '<a href="' + item.url + '" class="w-full text-center text-xs font-semibold py-2 bg-sky-600/10 hover:bg-sky-600 text-sky-400 hover:text-white transition rounded-lg border border-sky-500/20 hover:border-sky-500">Скачать напрямую</a>';
          html += '</div>';
        } else {
          html += '<div class="p-3 bg-zinc-950/40 border border-zinc-800 hover:border-zinc-700/80 transition rounded-xl flex items-center justify-between gap-4">';
          html += '<div class="flex items-center gap-3">' + extBadge + '<span class="text-sm font-semibold text-zinc-200">' + item.name + '</span></div>';
          html += '<a href="' + item.url + '" class="text-xs font-semibold px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 hover:text-white text-zinc-300 transition rounded-lg border border-zinc-700/50">Скачать</a>';
          html += '</div>';
        }
      });
      container.innerHTML = html;
    }

    function switchSubTab(subTabId) {
      document.querySelectorAll("[id^='subtab-']").forEach(btn => {
        btn.classList.remove("bg-zinc-800", "text-sky-400");
        btn.classList.add("text-zinc-400", "hover:bg-zinc-800");
      });

      const activeBtn = document.getElementById("subtab-" + subTabId);
      if (activeBtn) {
        activeBtn.classList.add("bg-zinc-800", "text-sky-400");
        activeBtn.classList.remove("text-zinc-400", "hover:bg-zinc-800");
      }

      const container = document.getElementById("components-list-container");
      if (!container) return;

      const subData = COMPONENTS[subTabId];
      if (!subData) return;

      let html = '<div class="space-y-4">';
      html += '<h4 class="text-xs font-semibold uppercase tracking-wider text-zinc-400">' + subData.label + '</h4>';
      html += '<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">';
      subData.versions.forEach(ver => {
        html += '<div class="p-4 bg-zinc-950/40 border border-zinc-800 rounded-xl space-y-3">';
        html += '<h5 class="text-sm font-bold text-zinc-200">' + ver.name + '</h5>';
        html += '<div class="flex flex-wrap gap-2">';
        ver.links.forEach(link => {
          html += '<a href="' + link.url + '" class="text-xs font-semibold px-3 py-1.5 bg-sky-600/10 hover:bg-sky-600 text-sky-400 hover:text-white transition rounded-lg border border-sky-500/20 hover:border-sky-500">' + link.arch + '</a>';
        });
        html += '</div></div>';
      });
      html += '</div></div>';
      container.innerHTML = html;
    }

    function renderErrorNotice(errMessage) {
      const isSentinel = errMessage.includes("715") || errMessage.includes("BLOCKED_715") || errMessage.toLowerCase().includes("sentinel");
      if (isSentinel) {
        return '<div class="space-y-2">' +
          '<div class="font-bold text-rose-300 text-base flex items-center gap-2">⚠️ Блокировка Microsoft (Sentinel / Ошибка 715-123130)</div>' +
          '<p class="text-xs text-zinc-300 leading-relaxed">' +
            'Microsoft временно заблокировал IP-адрес сервера из-за использования облачной сети или частого обращения (VPN/Proxy/Cloud IP ban).' +
          '</p>' +
          '<div class="bg-zinc-900/90 p-3 rounded-lg border border-zinc-800 space-y-1.5 text-xs text-zinc-300">' +
            '<div class="font-semibold text-sky-400">Как исправить и получить ISO:</div>' +
            '<ul class="list-disc pl-4 space-y-1 text-zinc-400">' +
              '<li>Если у вас настроен <b>DENO_PROXY_URL</b> в переменных окружения, убедитесь, что прокси-сервер доступен.</li>' +
              '<li>Попробуйте обновить страницу и повторить запрос через 1-2 минуты.</li>' +
              '<li>Используйте вкладку <b>Media Creation Tool (MCT)</b> или <b>Windows Server</b> для прямого скачивания без генерации токена.</li>' +
            '</ul>' +
          '</div>' +
        '</div>';
      }
      return '<div class="font-bold mb-1">Ошибка подключения к серверам Microsoft:</div><div>' + errMessage + '</div>';
    }

    function onVersionChange() {
      const vIdx = document.getElementById("win-version").value;
      const releaseSelect = document.getElementById("win-release");
      const editionSelect = document.getElementById("win-edition");
      const area = document.getElementById("dynamic-download-area");

      releaseSelect.innerHTML = '<option value="">-- Выберите релиз --</option>';
      editionSelect.innerHTML = '<option value="">-- Сначала выберите релиз --</option>';
      releaseSelect.disabled = true;
      editionSelect.disabled = true;
      area.classList.add("hidden");
      document.getElementById("error-message-box").classList.add("hidden");

      if (vIdx === "") return;

      const ver = WIN_VERSIONS[parseInt(vIdx)];
      ver.releases.forEach((r, idx) => {
        const opt = document.createElement("option");
        opt.value = idx;
        opt.innerText = r.label;
        releaseSelect.appendChild(opt);
      });

      releaseSelect.disabled = false;
      releaseSelect.className = "w-full bg-zinc-800/80 border border-zinc-700 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-sky-500 transition";
    }

    function onReleaseChange() {
      const vIdx = document.getElementById("win-version").value;
      const rIdx = document.getElementById("win-release").value;
      const editionSelect = document.getElementById("win-edition");
      const area = document.getElementById("dynamic-download-area");

      editionSelect.innerHTML = '<option value="">-- Выберите редакцию --</option>';
      editionSelect.disabled = true;
      area.classList.add("hidden");
      document.getElementById("error-message-box").classList.add("hidden");

      if (rIdx === "") return;

      const rel = WIN_VERSIONS[parseInt(vIdx)].releases[parseInt(rIdx)];
      rel.editions.forEach((e, idx) => {
        const opt = document.createElement("option");
        opt.value = idx;
        opt.innerText = e.name;
        editionSelect.appendChild(opt);
      });

      editionSelect.disabled = false;
      editionSelect.className = "w-full bg-zinc-800/80 border border-zinc-700 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-sky-500 transition";
    }

    async function onEditionChange() {
      const vIdx = document.getElementById("win-version").value;
      const rIdx = document.getElementById("win-release").value;
      const eIdx = document.getElementById("win-edition").value;
      const area = document.getElementById("dynamic-download-area");
      const linksContainer = document.getElementById("links-container");
      const errBox = document.getElementById("error-message-box");

      area.classList.add("hidden");
      errBox.classList.add("hidden");
      linksContainer.innerHTML = "";

      if (eIdx === "") return;

      area.classList.remove("hidden");
      linksContainer.innerHTML = '<div class="flex items-center gap-2 text-zinc-400 text-sm">' +
        '<svg class="animate-spin h-4 w-4 text-sky-400" viewBox="0 0 24 24" fill="none"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>' +
        'Загрузка языков с серверов Microsoft...' +
        '</div>';

      try {
        const res = await fetch('/api/languages?vi=' + vIdx + '&ri=' + rIdx + '&ei=' + eIdx);
        if (!res.ok) {
          const text = await res.text();
          throw new Error(text || "Не удалось загрузить языки");
        }
        const langs = await res.json();

        const langSelect = document.getElementById("win-language");
        langSelect.innerHTML = "";

        langs.sort((a, b) => {
          const aRu = a.name.toLowerCase() === 'russian' || a.display.toLowerCase().includes('russian');
          const bRu = b.name.toLowerCase() === 'russian' || b.display.toLowerCase().includes('russian');
          return bRu - aRu;
        });

        langs.forEach(lg => {
          const opt = document.createElement("option");
          opt.value = lg.name;
          opt.innerText = lg.display;
          langSelect.appendChild(opt);
        });

        onLanguageChange();
      } catch (e) {
        area.classList.add("hidden");
        errBox.classList.remove("hidden");
        errBox.innerHTML = renderErrorNotice(e.message);
      }
    }

    async function onLanguageChange() {
      const vIdx = document.getElementById("win-version").value;
      const rIdx = document.getElementById("win-release").value;
      const eIdx = document.getElementById("win-edition").value;
      const langName = document.getElementById("win-language").value;
      const linksContainer = document.getElementById("links-container");
      const errBox = document.getElementById("error-message-box");

      errBox.classList.add("hidden");
      linksContainer.innerHTML = '<div class="flex items-center gap-2 text-zinc-400 text-sm">' +
        '<svg class="animate-spin h-4 w-4 text-sky-400" viewBox="0 0 24 24" fill="none"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>' +
        'Генерация временных ISO ссылок от Microsoft...' +
        '</div>';

      try {
        const res = await fetch('/api/links?vi=' + vIdx + '&ri=' + rIdx + '&ei=' + eIdx + '&langName=' + encodeURIComponent(langName));
        if (!res.ok) {
          const text = await res.text();
          throw new Error(text || "Не удалось сгенерировать ссылки");
        }
        const data = await res.json();

        let html = '';
        data.links.forEach(link => {
          html += '<div class="flex flex-col items-center gap-1.5 bg-zinc-900/80 px-4 py-2.5 rounded-xl border border-zinc-800">';
          html += '<span class="text-[10px] font-bold text-sky-400 uppercase tracking-widest">' + link.arch + '</span>';
          html += '<a href="' + link.url + '" class="text-xs font-semibold px-4 py-1.5 bg-sky-600 hover:bg-sky-500 text-white rounded-lg transition shadow-md shadow-sky-600/15">Скачать ISO</a>';
          html += '</div>';
        });
        linksContainer.innerHTML = html;
      } catch (e) {
        linksContainer.innerHTML = "";
        errBox.classList.remove("hidden");
        errBox.innerHTML = renderErrorNotice(e.message);
      }
    }
  </script>
</body>
</html>
`;
  return html;
};

const handler = {
  async fetch(request, env = {}, ctx = {}) {
    const url = new URL(request.url);

    // Serve Frontend
    if (url.pathname === "/" && request.method === "GET") {
      return new Response(makeHtmlPage(), {
        headers: { "Content-Type": "text/html; charset=utf-8" }
      });
    }

    // Health check endpoint
    if (url.pathname === "/health") {
      return new Response("OK", { status: 200 });
    }

    // API: Languages list
    if (url.pathname === "/api/languages" && request.method === "GET") {
      try {
        const vi = parseInt(url.searchParams.get("vi") || "0");
        const ri = parseInt(url.searchParams.get("ri") || "0");
        const ei = parseInt(url.searchParams.get("ei") || "0");

        const edition = WIN_VERSIONS[vi]?.releases[ri]?.editions[ei];
        if (!edition) {
          return new Response("Edition not found", { status: 404 });
        }

        const langs = await fetchLanguages(env.CACHE, vi, edition.ids, env);
        return new Response(JSON.stringify(langs), {
          headers: { "Content-Type": "application/json" }
        });
      } catch (e) {
        return new Response(String(e.message || e), { status: 500 });
      }
    }

    // API: Download links
    if (url.pathname === "/api/links" && request.method === "GET") {
      try {
        const vi = parseInt(url.searchParams.get("vi") || "0");
        const ri = parseInt(url.searchParams.get("ri") || "0");
        const ei = parseInt(url.searchParams.get("ei") || "0");
        const langName = url.searchParams.get("langName") || "Russian";

        const edition = WIN_VERSIONS[vi]?.releases[ri]?.editions[ei];
        if (!edition) {
          return new Response("Edition not found", { status: 404 });
        }

        const langs = await fetchLanguages(env.CACHE, vi, edition.ids, env);
        const targetLang = langs.find((l) => l.name.toLowerCase() === langName.toLowerCase()) || langs[0];
        if (!targetLang) {
          return new Response("Language not found", { status: 404 });
        }

        const cl = await fetchLinks(env.CACHE, vi, ri, ei, targetLang, ctx, env);
        return new Response(JSON.stringify(cl), {
          headers: { "Content-Type": "application/json" }
        });
      } catch (e) {
        return new Response(String(e.message || e), { status: 500 });
      }
    }

    return new Response("Not Found", { status: 404 });
  }
};

// Standalone Deno server support (Listening on http://0.0.0.0:8000/ or Deno Deploy)
if (typeof Deno !== "undefined" && Deno.serve) {
  const envVars = typeof Deno.env !== "undefined" ? Deno.env.toObject() : {};
  Deno.serve({ port: 8000, hostname: "0.0.0.0" }, (req) =>
    handler.fetch(req, envVars, {
      waitUntil: (p) => Promise.resolve(p).catch((err) => console.error("BG Task Error:", err))
    })
  );
}

export default handler;
