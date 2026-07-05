"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import Link from "next/link";
import { useT } from "@/lib/i18n";

const ways = [
  {
    title: { ko: "개인 후원", en: "Individual Support", ja: "個人支援", zh: "個人支持" },
    desc: {
      ko: "다음 현장, 번역, 전사, 아카이브, 공개 자료 제작을 잇는 데 쓰입니다. 후원금의 사용처는 구체적으로 공개합니다.",
      en: "Funds the next fieldwork, translation, transcription, archiving, and open-access materials. How funds are used is disclosed concretely.",
      ja: "次の現地調査、翻訳、書き起こし、アーカイブ、公開資料の制作につながります。使途は具体的に公開します。",
      zh: "用於延續下一次田野調查、翻譯、逐字稿、檔案庫與公開資料的製作。資金用途將具體公開。",
    },
  },
  {
    title: { ko: "기관 협력", en: "Institutional Partnership", ja: "機関協力", zh: "機構合作" },
    desc: {
      ko: "문화기관·연구기관·재단과의 공동 기획, 국제 교류, 프로그램 협력을 환영합니다.",
      en: "We welcome joint projects, international exchange, and program collaboration with cultural institutions, research bodies, and foundations.",
      ja: "文化機関・研究機関・財団との共同企画、国際交流、プログラム協力を歓迎します。",
      zh: "歡迎與文化機構、研究機構及基金會共同策劃、國際交流與項目合作。",
    },
  },
  {
    title: { ko: "자료 제공", en: "Sharing Materials", ja: "資料提供", zh: "提供資料" },
    desc: {
      ko: "전통 공연예술 공동체에 관한 기록, 사진, 구술, 문헌 — 어떤 형태든 연구를 두텁게 합니다.",
      en: "Records, photographs, oral histories, documents about traditional performing arts communities — in any form, they thicken this research.",
      ja: "伝統芸能共同体に関する記録、写真、口述、文献 — どんな形であれ研究を厚くします。",
      zh: "關於傳統表演藝術社群的紀錄、照片、口述與文獻——無論何種形式，都能讓研究更加厚實。",
    },
  },
  {
    title: { ko: "강연·워크숍 의뢰", en: "Talks & Workshops", ja: "講演・ワークショップ", zh: "演講與工作坊" },
    desc: {
      ko: "연구 내용을 나누는 강연, 워크숍, 자문 의뢰를 받습니다. 연구가 현장과 만나는 또 하나의 방식입니다.",
      en: "We accept invitations for talks, workshops, and consultation. Another way this research meets the field.",
      ja: "研究内容を分かち合う講演、ワークショップ、諮問の依頼を受け付けています。研究が現場と出会うもう一つの方法です。",
      zh: "接受演講、工作坊與諮詢邀約。這是研究與現場相遇的另一種方式。",
    },
  },
  {
    title: { ko: "연구 파트너십", en: "Research Partnership", ja: "研究パートナーシップ", zh: "研究夥伴關係" },
    desc: {
      ko: "제주·오키나와·대만을 넘어, 살아남는 전통을 함께 묻는 연구자·실천가와의 장기 협력을 찾습니다.",
      en: "Beyond Jeju, Okinawa, and Taiwan — we seek long-term collaboration with researchers and practitioners who share these questions about surviving traditions.",
      ja: "済州・沖縄・台湾を越えて、生き延びる伝統を共に問う研究者・実践者との長期的な協力を探しています。",
      zh: "在濟州、沖繩與台灣之外，我們尋找願意共同追問「倖存的傳統」的研究者與實踐者，建立長期合作。",
    },
  },
];

export default function SupportPage() {
  const t = useT();

  return (
    <>
      <Header />
      <main className="pt-20">
        <section className="py-20 px-6 max-w-3xl mx-auto">
          <FadeIn>
            <p className="text-xs text-sage uppercase tracking-widest mb-2">
              Support & Collaborate
            </p>
            <h1 className="font-serif text-[clamp(1.8rem,5vw,2.8rem)] text-deep mb-8">
              {t({
                ko: "연구를 잇는 방법",
                en: "Sustaining the Research",
                ja: "研究をつなぐ方法",
                zh: "延續研究的方式",
              })}
            </h1>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="bg-white rounded-2xl p-8 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8 mb-8">
              <p className="text-[1rem] leading-relaxed font-light text-text/85">
                {t({
                  ko: "이 연구는 사라지는 전통을 불쌍하게 기록하는 프로젝트가 아닙니다. 살아남기 위해 무엇을 바꾸고, 무엇을 지키고, 무엇을 잃는지 가까이에서 묻는 장기 연구입니다. 다음 현장과 번역, 아카이브, 공개 자료 제작을 함께 이어갈 후원자와 협력 기관을 찾습니다.",
                  en: "This is not a project that records disappearing traditions out of pity. It is long-term research that asks, up close, what communities change, keep, and lose in order to survive. We are looking for supporters and partner institutions to carry the next fieldwork, translations, archives, and open materials forward together.",
                  ja: "この研究は、消えゆく伝統を憐れんで記録するプロジェクトではありません。生き延びるために何を変え、何を守り、何を失うのかを間近で問う長期研究です。次の現地調査、翻訳、アーカイブ、公開資料の制作を共に続けてくれる支援者と協力機関を探しています。",
                  zh: "這不是一個以憐憫記錄消逝傳統的計畫，而是一項近距離追問社群為了存續而改變什麼、守住什麼、失去什麼的長期研究。我們正在尋找願意一同延續下一次田野、翻譯、檔案庫與公開資料製作的支持者與合作機構。",
                })}
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="space-y-4 mb-8">
              {ways.map((w, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-6 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8"
                >
                  <h2 className="text-earth font-medium mb-2">{t(w.title)}</h2>
                  <p className="text-sm leading-relaxed font-light text-text/75">
                    {t(w.desc)}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="bg-deep text-white rounded-2xl p-8">
              <h2 className="font-serif text-xl text-white/90 mb-3">
                {t({ ko: "연락", en: "Contact", ja: "連絡", zh: "聯絡" })}
              </h2>
              <p className="text-sm font-light text-white/75 leading-relaxed mb-4">
                {t({
                  ko: "참여 방식은 위 다섯 가지에 갇혀 있지 않습니다. 연구와 만나고 싶은 방식이 있다면 어떤 형태든 들려주세요.",
                  en: "Participation is not limited to the five ways above. If there is a way you would like to meet this research, tell us — in any form.",
                  ja: "参加の方法は上の五つに限られません。この研究と出会いたい方法があれば、どんな形でもお聞かせください。",
                  zh: "參與方式不限於以上五種。若您有想與這項研究相遇的方式，無論何種形式，都請告訴我們。",
                })}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="mailto:saemyi@gmail.com"
                  className="inline-block bg-white text-deep text-sm px-5 py-2.5 rounded-full hover:bg-warm transition-colors"
                >
                  saemyi@gmail.com
                </a>
                <Link
                  href="/join"
                  className="inline-block border border-white/30 text-white/90 text-sm px-5 py-2.5 rounded-full hover:bg-white/10 transition-colors"
                >
                  {t({ ko: "참여 문의 남기기", en: "Leave an Inquiry", ja: "参加のお問い合わせ", zh: "留下參與詢問" })}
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
