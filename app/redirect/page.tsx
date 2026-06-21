"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getLanguageByRegion, languages, type LanguageKey } from "../utils/languages";

function RedirectContent() {
  const searchParams = useSearchParams();
  const [showCopyInstructions, setShowCopyInstructions] = useState(false);
  const [lang, setLang] = useState<LanguageKey>("en");
  const url = searchParams.get("url");

  useEffect(() => {
    if (!url) return;

    const urlMatch = url.match(/apps\.apple\.com\/([a-z]{2})\//);
    const regionCode = urlMatch ? urlMatch[1] : "us";
    setLang(getLanguageByRegion(regionCode));

    const userAgent = navigator.userAgent.toLowerCase();
    const isRestrictedBrowser =
      userAgent.includes("micromessenger") ||
      userAgent.includes("qq/") ||
      userAgent.includes("quark") ||
      userAgent.includes("ucbrowser") ||
      userAgent.includes("weibo");

    if (isRestrictedBrowser) {
      setShowCopyInstructions(true);
    } else {
      window.location.href = url;
    }
  }, [url]);

  const copyToClipboard = async () => {
    if (!url) return;

    try {
      await navigator.clipboard.writeText(window.location.origin);
      alert(languages[lang].copySuccess);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = window.location.origin;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      alert(languages[lang].copySuccess);
    }
  };

  const currentLang = languages[lang];

  if (!url) {
    return (
      <div className="flex min-h-screen items-center justify-center p-8">
        <div className="text-center">
          <h1 className="mb-4 text-xl font-semibold text-slate-800">{currentLang.invalidLink}</h1>
          <a href="/" className="text-[#146C94] underline">
            {currentLang.backHome}
          </a>
        </div>
      </div>
    );
  }

  if (showCopyInstructions) {
    return (
      <div className="flex min-h-screen items-center justify-center p-8">
        <div className="mx-auto max-w-md rounded-lg bg-white p-8 text-center shadow-lg">
          <div className="mb-6">
            <svg className="mx-auto mb-4 h-16 w-16 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            <h1 className="mb-2 text-xl font-semibold text-slate-800">{currentLang.title}</h1>
            <p className="mb-6 text-sm text-slate-600">{currentLang.description}</p>
          </div>

          <div className="space-y-4">
            <button
              onClick={copyToClipboard}
              className="w-full rounded-lg bg-[#146C94] px-4 py-3 font-medium text-white transition-colors hover:bg-[#0F5B80]"
            >
              {currentLang.copyButton}
            </button>

            <div className="space-y-1 text-xs text-slate-500">
              {currentLang.steps.map((step) => (
                <p key={step}>{step}</p>
              ))}
            </div>

            <div className="border-t pt-4">
              <a href="/" className="text-sm text-[#146C94] underline">
                {currentLang.backHome}
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-8">
      <div className="text-center">
        <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-b-2 border-[#146C94]" />
        <p className="text-slate-600">{currentLang.redirecting}</p>
      </div>
    </div>
  );
}

export default function RedirectPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center p-8">
          <div className="text-center">
            <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-b-2 border-[#146C94]" />
            <p className="text-slate-600">{languages.en.loading}</p>
          </div>
        </div>
      }
    >
      <RedirectContent />
    </Suspense>
  );
}
