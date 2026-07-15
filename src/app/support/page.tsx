"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import Link from "next/link";
import { useState } from "react";
import { useT } from "@/lib/i18n";

const ways = [
  {
    title: { ko: "개인 후원", en: "Individual Support", pt: "Apoio Individual", ja: "個人支援", zh: "個人支持" },
    desc: {
      ko: "다음 현장, 번역, 전사, 아카이브, 공개 자료 제작을 잇는 데 쓰입니다. 후원금의 사용처는 구체적으로 공개합니다.",
      en: "Funds the next fieldwork, translation, transcription, archiving, and open-access materials. How funds are used is disclosed concretely.",
      pt: "Financia o próximo trabalho de campo, tradução, transcrição, arquivo e materiais de acesso aberto. A utilização dos fundos é divulgada de forma concreta.",
      ja: "次の現地調査、翻訳、書き起こし、アーカイブ、公開資料の制作につながります。使途は具体的に公開します。",
      zh: "用於延續下一次田野調查、翻譯、逐字稿、檔案庫與公開資料的製作。資金用途將具體公開。",
    },
  },
  {
    title: { ko: "기관 협력", en: "Institutional Partnership", pt: "Parceria Institucional", ja: "機関協力", zh: "機構合作" },
    desc: {
      ko: "문화기관·연구기관·재단과의 공동 기획, 국제 교류, 프로그램 협력을 환영합니다.",
      en: "We welcome joint projects, international exchange, and programme collaboration with cultural institutions, research bodies, and foundations.",
      pt: "Acolhemos com agrado projetos conjuntos, intercâmbio internacional e colaboração em programas com instituições culturais, organismos de investigação e fundações.",
      ja: "文化機関・研究機関・財団との共同企画、国際交流、プログラム協力を歓迎します。",
      zh: "歡迎與文化機構、研究機構及基金會共同策劃、國際交流與項目合作。",
    },
  },
  {
    title: { ko: "자료 제공", en: "Sharing Materials", pt: "Partilha de Materiais", ja: "資料提供", zh: "提供資料" },
    desc: {
      ko: "무형유산 공동체에 관한 기록, 사진, 구술, 문헌 — 어떤 형태든 연구를 두텁게 합니다.",
      en: "Records, photographs, oral histories, documents about intangible cultural heritage communities — in any form, they thicken this research.",
      pt: "Registos, fotografias, histórias orais, documentos sobre comunidades de património cultural imaterial — em qualquer forma, tornam esta investigação mais densa.",
      ja: "無形遺産共同体に関する記録、写真、口述、文献 — どんな形であれ研究を厚くします。",
      zh: "關於無形遺產社群的紀錄、照片、口述與文獻——無論何種形式，都能讓研究更加厚實。",
    },
  },
  {
    title: { ko: "강연·워크숍 의뢰", en: "Talks & Workshops", pt: "Palestras e Workshops", ja: "講演・ワークショップ", zh: "演講與工作坊" },
    desc: {
      ko: "연구 내용을 나누는 강연, 워크숍, 자문 의뢰를 받습니다. 연구가 현장과 만나는 또 하나의 방식입니다.",
      en: "We accept invitations for talks, workshops, and consultation. Another way this research meets the field.",
      pt: "Aceitamos convites para palestras, workshops e consultoria. Mais uma forma de esta investigação se encontrar com o terreno.",
      ja: "研究内容を分かち合う講演、ワークショップ、諮問の依頼を受け付けています。研究が現場と出会うもう一つの方法です。",
      zh: "接受演講、工作坊與諮詢邀約。這是研究與現場相遇的另一種方式。",
    },
  },
  {
    title: { ko: "연구 파트너십", en: "Research Partnership", pt: "Parceria de Investigação", ja: "研究パートナーシップ", zh: "研究夥伴關係" },
    desc: {
      ko: "제주·오키나와·대만을 넘어, 살아남는 전통을 함께 묻는 연구자·실천가와의 장기 협력을 찾습니다.",
      en: "Beyond Jeju, Okinawa, and Taiwan — we seek long-term collaboration with researchers and practitioners who share these questions about surviving traditions.",
      pt: "Para além de Jeju, Okinawa e Taiwan — procuramos colaboração de longo prazo com investigadores e profissionais que partilhem estas perguntas sobre tradições sobreviventes.",
      ja: "済州・沖縄・台湾を越えて、生き延びる伝統を共に問う研究者・実践者との長期的な協力を探しています。",
      zh: "在濟州、沖繩與台灣之外，我們尋找願意共同追問「倖存的傳統」的研究者與實踐者，建立長期合作。",
    },
  },
];

const BANK_NAME = "카카오뱅크";
const ACCOUNT_DISPLAY = "3333-16-6488983";
const ACCOUNT_RAW = "3333166488983";
const PAYPAL_ME = "https://www.paypal.me/ssohap";

