"use client";

import Link from "next/link";
import { useT } from "@/lib/i18n";

const items = [
  {
    href: "/research",
    icon: "◈",
    title: { ko: "이론과 제도", en: "Theory & Institutions", pt: "Teoria e Instituições", ja: "理論と制度", zh: "理論與制度" },
    desc: {
      ko: "경험의 멸종, 세 겹의 단절, 각국 무형유산법 — 이 연구의 뼈대",
      en: "The extinction of experience, three disconnections, and each country's heritage laws — the backbone of this research.",
      pt: "A extinção da experiência, as três desconexões e as leis do património de cada país — a espinha dorsal desta investigação.",
      ja: "経験の絶滅、三つの断絶、各国の無形遺産法 — この研究の骨格。",
      zh: "經驗的滅絕、三重斷裂、各國無形遺產法——本研究的骨架。",
    },
  },
  {
    href: "/cases",
    icon: "◉",
    title: { ko: "세 개의 섬", en: "Three Islands", pt: "Três Ilhas", ja: "三つの島", zh: "三座島嶼" },
    desc: {
      ko: "제주·오키나와·대만 — 같은 압력, 세 가지 다른 생존. 현장의 목소리와 함께",
      en: "Jeju, Okinawa, Taiwan — the same pressure, three different survivals, with voices from the field.",
      pt: "Jeju, Okinawa, Taiwan — a mesma pressão, três sobrevivências diferentes, com vozes do terreno.",
      ja: "済州・沖縄・台湾 — 同じ圧力、三つの異なる生存。現場の声とともに。",
      zh: "濟州、沖繩、台灣——相同的壓力，三種不同的生存，附田野之聲。",
    },
  },
  {
    href: "/compare",
    icon: "▥",
    title: { ko: "나란히 보기", en: "Side by Side", pt: "Lado a Lado", ja: "並べて見る", zh: "並列比較" },
    desc: {
      ko: "세 사례를 같은 기준으로 한 화면에 — 제도의 자리, 연도, 현장의 목소리, 열린 질문",
      en: "The three cases on one page, read along the same layers — institutional position, key years, voices from the field, open questions.",
      pt: "Os três casos numa só página, lidos pelas mesmas camadas — posição institucional, anos-chave, vozes do terreno, questões em aberto.",
      ja: "三つの事例を同じ基準で一画面に — 制度上の位置、年、現場の声、開かれた問い。",
      zh: "以同一標準在一頁並列三個案例——制度位置、關鍵年份、田野之聲、開放性問題。",
    },
  },
  {
    href: "/poster",
    icon: "▤",
    title: { ko: "ISTR 발표", en: "ISTR Presentation", pt: "Apresentação ISTR", ja: "ISTR発表", zh: "ISTR發表" },
    desc: {
      ko: "리스본 학회 포스터의 연구 질문과 다섯 가지 잠정 관찰",
      en: "The research question and five tentative observations from our Lisbon conference poster.",
      pt: "A pergunta de investigação e as cinco observações provisórias do nosso póster em Lisboa.",
      ja: "リスボン学会ポスターの研究の問いと五つの暫定的観察。",
      zh: "里斯本學會海報的研究問題與五項暫定觀察。",
    },
  },
  {
    href: "/fieldwork",
    icon: "✎",
    title: { ko: "현장 기록", en: "Fieldwork", pt: "Trabalho de Campo", ja: "現地記録", zh: "田野記錄" },
    desc: {
      ko: "5개 심층 인터뷰, 14개 영상, 20장의 사진 — 세 섬에서 가져온 것들",
      en: "Five in-depth interviews, fourteen videos, twenty photographs — what we brought back from three islands.",
      pt: "Cinco entrevistas em profundidade, catorze vídeos, vinte fotografias — o que trouxemos das três ilhas.",
      ja: "5つの深層インタビュー、14の映像、20枚の写真 — 三つの島から持ち帰ったもの。",
      zh: "五次深度訪談、十四段影片、二十張照片——我們從三座島帶回的東西。",
    },
  },
  {
    href: "/join",
    icon: "✉",
    title: { ko: "함께하기", en: "Join Us", pt: "Junte-se a Nós", ja: "参加する", zh: "加入我們" },
    desc: {
      ko: "당신 곁의 살아남은 전통을 들려주세요 — 30초면 충분해요",
      en: "Tell us about a surviving tradition near you — it takes 30 seconds.",
      pt: "Fale-nos de uma tradição sobrevivente perto de si — bastam 30 segundos.",
      ja: "あなたのそばの生き残った伝統を聞かせてください — 30秒で十分です。",
      zh: "告訴我們您身邊倖存的傳統——只需30秒。",
    },
  },
  {
    href: "/support",
    icon: "♥",
    title: { ko: "후원하기", en: "Support", pt: "Apoiar", ja: "支援する", zh: "支持" },
    desc: {
      ko: "커피 한 잔이 다음 현장의 통역 한 시간이 됩니다 (PayPal)",
      en: "A cup of coffee becomes an hour of fieldwork interpretation (PayPal).",
      pt: "Uma chávena de café torna-se uma hora de interpretação no terreno (PayPal).",
      ja: "コーヒー一杯が、次の現地調査の通訳一時間になります（PayPal）。",
      zh: "一杯咖啡，就是下一次田野的一小時口譯（PayPal）。",
    },
  },
];

export default function ExploreMap() {
  const t = useT();

  return (
    // 카드 격자 대신 번호 붙은 목차(index) — 발굴 기록의 층위 목록처럼 읽히도록
    <section className="py-16 md:py-24 px-5 sm:px-6 border-t border-earth/15">
      <div className="max-w-5xl mx-auto grid gap-10 md:grid-cols-[16rem_1fr] md:gap-14">
        <div className="md:sticky md:top-24 md:self-start">
          <p className="text-[0.72rem] text-sage uppercase tracking-[0.18em] mb-3">
            {t({ ko: "무엇부터 볼까요?", en: "Where would you like to start?", pt: "Por onde quer começar?", ja: "何からご覧になりますか？", zh: "從哪裡開始？" })}
          </p>
          <h2 className="font-serif text-[clamp(1.6rem,3.5vw,2.2rem)] leading-tight text-deep">
            {t({
              ko: "이 아카이브가 담고 있는 것",
              en: "What this archive holds",
              pt: "O que este arquivo contém",
              ja: "このアーカイブが収めているもの",
              zh: "這個檔案庫收藏的內容",
            })}
          </h2>
        </div>
        <ol className="border-t border-earth/20">
          {items.map((it, i) => (
            <li key={it.href} className="border-b border-earth/20">
              <Link
                href={it.href}
                className="group grid grid-cols-[2.5rem_1fr_auto] gap-x-4 items-baseline py-5 md:py-6"
              >
                <span className="font-serif italic text-accent text-sm tabular" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="block text-deep font-medium text-[1.05rem] group-hover:text-earth transition-colors">
                    {t(it.title)}
                  </span>
                  <span className="block mt-1 text-sm font-light text-text/65 leading-relaxed">
                    {t(it.desc)}
                  </span>
                </span>
                <span
                  aria-hidden
                  className="text-earth/60 group-hover:text-accent group-hover:translate-x-1 transition-all"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
