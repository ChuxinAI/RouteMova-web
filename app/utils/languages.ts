export const languages = {
  "zh-CN": {
    productName: "RouteMova",
    tagline: "路线动画视频生成器",
    download: "下载 iOS 版",
    title: "需要在浏览器中打开",
    description: "当前环境不支持直接跳转到 App Store，请复制链接在浏览器中打开",
    copyButton: "复制网站链接",
    copySuccess: "链接已复制，请在浏览器中打开",
    steps: [
      "1. 点击上方按钮复制链接",
      "2. 在 Safari 或 Chrome 等浏览器中打开",
      "3. 点击下载按钮即可跳转到 App Store"
    ],
    backHome: "返回首页",
    loading: "加载中...",
    redirecting: "正在跳转到 App Store...",
    invalidLink: "无效的跳转链接"
  },
  "zh-TW": {
    productName: "RouteMova",
    tagline: "路線動畫影片產生器",
    download: "下載 iOS 版",
    title: "需要在瀏覽器中開啟",
    description: "目前環境不支援直接跳轉到 App Store，請複製連結並在瀏覽器中開啟",
    copyButton: "複製網站連結",
    copySuccess: "連結已複製，請在瀏覽器中開啟",
    steps: [
      "1. 點擊上方按鈕複製連結",
      "2. 在 Safari 或 Chrome 等瀏覽器中開啟",
      "3. 點擊下載按鈕即可跳轉到 App Store"
    ],
    backHome: "返回首頁",
    loading: "載入中...",
    redirecting: "正在跳轉到 App Store...",
    invalidLink: "無效的跳轉連結"
  },
  ja: {
    productName: "RouteMova",
    tagline: "ルートアニメーション動画メーカー",
    download: "iOS 版をダウンロード",
    title: "ブラウザで開く必要があります",
    description: "現在の環境では App Store に直接移動できません。リンクをコピーしてブラウザで開いてください",
    copyButton: "ウェブサイトリンクをコピー",
    copySuccess: "リンクをコピーしました。ブラウザで開いてください",
    steps: [
      "1. 上のボタンをクリックしてリンクをコピー",
      "2. Safari や Chrome などのブラウザで開く",
      "3. ダウンロードボタンをクリックして App Store に移動"
    ],
    backHome: "ホームに戻る",
    loading: "読み込み中...",
    redirecting: "App Store に移動しています...",
    invalidLink: "無効なリンクです"
  },
  en: {
    productName: "RouteMova",
    tagline: "Animated Route Video Maker",
    download: "Download for iOS",
    title: "Need to open in browser",
    description: "The current environment does not support direct App Store redirects. Please copy the link and open it in a browser",
    copyButton: "Copy Website Link",
    copySuccess: "Link copied. Please open it in a browser",
    steps: [
      "1. Click the button above to copy the link",
      "2. Open it in Safari, Chrome, or another browser",
      "3. Click the download button to jump to the App Store"
    ],
    backHome: "Back to Home",
    loading: "Loading...",
    redirecting: "Redirecting to App Store...",
    invalidLink: "Invalid redirect link"
  }
};

export type LanguageKey = keyof typeof languages;

const traditionalChineseRegions = new Set(["hk", "mo", "tw"]);
const simplifiedChineseRegions = new Set(["cn", "sg"]);
const japaneseRegions = new Set(["jp"]);

export function getLanguageByRegion(regionCode?: string | null): LanguageKey {
  const region = regionCode?.toLowerCase();

  if (!region) return "en";
  if (simplifiedChineseRegions.has(region)) return "zh-CN";
  if (traditionalChineseRegions.has(region)) return "zh-TW";
  if (japaneseRegions.has(region)) return "ja";

  return "en";
}

export function getLanguageByAcceptLanguage(acceptLanguage?: string | null): LanguageKey | undefined {
  if (!acceptLanguage) return undefined;

  const languagesByPreference = acceptLanguage
    .split(",")
    .map((part) => part.trim().split(";")[0]?.toLowerCase())
    .filter(Boolean);

  for (const language of languagesByPreference) {
    if (language === "zh" || language.startsWith("zh-cn") || language.startsWith("zh-sg") || language.startsWith("zh-hans")) return "zh-CN";
    if (
      language.startsWith("zh-tw") ||
      language.startsWith("zh-hk") ||
      language.startsWith("zh-mo") ||
      language.startsWith("zh-hant")
    ) {
      return "zh-TW";
    }
    if (language === "ja" || language.startsWith("ja-")) return "ja";
    if (language === "en" || language.startsWith("en-")) return "en";
  }

  return undefined;
}

export function getRegionFromAcceptLanguage(acceptLanguage?: string | null): string | undefined {
  const firstLanguage = acceptLanguage?.split(",")[0]?.trim() ?? "";
  const parts = firstLanguage.split("-");
  const region = [...parts].reverse().find((part) => /^[a-z]{2}$/i.test(part));
  if (region) return region.toLowerCase();
  return undefined;
}
