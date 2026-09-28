import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import Link from "next/link";

export const metadata = {
  title: "Case Studies | Surviving Traditions",
  description: "제주, 오키나와, 대만 — 세 개의 섬, 세 가지 생존 방식",
};

const cases = [
  {
    slug: "jeju",
    tag: "Jeju, Korea",
    title: "제주 — 칠머리당 영등굿",
    sub: "Chilmeoridang Yeongdeung-gut",
    body: "영등굿은 바다에서 일하는 사람들의 삶과 분리되지 않는 생활이었다고 이야기된다. 1980년 국가 지정, 2009년 UNESCO 등재 — 그 전후로 무엇이 달라졌는가.",
    keywords: ["UNESCO ICH 2009", "정착형 생존", "의례", "단골 공동체"],
    status: "현장 답사 완료 (2026.03.31-04.02)",
  },
  {
    slug: "okinawa",
    tag: "Okinawa, Japan",
    title: "오키나와 — 국가지정, 그 이후",
    sub: "琉球 Ryukyu · Kumiodori",
    body: "류큐 처분으로 왕국이 해체되고 오키나와현으로 편입(1879). 구미오도리는 왕국의 외교 예술에서 민족 정체성의 상징으로 변환되었다. 1972년 국가지정 이후 국가와 민간의 경로를 묻는다.",
    keywords: ["UNESCO ICH 2010", "류큐 처분", "정체성", "계보 전승"],
    status: "답사 완료 (2026.05-06)",
  },
  {
    slug: "taiwan",
    tag: "Taiwan",
    title: "대만 — 등재되지 않은 전통",
    sub: "台灣 · Bunun Ritual",
    body: "UNESCO에 등재되지 않은 사례. 부눈족 의례가 식민화·강제이주·관광 정책 속에서 국가 등재 밖에서 어떻게 살아남는가. 문화적 번역과 원주민 주체성의 교차점.",
    keywords: ["UNESCO 밖", "부눈족", "문화적 번역", "원주민 주체성"],
    status: "답사 완료 (2026.04)",
  },
];

export default function CasesPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <section className="py-20 px-6 max-w-3xl mx-auto">
          <FadeIn>
            <h1 className="font-serif text-[clamp(1.8rem,5vw,2.8rem)] text-deep mb-4">
              Case Studies
            </h1>
            <p className="text-earth font-light mb-4">사례 연구</p>
            <p className="text-sm text-text/60 font-light mb-12 max-w-lg">
              세 개의 섬, 세 가지 생존 방식. 각 사례는 독립적이면서도
              &lsquo;제도와 자생력&rsquo;이라는 공통 질문으로 연결됩니다.
            </p>
            <Link
              href="/compare"
              className="inline-block -mt-6 mb-12 text-sm text-earth border-b border-dotted border-earth/40 hover:border-earth transition-colors"
            >
              세 사례 나란히 보기 · Side by side →
            </Link>
          </FadeIn>

          <div className="grid grid-cols-1 gap-6">
            {cases.map((c, i) => (
              <FadeIn key={c.slug} delay={i * 0.1}>
                <Link href={`/cases/${c.slug}`} className="block group">
                  <div className="bg-white rounded-2xl overflow-hidden shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-shadow">
                    <div className="px-7 pt-6 pb-4 border-b border-earth/6">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-xs uppercase tracking-widest text-sage">
                          {c.tag}
                        </p>
                        <span className="text-[0.7rem] px-2 py-0.5 rounded-full bg-warm text-earth/70">
                          {c.status}
                        </span>
                      </div>
                      <h2 className="text-lg text-deep font-medium">
                        {c.title}
                      </h2>
                      <p className="font-serif italic text-earth text-sm">
                        {c.sub}
                      </p>
                    </div>
                    <div className="px-7 py-4 text-[0.93rem] font-light leading-relaxed text-text/80">
                      {c.body}
                    </div>
                    <div className="px-7 pb-5 flex gap-2 flex-wrap">
                      {c.keywords.map((kw) => (
                        <span
                          key={kw}
                          className="text-xs px-3 py-1 bg-warm rounded-full text-earth"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
