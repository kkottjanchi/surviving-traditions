"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";

export type Locale = "ko" | "en" | "ja" | "zh" | "pt";

const LangContext = createContext<{
  locale: Locale;
  setLocale: (l: Locale) => void;
}>({
  locale: "ko",
  setLocale: () => {},
});

const SUPPORTED: Locale[] = ["ko", "en", "ja", "zh", "pt"];

export function LangProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem("st-locale") as Locale | null;
    if (saved && SUPPORTED.includes(saved)) {
      setLocaleState(saved);
      return;
    }
    const nav = window.navigator.language.toLowerCase();
    const detected = SUPPORTED.find((l) => nav.startsWith(l));
    setLocaleState(detected ?? "en");
  }, []);

  // 현재 언어를 <html lang>에 반영 — 스크린리더 발음, 한국어 어절 줄바꿈(globals.css)에 쓰임
  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-Hant" : locale;
  }, [locale]);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    try {
      window.localStorage.setItem("st-locale", l);
    } catch {}
  }, []);

  return (
    <LangContext.Provider value={{ locale, setLocale }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}

type Messages = Partial<Record<Locale, string>>;

export function T({ k, fallback }: { k: Messages; fallback?: string }) {
  const { locale } = useLang();
  return <>{k[locale] || k.en || k.ko || fallback || ""}</>;
}

export function useT() {
  const { locale } = useLang();
  return useCallback(
    (messages: Messages) => messages[locale] || messages.en || messages.ko || "",
    [locale]
  );
}