function DonateBlock() {
  const t = useT();
  const [copied, setCopied] = useState(false);

  async function copyAccount() {
    try {
      await navigator.clipboard.writeText(`${BANK_NAME} ${ACCOUNT_DISPLAY}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* clipboard 미지원 브라우저: 텍스트가 화면에 이미 노출되어 있음 */
    }
  }

  function tossSend(amount?: number) {
    const amt = amount ? `amount=${amount}&` : "";
    window.location.href = `supertoss://send?${amt}bank=${encodeURIComponent(BANK_NAME)}&accountNo=${ACCOUNT_RAW}`;
  }

  const presets = [
    { amount: 5000, label: { ko: "커피 한 잔 5,000", en: "A coffee 5,000", pt: "Um café 5,000", ja: "コーヒー一杯 5,000", zh: "一杯咖啡 5,000" } },
    { amount: 10000, label: { ko: "전사 한 페이지 10,000", en: "A page 10,000", pt: "Uma página 10,000", ja: "一ページ 10,000", zh: "一頁 10,000" } },
    { amount: 30000, label: { ko: "통역 한 시간 30,000", en: "An hour 30,000", pt: "Uma hora 30,000", ja: "一時間 30,000", zh: "一小時 30,000" } },
  ];

  return (
    <div className="bg-deep text-white rounded-2xl p-8 mb-8">
      <p className="text-xs text-accent uppercase tracking-widest mb-2">
        {t({ ko: "지금 바로 후원하기", en: "Support Right Now", pt: "Apoiar Agora Mesmo", ja: "今すぐ支援する", zh: "立即支持" })}
      </p>
      <p className="font-serif text-xl text-white/90 mb-6">
        {t({
          ko: "커피 한 잔이 다음 현장의 통역 한 시간이 됩니다.",
          en: "A cup of coffee becomes an hour of fieldwork interpretation.",
          pt: "Uma chávena de café torna-se uma hora de interpretação no trabalho de campo.",
          ja: "コーヒー一杯が、次の現地調査の通訳一時間になります。",
          zh: "一杯咖啡，就是下一次田野的一小時口譯。",
        })}
      </p>

      {/* 국내 계좌 */}
      <div className="bg-white/8 rounded-xl p-5 mb-4">
        <p className="text-xs text-white/50 mb-1">
          {t({ ko: "국내 후원 계좌", en: "Korean bank account (KRW)", pt: "Conta bancária coreana (KRW)", ja: "韓国国内の支援口座", zh: "韓國國內支持帳戶" })}
        </p>
        <p className="text-lg font-medium tracking-wide mb-4">
          {BANK_NAME} {ACCOUNT_DISPLAY}
          <span className="text-sm text-white/50 font-light"> · 최샘이</span>
        </p>
        <div className="flex flex-wrap gap-2 mb-3">
          <button
            onClick={copyAccount}
            className="bg-white text-deep text-sm font-medium px-5 py-2.5 rounded-full hover:bg-warm transition-colors"
          >
            {copied
              ? t({ ko: "복사됐어요", en: "Copied!", pt: "Copiado!", ja: "コピーしました", zh: "已複製" })
              : t({ ko: "계좌번호 복사", en: "Copy account number", pt: "Copiar número de conta", ja: "口座番号をコピー", zh: "複製帳號" })}
          </button>
          <button
            onClick={() => tossSend()}
            className="bg-accent text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-earth transition-colors"
          >
            {t({ ko: "토스로 바로 보내기", en: "Send via Toss", pt: "Enviar via Toss", ja: "Tossですぐ送る", zh: "用Toss立即匯款" })}
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {presets.map((p) => (
            <button
              key={p.amount}
              onClick={() => tossSend(p.amount)}
              className="border border-white/25 text-white/80 text-xs px-3.5 py-2 rounded-full hover:bg-white/10 transition-colors"
            >
              {t(p.label)}
            </button>
          ))}
        </div>
        <p className="text-[0.7rem] text-white/35 mt-3">
          {t({
            ko: "토스 버튼은 토스 앱이 설치된 휴대폰에서 열립니다. 다른 은행 앱에서는 계좌번호를 복사해 보내 주세요.",
            en: "The Toss button opens on phones with the Toss app installed. From other banking apps, copy the account number.",
            pt: "O botão Toss abre em telemóveis com a aplicação Toss instalada. A partir de outras aplicações bancárias, copie o número de conta.",
            ja: "TossボタンはTossアプリがインストールされたスマートフォンで開きます。他の銀行アプリでは口座番号をコピーしてください。",
            zh: "Toss按鈕在安裝了Toss應用的手機上開啟。其他銀行應用請複製帳號匯款。",
          })}
        </p>
      </div>

      {/* 해외 후원 — PayPal */}
      <div className="bg-white/8 rounded-xl p-5">
        <p className="text-xs text-white/50 mb-1">
          {t({ ko: "해외에서 후원하기 (PayPal · 카드)", en: "Support from abroad (PayPal · Card)", pt: "Apoiar a partir do estrangeiro (PayPal · Cartão)", ja: "海外からの支援（PayPal・カード）", zh: "海外支持（PayPal・信用卡）" })}
        </p>
        <p className="text-sm font-light text-white/75 leading-relaxed mb-4">
          {t({
            ko: "PayPal 계정이 없어도 카드로 바로 후원할 수 있습니다.",
            en: "You can donate instantly by card — no PayPal account needed.",
            pt: "Pode doar de imediato com cartão — sem necessidade de conta PayPal.",
            ja: "PayPalアカウントがなくても、カードですぐに支援できます。",
            zh: "即使沒有PayPal帳戶，也可以直接用信用卡支持。",
          })}
        </p>
        <div className="flex flex-wrap gap-2 mb-3">
          <a
            href={PAYPAL_ME}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-deep text-sm font-medium px-5 py-2.5 rounded-full hover:bg-warm transition-colors"
          >
            {t({ ko: "PayPal로 후원하기", en: "Donate via PayPal", pt: "Doar via PayPal", ja: "PayPalで支援する", zh: "透過PayPal支持" })}
          </a>
        </div>
        <div className="flex flex-wrap gap-2">
          {[5, 10, 20].map((eur) => (
            <a
              key={eur}
              href={`${PAYPAL_ME}/${eur}EUR`}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/25 text-white/80 text-xs px-3.5 py-2 rounded-full hover:bg-white/10 transition-colors"
            >
              €{eur}
            </a>
          ))}
          <a
            href="mailto:kccf.rpt@gmail.com?subject=[Surviving%20Traditions]%20International%20Support"
            className="border border-white/25 text-white/60 text-xs px-3.5 py-2 rounded-full hover:bg-white/10 transition-colors"
          >
            {t({ ko: "은행송금(Wise/SWIFT)은 이메일로", en: "Bank transfer (Wise/SWIFT) — email us", pt: "Transferência bancária (Wise/SWIFT) — contacte-nos por email", ja: "銀行送金（Wise/SWIFT）はメールで", zh: "銀行匯款（Wise/SWIFT）請來信" })}
          </a>
        </div>
      </div>

      <p className="text-xs text-white/40 mt-5 leading-relaxed">
        {t({
          ko: "후원금은 다음 답사·통역·전사·번역·아카이브 공개 제작에 쓰이며, 사용처는 이 사이트에 구체적으로 공개합니다.",
          en: "Donations fund the next fieldwork, interpretation, transcription, translation, and open-access archives. All uses are disclosed concretely on this site.",
          pt: "Os donativos financiam o próximo trabalho de campo, interpretação, transcrição, tradução e arquivos de acesso aberto. Toda a utilização é divulgada de forma concreta neste site.",
          ja: "支援金は次の現地調査・通訳・書き起こし・翻訳・アーカイブ公開の制作に使われ、使途はこのサイトで具体的に公開します。",
          zh: "捐款用於下一次田野、口譯、逐字稿、翻譯與公開檔案的製作，用途將在本網站具體公開。",
        })}
      </p>
    </div>
  );
}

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
                pt: "Sustentar a Investigação",
                ja: "研究をつなぐ方法",
                zh: "延續研究的方式",
              })}
            </h1>
          </FadeIn>

          <FadeIn delay={0.05}>
            <DonateBlock />
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="bg-white rounded-2xl p-8 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8 mb-8">
              <p className="text-[1rem] leading-relaxed font-light text-text/85">
                {t({
                  ko: "이 연구는 사라지는 전통을 불쌍하게 기록하는 프로젝트가 아닙니다. 살아남기 위해 무엇을 바꾸고, 무엇을 지키고, 무엇을 잃는지 가까이에서 묻는 장기 연구입니다. 다음 현장과 번역, 아카이브, 공개 자료 제작을 함께 이어갈 후원자와 협력 기관을 찾습니다.",
                  en: "This is not a project that records disappearing traditions out of pity. It is long-term research that asks, up close, what communities change, keep, and lose in order to survive. We are looking for supporters and partner institutions to carry the next fieldwork, translations, archives, and open materials forward together.",
                  pt: "Este não é um projeto que regista tradições em desaparecimento por piedade. É uma investigação de longo prazo que pergunta, de perto, o que as comunidades mudam, mantêm e perdem para sobreviver. Procuramos apoiantes e instituições parceiras para levar por diante, em conjunto, o próximo trabalho de campo, as traduções, os arquivos e os materiais abertos.",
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
                {t({ ko: "연락", en: "Contact", pt: "Contacto", ja: "連絡", zh: "聯絡" })}
              </h2>
              <p className="text-sm font-light text-white/75 leading-relaxed mb-4">
                {t({
                  ko: "참여 방식은 위 다섯 가지에 갇혀 있지 않습니다. 연구와 만나고 싶은 방식이 있다면 어떤 형태든 들려주세요.",
                  en: "Participation is not limited to the five ways above. If there is a way you would like to meet this research, tell us — in any form.",
                  pt: "A participação não se limita às cinco formas acima. Se houver uma forma pela qual gostaria de se encontrar com esta investigação, diga-nos — em qualquer formato.",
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
                  {t({ ko: "참여 문의 남기기", en: "Leave an Inquiry", pt: "Deixar uma Mensagem", ja: "参加のお問い合わせ", zh: "留下參與詢問" })}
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
