"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import { useT } from "@/lib/i18n";

export default function JoinPage() {
  const t = useT();

  return (
    <>
      <Header />
      <main className="pt-20">
        <section className="py-20 px-6 max-w-3xl mx-auto">
          <FadeIn>
            <h1 className="font-serif text-[clamp(1.8rem,5vw,2.8rem)] text-deep mb-4">
              Join
            </h1>
            <p className="text-earth font-light mb-12">
              {t({
                ko: "함께하기",
                en: "Join Us",
                pt: "Junte-se a Nós",
                ja: "参加する",
                zh: "加入我們",
              })}
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="bg-white rounded-2xl p-10 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8 mb-8">
              <p className="font-serif text-xl text-deep leading-relaxed mb-6">
                {t({
                  ko: "당신의 지역에도 살아남은 전통이 있나요?",
                  en: "Are there surviving traditions in your region?",
                  pt: "Há tradições sobreviventes na sua região?",
                  ja: "あなたの地域にも生き残った伝統がありますか？",
                  zh: "您的地區也有存續的傳統嗎？",
                })}
              </p>
              <p className="text-[0.95rem] font-light text-text/75 leading-relaxed mb-4">
                {t({
                  ko: "연구자, 예술인, 기록자, 후원자, 자료를 가진 분 — 어떤 형태의 참여든 좋습니다. 관심이 있으시면 연락 주세요. 함께할 방법을 같이 찾겠습니다.",
                  en: "Researchers, artists, documentarians, supporters, holders of materials — any form of participation is welcome. If you are interested, contact us. We will find a way to work together.",
                  pt: "Investigadores, artistas, documentaristas, apoiantes, detentores de materiais — qualquer forma de participação é bem-vinda. Se tiver interesse, contacte-nos. Encontraremos juntos uma forma de colaborar.",
                  ja: "研究者、芸術家、記録者、支援者、資料をお持ちの方 — どんな形の参加でも歓迎します。ご関心があればご連絡ください。一緒にできる方法を探します。",
                  zh: "研究者、藝術家、記錄者、支持者、持有資料的人——歡迎任何形式的參與。如有興趣請與我們聯繫，我們將一起尋找合作的方式。",
                })}
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="bg-warm/70 border border-accent/25 rounded-2xl p-8 text-center mb-8">
              <p className="font-serif text-lg text-deep mb-2">
                {t({
                  ko: "30초면 됩니다 — 한 줄만 들려주세요",
                  en: "It takes 30 seconds — tell us in one line",
                  pt: "Bastam 30 segundos — conte-nos numa linha",
                  ja: "30秒でOK — 一行だけ聞かせてください",
                  zh: "只需30秒——告訴我們一句話就好",
                })}
              </p>
              <p className="text-sm font-light text-text/70 mb-5">
                {t({
                  ko: "버튼을 누르면 세 칸짜리 메일이 열립니다. 이름, 지역, 그리고 당신 곁의 살아남은 전통 — 그거면 충분해요.",
                  en: "The button opens a pre-filled email with three short lines: your name, where you're based, and a surviving tradition near you. That's all we need.",
                  pt: "O botão abre um email pré-preenchido com três linhas curtas: o seu nome, onde vive e uma tradição sobrevivente perto de si. É tudo o que precisamos.",
                  ja: "ボタンを押すと3行のメールが開きます。お名前、地域、あなたのそばの生き残った伝統 — それで十分です。",
                  zh: "按下按鈕會開啟一封三行的郵件：您的名字、所在地、您身邊倖存的傳統——這就夠了。",
                })}
              </p>
              <a
                href="mailto:kccf.rpt@gmail.com?subject=[Surviving%20Traditions]%20Hello!&body=My%20name%3A%0AWhere%20I%27m%20based%3A%0AA%20surviving%20tradition%20in%20my%20region%3A%0A%0AI%27d%20like%20to%3A%20(hear%20updates%20%2F%20share%20materials%20%2F%20collaborate)"
                className="inline-block bg-accent text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-earth transition-colors"
              >
                {t({ ko: "30초 인사 보내기", en: "Send a 30-second hello", pt: "Enviar um olá de 30 segundos", ja: "30秒の挨拶を送る", zh: "送出30秒問候" })}
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="bg-deep text-white rounded-2xl p-10 text-center">
              <p className="text-sm text-white/60 mb-3">
                {t({ ko: "연락처", en: "Contact", pt: "Contacto", ja: "連絡先", zh: "聯絡方式" })}
              </p>
              <a
                href="mailto:kccf.rpt@gmail.com?subject=[Surviving%20Traditions]%20%EC%B0%B8%EC%97%AC%20%EB%AC%B8%EC%9D%98"
                className="inline-block bg-white text-deep text-base px-8 py-3 rounded-full hover:bg-warm transition-colors font-medium"
              >
                kccf.rpt@gmail.com
              </a>
              <p className="text-xs text-white/40 mt-4">
                {t({
                  ko: "이름·활동 지역·관심 있는 참여 방식을 간단히 적어 보내 주세요.",
                  en: "Please briefly tell us your name, region, and how you would like to participate.",
                  pt: "Indique brevemente o seu nome, a sua região e a forma como gostaria de participar.",
                  ja: "お名前・活動地域・ご希望の参加方法を簡単にお書きください。",
                  zh: "請簡單寫下您的姓名、活動地區與希望的參與方式。",
                })}
              </p>
            </div>
          </FadeIn>
        </section>
      </main>
      <Footer />
    </>
  );
}
