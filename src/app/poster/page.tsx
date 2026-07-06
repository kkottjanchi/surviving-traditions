"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import Link from "next/link";
import { useT } from "@/lib/i18n";

const findings = [
  {
    num: "01",
    text: {
      ko: "세 지역 모두 공식 지원이 불충분한 조건에서 전통이 이어졌다 — 그러나 방식이 달랐다. 제주는 지정 후 위상과 제약이 함께 왔고, 오키나와는 국가지정 후 국가가 아무것도 하지 않았으며, 대만 부눈족은 정부 지원을 거부하고 독립 운영을 선택했다.",
      en: "In all three regions, traditions survived under insufficient formal support — but differently. In Jeju, designation brought status and constraint together; in Okinawa, the state did nothing after designation; Taiwan's Bunun community refused government funding and chose independence.",
      ja: "三地域とも公式支援が不十分な条件で伝統が続いた — しかし方式は異なった。済州は指定後に地位と制約が共に訪れ、沖縄は国指定後に国家は何もせず、台湾ブヌン族は政府支援を拒み独立運営を選んだ。",
      zh: "三個地區的傳統都在官方支援不足的條件下延續——但方式各異。濟州在指定後地位與限制並至；沖繩在國家指定後政府無所作為；台灣布農族則拒絕政府資助、選擇獨立運營。",
    },
    link: null,
  },
  {
    num: "02",
    text: {
      ko: "관객·단골·공동체 구성원은 전승의 수동적 수혜자가 아니라, 전통을 살아있게 하는 능동적 주체였다.",
      en: "Audiences, patrons, and community members were not passive beneficiaries of transmission — they were the active agents who kept traditions alive.",
      ja: "観客・お得意・共同体の構成員は伝承の受動的な受益者ではなく、伝統を生かし続ける能動的な主体だった。",
      zh: "觀眾、老主顧與社群成員不是傳承的被動受益者，而是讓傳統活著的能動主體。",
    },
    link: "/cases/okinawa",
  },
  {
    num: "03",
    text: {
      ko: "체화된 지식은 언어·악보·문서로 완전히 포착되지 않는다. 전승은 몸과 장소와 관계 속에서 이루어진다.",
      en: "Embodied knowledge is never fully captured in language, scores, or documents. Transmission happens through bodies, places, and relationships.",
      ja: "身体化された知識は言語・楽譜・文書では完全に捉えられない。伝承は体と場所と関係の中で行われる。",
      zh: "體化的知識無法被語言、樂譜與文件完全捕捉。傳承在身體、場所與關係之中進行。",
    },
    link: "/cases/jeju",
  },
  {
    num: "04",
    text: {
      ko: "민간의 힘이 전통을 지켜온 핵심이었다 — 그러나 무한하지 않다. 체화된 실천 중심의 공동체에는 어떤 지속가능성 기제가 필요한가.",
      en: "Private, civic strength has been the core of survival — but it is not infinite. What sustainability mechanisms do communities organized around embodied practice need?",
      ja: "民間の力が伝統を守ってきた核心だった — しかし無限ではない。身体化された実践を中心とする共同体には、どんな持続可能性のメカニズムが必要か。",
      zh: "民間的力量一直是守護傳統的核心——但它並非無限。以體化實踐為中心的社群，需要怎樣的永續機制？",
    },
    link: "/cases/taiwan",
  },
];

