"use client";

import Link from "next/link";
import { useT } from "@/lib/i18n";

export default function SupportCTA() {
  const t = useT();

  return (
    <section className="px-6 pb-20">
      <div className="max-w-3xl mx-auto bg-warm/60 border border-accent/25 rounded-2xl p-8 text-center">
        <p className="font-serif text-lg text-deep mb-2">
          {t({
            ko: "이 기록은 후원으로 이어집니다",
            en: "This record continues through your support",
            pt: "Este registo continua graças ao seu apoio",
            ja: "この記録は支援によって続いていきます",
            zh: "這份紀錄因您的支持而延續",
          })}
        </p>
        <p className="text-sm font-light text-text/70 leading-relaxed mb-5">
          {t({
            ko: "커피 한 잔 값이 다음 현장의 통역 한 시간, 전사 한 페이지가 됩니다. 사용처는 구체적으로 공개합니다.",
            en: "The price of a coffee becomes an hour of interpretation or a page of transcription in the next fieldwork. How funds are used is disclosed concretely.",
            pt: "O preço de um café torna-se uma hora de interpretação ou uma página de transcrição no próximo trabalho de campo. A utilização dos fundos é divulgada de forma concreta.",
            ja: "コーヒー一杯の値段が、次の現地調査の通訳一時間、書き起こし一ページになります。使途は具体的に公開します。",
            zh: "一杯咖啡的錢，就是下一次田野的一小時口譯、一頁逐字稿。資金用途將具體公開。",
          })}
        </p>
        <Link
          href="/support"
          className="inline-block bg-accent text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-earth transition-colors"
        >
          {t({ ko: "지금 후원하기", en: "Support Now", pt: "Apoiar agora", ja: "今すぐ支援する", zh: "立即支持" })}
        </Link>
      </div>
    </section>
  );
}
