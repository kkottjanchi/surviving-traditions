"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useT } from "@/lib/i18n";

export default function SupportFloat() {
  const t = useT();
  const pathname = usePathname();

  if (pathname === "/support") return null;

  return (
    <Link
      href="/support"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 bg-accent text-white text-sm font-medium px-4 py-3 rounded-full shadow-[0_4px_16px_rgba(196,149,106,0.45)] hover:bg-earth transition-colors"
      aria-label={t({ ko: "이 연구 후원하기", en: "Support this research", ja: "この研究を支援する", zh: "支持這項研究" })}
    >
      <span aria-hidden>&hearts;</span>
      <span>{t({ ko: "후원하기", en: "Support", ja: "支援する", zh: "支持" })}</span>
    </Link>
  );
}
