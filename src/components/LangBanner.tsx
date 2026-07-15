"use client";

import { useLang, type Locale } from "@/lib/i18n";

const langs: { code: Locale; label: string }[] = [
  { code: "ko", label: "한국어" },
  { code: "en", label: "English" },
  { code: "ja", label: "日本語" },
  { code: "zh", label: "中文" },
  { code: "pt", label: "Português" },
];

export default function LangBanner() {
  const { locale, setLocale } = useLang();

  return (
    <div className="bg-warm/70 border-b border-earth/10 px-4 py-2.5">
      <div className="max-w-5xl mx-auto flex items-center justify-center gap-1.5 flex-wrap text-sm">
        <span className="text-earth/70 mr-1" aria-hidden>🌐</span>
        {langs.map((l) => (
          <button
            key={l.code}
            onClick={() => setLocale(l.code)}
            className={`px-3 py-1 rounded-full transition-colors ${
              locale === l.code
                ? "bg-earth text-white font-medium"
                : "text-earth hover:bg-white"
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>
    </div>
  );
}
