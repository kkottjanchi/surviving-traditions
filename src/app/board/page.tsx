"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import Link from "next/link";
import { useT } from "@/lib/i18n";

export default function BoardPage() {
  const t = useT();

  return (
    <>
      <Header />
      <main className="pt-20">
        <section className="py-20 px-6 max-w-3xl mx-auto">
          <FadeIn>
            <h1 className="font-serif text-[clamp(1.8rem,5vw,2.8rem)] text-deep mb-4">
              Board
            </h1>
            <p className="text-earth font-light mb-12">
              {t({
                ko: "연구 게시판",
                en: "Research Board",
                pt: "Mural de investigação",
                ja: "研究掲示板",
                zh: "研究佈告欄",
              })}
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="bg-white rounded-2xl p-10 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8 text-center">
              <p className="font-serif text-xl text-deep mb-4">
                {t({
                  ko: "게시판을 정비하고 있습니다.",
                  en: "The board is being reorganized.",
                  pt: "O mural está a ser reorganizado.",
                  ja: "掲示板を整備しています。",
                  zh: "佈告欄正在整理中。",
                })}
              </p>
              <p className="text-[0.95rem] font-light text-text/70 leading-relaxed max-w-md mx-auto mb-8">
                {t({
                  ko: "현장 기록과 연구 자료를 정리해 다시 엽니다. 그동안은 사례 페이지와 현장 기록에서 연구 내용을 보실 수 있습니다.",
                  en: "We are organizing field records and research materials, and will reopen soon. Meanwhile, you can explore the research through the case pages and fieldwork records.",
                  pt: "Estamos a organizar os registos de campo e os materiais de investigação, e reabriremos em breve. Entretanto, pode explorar a investigação nas páginas de casos e nos registos de trabalho de campo.",
                  ja: "現地記録と研究資料を整理して再開します。それまでは事例ページと現地記録で研究内容をご覧いただけます。",
                  zh: "我們正在整理田野記錄與研究資料，稍後重新開放。在此期間，您可以透過案例頁面與田野記錄了解研究內容。",
                })}
              </p>
              <div className="flex gap-3 justify-center flex-wrap">
                <Link
                  href="/cases"
                  className="inline-block px-6 py-2.5 bg-earth text-white rounded-full text-sm hover:bg-accent transition-colors"
                >
                  {t({ ko: "사례 보기", en: "View Cases", pt: "Ver casos", ja: "事例を見る", zh: "查看案例" })}
                </Link>
                <Link
                  href="/fieldwork"
                  className="inline-block px-6 py-2.5 border border-earth/30 text-earth rounded-full text-sm hover:bg-warm transition-colors"
                >
                  {t({ ko: "현장 기록", en: "Fieldwork", pt: "Trabalho de campo", ja: "現地記録", zh: "田野記錄" })}
                </Link>
              </div>
            </div>
          </FadeIn>
        </section>
      </main>
      <Footer />
    </>
  );
}