export default function PosterPage() {
  const t = useT();

  return (
    <>
      <Header />
      <main className="pt-20">
        <section className="py-20 px-6 max-w-3xl mx-auto">
          <FadeIn>
            <p className="text-xs text-sage uppercase tracking-widest mb-2">
              ISTR 2026 Lisbon — Poster
            </p>
            <h1 className="font-serif text-[clamp(1.8rem,5vw,2.8rem)] text-deep mb-2">
              {t({
                ko: "생존전통: 감각의 고고학",
                en: "Surviving Traditions: An Archaeology of the Senses",
                ja: "生存する伝統：感覚の考古学",
                zh: "倖存的傳統：感官的考古學",
              })}
            </h1>
            <p className="font-serif italic text-earth mb-8">
              {t({
                ko: "이 페이지는 포스터가 담지 못한 자료로 들어가는 입구입니다.",
                en: "This page is the entrance to what the poster could not hold.",
                ja: "このページは、ポスターが収めきれなかった資料への入口です。",
                zh: "此頁是通往海報未能容納之資料的入口。",
              })}
            </p>
          </FadeIn>

          {/* 발표 정보 */}
          <FadeIn delay={0.1}>
            <div className="bg-deep text-white rounded-2xl p-8 mb-8">
              <p className="text-xs uppercase tracking-widest text-white/50 mb-3">
                {t({ ko: "발표 정보", en: "Presentation", ja: "発表情報", zh: "發表資訊" })}
              </p>
              <div className="space-y-2 text-sm font-light text-white/90">
                <p>
                  {t({
                    ko: "ISTR 제17회 국제학술대회 · 리스본, 2026년 7월 14–17일",
                    en: "17th International ISTR Conference · Lisbon, July 14–17, 2026",
                    ja: "ISTR第17回国際学術大会 · リスボン、2026年7月14–17日",
                    zh: "ISTR第17屆國際學術大會 · 里斯本，2026年7月14–17日",
                  })}
                </p>
                <p>
                  {t({
                    ko: "포스터 세션: 7월 15일(수) 10:30 · Exhibition Hall (Sala de Exposições), Iscte",
                    en: "Poster Session: Wednesday, July 15, 10:30 · Exhibition Hall (Sala de Exposições), Iscte",
                    ja: "ポスターセッション：7月15日（水）10:30 · Exhibition Hall (Sala de Exposições), Iscte",
                    zh: "海報場次：7月15日（三）10:30 · Exhibition Hall (Sala de Exposições), Iscte",
                  })}
                </p>
                <p className="text-white/60">
                  SEMI CHOI · Min Jung Oh · Moon Young Choi —{" "}
                  {t({
                    ko: "한국문화예술위원회 국제협업지원사업(4COP) 지원",
                    en: "Supported by Arts Council Korea (4COP)",
                    ja: "韓国文化芸術委員会 国際協力事業（4COP）支援",
                    zh: "韓國文化藝術委員會國際合作項目（4COP）支持",
                  })}
                </p>
              </div>
            </div>
          </FadeIn>

          {/* 연구 질문 */}
          <FadeIn delay={0.15}>
            <div className="bg-white rounded-2xl p-8 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8 mb-8">
              <h2 className="text-earth font-medium mb-3">
                {t({ ko: "핵심 연구 질문", en: "Research Question", ja: "核心的な研究の問い", zh: "核心研究問題" })}
              </h2>
              <p className="font-serif text-[1.05rem] leading-relaxed text-deep">
                {t({
                  ko: "전통 공연예술 공동체는 근대화, 식민 통치, 국가 제도, 문화유산 체계, 관광, 세대 변화 속에서 몸의 지식과 감각의 기억을 어떻게 다시 조직하며 살아남아 왔는가?",
                  en: "How have traditional performing arts communities survived — reorganizing bodily knowledge and sensory memory — through modernization, colonial rule, state institutions, heritage regimes, tourism, and generational change?",
                  ja: "伝統芸能の共同体は、近代化・植民地支配・国家制度・文化遺産体系・観光・世代交代の中で、体の知識と感覚の記憶をいかに再組織しながら生き延びてきたのか？",
                  zh: "傳統表演藝術社群如何在現代化、殖民統治、國家制度、文化遺產體系、觀光與世代變遷之中，重新組織身體的知識與感官的記憶而倖存至今？",
                })}
              </p>
              <p className="text-sm text-text/60 font-light mt-4">
                {t({
                  ko: "생존전통은 새로운 이론 개념이 아니다. 하나의 질문이다. 이 연구는 보존을 부정하지 않는다 — 생존전통은 보존의 반대말이 아니다.",
                  en: "Surviving Traditions is not a new theoretical concept. It is a question. This research does not reject preservation — Surviving Traditions is not the opposite of preservation.",
                  ja: "「生存する伝統」は新しい理論概念ではない。一つの問いだ。この研究は保存を否定しない — 生存する伝統は保存の反対語ではない。",
                  zh: "「倖存的傳統」不是新的理論概念，而是一個問題。本研究不否定保存——倖存的傳統不是保存的反義詞。",
                })}
              </p>
            </div>
          </FadeIn>

          {/* 잠정 관찰 */}
          <FadeIn delay={0.2}>
            <div className="bg-white rounded-2xl p-8 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8 mb-8">
              <h2 className="text-earth font-medium mb-1">
                {t({ ko: "잠정 관찰", en: "Tentative Observations", ja: "暫定的観察", zh: "暫定觀察" })}
              </h2>
              <p className="text-xs text-text/40 mb-6">
                {t({
                  ko: "※ 현장 분석 진행 중 — 상세한 발화 인용은 각 사례 페이지에서 볼 수 있습니다.",
                  en: "Field analysis in progress — detailed quotations are available on each case page.",
                  ja: "※ 現地分析進行中 — 詳しい発話の引用は各事例ページでご覧いただけます。",
                  zh: "※ 田野分析進行中——詳細引文請見各案例頁面。",
                })}
              </p>
              <div className="space-y-5">
                {findings.map((f) => (
                  <div key={f.num} className="flex gap-4">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-deep text-white text-xs font-medium flex items-center justify-center">
                      {f.num}
                    </span>
                    <p className="text-[0.95rem] leading-relaxed font-light text-text/85">
                      {t(f.text)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* 더 깊이 들어가기 */}
          <FadeIn delay={0.3}>
            <div className="bg-warm/40 rounded-2xl p-8 mb-8">
              <h2 className="text-earth font-medium mb-4">
                {t({ ko: "더 깊이 들어가기", en: "Go Deeper", ja: "さらに深く", zh: "深入探索" })}
              </h2>
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                {[
                  {
                    href: "/cases/jeju",
                    label: { ko: "제주 — 정착의 전통", en: "Jeju — Traditions of Settlement", ja: "済州 — 定着の伝統", zh: "濟州——定著的傳統" },
                  },
                  {
                    href: "/cases/okinawa",
                    label: { ko: "오키나와 — 국가지정, 그 이후", en: "Okinawa — After National Designation", ja: "沖縄 — 国指定、その後", zh: "沖繩——國家指定之後" },
                  },
                  {
                    href: "/cases/taiwan",
                    label: { ko: "대만 — 등재되지 않은 전통", en: "Taiwan — Traditions Outside the List", ja: "台湾 — 登録されない伝統", zh: "台灣——未被列名的傳統" },
                  },
                  {
                    href: "/fieldwork",
                    label: { ko: "현장 기록", en: "Fieldwork Records", ja: "現地記録", zh: "田野記錄" },
                  },
                  {
                    href: "/publications",
                    label: { ko: "참고문헌·발행물", en: "References & Publications", ja: "参考文献・刊行物", zh: "參考文獻與出版物" },
                  },
                  {
                    href: "/support",
                    label: { ko: "연구를 잇는 방법 (후원·협력)", en: "Sustaining the Research (Support)", ja: "研究をつなぐ方法（支援・協力）", zh: "延續研究的方式（支持與合作）" },
                  },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block bg-white rounded-xl px-5 py-4 border border-earth/8 text-text/80 hover:text-earth hover:border-earth/30 transition-colors"
                  >
                    {t(item.label)} →
                  </Link>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <p className="text-xs text-text/40">
              {t({
                ko: "이 페이지의 내용은 포스터(검토용 v1.2)와 연동됩니다. 인용과 관찰은 잠정본이며, 전사본 확정 후 갱신됩니다.",
                en: "This page mirrors the poster (review draft v1.2). Quotations and observations are provisional and will be updated once transcripts are finalized.",
                ja: "このページの内容はポスター（検討用v1.2）と連動しています。引用と観察は暫定版であり、書き起こし確定後に更新されます。",
                zh: "本頁內容與海報（審閱版v1.2）連動。引文與觀察為暫定版本，逐字稿確定後將更新。",
              })}
            </p>
          </FadeIn>
        </section>
      </main>
      <Footer />
    </>
  );
}
