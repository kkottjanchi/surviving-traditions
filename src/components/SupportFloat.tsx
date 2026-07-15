"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useT } from "@/lib/i18n";

export default function SupportFloat() {
  const t = useT();
  const pathname = usePathname();

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
      {pathname !== "/join" && (
        <Link
          href="/join"
          className="flex items-center gap-2 bg-deep text-white text-sm font-medium px-4 py-3 rounded-full shadow-[0_4px_16px_rgba(44,36,22,0.35)] hover:bg-earth transition-colors"
          aria-label={t({ ko: "참여·연락하기", en: "Join / Contact us", pt: "Juntar-se / Contactar-nos", ja: "参加・連絡する", zh: "參與・聯絡" })}
        >
          <span aria-hidden>&#9993;</span>
          <span>{t({ ko: "연락하기", en: "Say hello", pt: "Fale connosco", ja: "連絡する", zh: "聯絡" })}</span>
        </Link>
      )}
      {pathname !== "/support" && (
        <Link
          href="/support"
          className="flex items-center gap-2 bg-accent text-white text-sm font-medium px-4 py-3 rounded-full shadow-[0_4px_16px_rgba(196,149,106,0.45)] hover:bg-earth transition-colors"
          aria-label={t({ ko: "이 연구 후원하기", en: "Support this research", pt: "Apoiar esta investigação", ja: "この研究を支援する", zh: "支持這項研究" })}
        >
          <span aria-hidden>&hearts;</span>
          <span>{t({ ko: "후원하기", en: "Support", pt: "Apoiar", ja: "支援する", zh: "支持" })}</span>
        </Link>
      )}
    </div>
  );
}
