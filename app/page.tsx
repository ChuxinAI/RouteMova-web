import Image from "next/image";
import { headers } from "next/headers";
import DownloadButton from "./components/DownloadButton";
import {
  getLanguageByAcceptLanguage,
  getLanguageByRegion,
  getRegionFromAcceptLanguage,
  languages,
} from "./utils/languages";

function buildAppStoreUrl(regionCode: string) {
  const template = process.env.NEXT_PUBLIC_APP_STORE_URL_TEMPLATE;
  if (template) return template.replace("{region}", regionCode);

  return `https://apps.apple.com/${regionCode}/app/6781229176`;
}

export default async function Home() {
  const requestHeaders = await headers();
  const ipCountryHeader = requestHeaders.get("x-vercel-ip-country");
  const acceptLanguageHeader = requestHeaders.get("accept-language");

  const regionCode = (ipCountryHeader || getRegionFromAcceptLanguage(acceptLanguageHeader) || "us").toLowerCase();
  const languageKey = ipCountryHeader
    ? getLanguageByRegion(ipCountryHeader)
    : getLanguageByAcceptLanguage(acceptLanguageHeader) ?? "en";
  const currentLanguage = languages[languageKey];
  const appStoreUrl = buildAppStoreUrl(regionCode);

  return (
    <div className="flex min-h-screen flex-col items-center justify-between px-6 py-8 text-center sm:px-8">
      <div />

      <main className="flex w-full max-w-xl flex-col items-center">
        <div className="mb-6">
          <Image
            src="/logo.png"
            alt="RouteMova"
            width={200}
            height={200}
            priority
            className="mx-auto rounded-[44px] shadow-[0_18px_50px_rgba(35,100,160,0.18)]"
          />
        </div>

        <h1 className="mb-3 text-3xl font-semibold text-[#102A43] sm:text-4xl">
          {currentLanguage.productName}
        </h1>
        <p className="mb-8 text-2xl font-semibold text-[#146C94] sm:text-3xl">
          {currentLanguage.tagline}
        </p>

        <DownloadButton appStoreUrl={appStoreUrl} label={currentLanguage.download} />
      </main>

      <footer className="text-sm text-slate-600">
        <p>
          Contact us:{" "}
          <a href="mailto:support@originwise.ai" className="text-[#146C94] hover:underline">
            support@originwise.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
