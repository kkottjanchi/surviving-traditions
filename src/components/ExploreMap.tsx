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
    <section className="py-16 px-6 bg-white/60">
      <div className="max-w-5xl mx-auto">
        <p className="text-xs text-sage uppercase tracking-widest mb-2 text-center">
          {t({ ko: "무엇부터 볼까요?", en: "Where would you like to start?", pt: "Por onde quer começar?", ja: "何からご覧になりますか？", zh: "從哪裡開始？" })}
        </p>
        <h2 className="font-serif text-2xl text-deep text-center mb-8">
          {t({
            ko: "이 아카이브가 담고 있는 것",
            en: "What this archive holds",
            pt: "O que este arquivo contém",
            ja: "このアーカイブが収めているもの",
            zh: "這個檔案庫收藏的內容",
          })}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((it) => (
            <Link
              key={it.href}
              href={it.href}
              className="block bg-white rounded-2xl p-6 border border-earth/10 hover:border-accent/50 hover:-translate-y-0.5 transition-all shadow-[0_2px_12px_rgba(44,36,22,0.04)]"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-accent" aria-hidden>{it.icon}</span>
                <span className="font-medium text-deep">{t(it.title)}</span>
              </div>
              <p className="text-sm font-light text-text/65 leading-relaxed">{t(it.desc)}</p>
              <p className="text-xs text-earth mt-3">→</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
