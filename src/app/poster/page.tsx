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
      ko: "제도는 전통의 생존 조건이었지만, 생존을 결정한 것은 공동체의 대응 방식이었다. 제주 칠머리당 영등굿은 지정 후 위상과 제약이 함께 왔고, 오키나와 쿠미오도리는 지정 이후 국가 지원이 거의 없는 채 민간 계보가 무대를 이어왔으며, 대만 부눈 공동체는 자율성을 위해 정부(원주민위원회) 지원을 거부하고 교회 펀딩의 독립 운영을 선택했다.",
      en: "Institutions were a condition of survival — but what determined survival was how each community responded. In Jeju, designation brought status and constraint together; in Okinawa, interviewees described post-designation support as limited — private lineages kept the stage alive; the Bunun community examined in this study declined government support (the Council of Indigenous Peoples) to keep its autonomy and chose independent operation through church funding.",
      pt: "As instituições foram uma condição de sobrevivência — mas o que determinou a sobrevivência foi o modo como cada comunidade respondeu. Em Jeju, a designação trouxe, em simultâneo, estatuto e constrangimento; em Okinawa, os entrevistados descreveram o apoio pós-designação como limitado — foram as linhagens privadas que mantiveram o palco vivo; a comunidade bunun analisada neste estudo recusou o apoio governamental (do Conselho dos Povos Indígenas) para preservar a sua autonomia e optou por um funcionamento independente financiado pela igreja.",
      ja: "制度は伝統の生存条件だったが、生存を決めたのは共同体の対応方式だった。済州は指定後に地位と制約が共に訪れ、沖縄は指定後ほぼ国家支援のないまま民間の系譜が舞台をつなぎ、台湾ブヌン共同体は自律性のため政府（原住民族委員会）支援を拒み、教会ファンディングの独立運営を選んだ。",
      zh: "制度是傳統生存的條件，但決定生存的是社群的應對方式。濟州在指定後地位與限制並至；沖繩在指定後幾乎沒有國家支援，由民間系譜延續舞台；台灣布農社群為自主性而拒絕政府（原住民族委員會）資助，選擇透過教會資金獨立運營。",
    },
    link: null,
  },
  {
    num: "02",
    text: {
      ko: "전통의 전승은 보유자 개인이 아니라 공동체의 참여를 통해 재생산되었다. 관객·단골·공동체 구성원은 수동적 수혜자가 아니라 전통을 살아있게 하는 능동적 주체였다.",
      en: "Transmission was reproduced not by individual holders but through the participation of the community. Audiences, patrons, and community members were active agents who kept traditions alive, not passive beneficiaries.",
      pt: "A transmissão foi reproduzida não pelos detentores individuais, mas através da participação da comunidade. Públicos, patronos e membros da comunidade foram agentes ativos que mantiveram as tradições vivas, e não beneficiários passivos.",
      ja: "伝統の伝承は保持者個人ではなく、共同体の参加を通じて再生産された。観客・お得意・共同体の構成員は受動的な受益者ではなく、伝統を生かし続ける能動的な主体だった。",
      zh: "傳統的傳承不是由保持者個人、而是透過社群的參與而再生產。觀眾、老主顧與社群成員不是被動受益者，而是讓傳統活著的能動主體。",
    },
    link: "/cases/okinawa",
  },
  {
    num: "03",
    text: {
      ko: "체화된 지식은 문서가 아니라 공동의 실천과 감각적 경험을 통해 전승되었다. 전승은 몸과 장소와 관계 속에서 이루어진다.",
      en: "Embodied knowledge was transmitted not through documents but through shared practice and sensory experience. Transmission happens through bodies, places, and relationships.",
      pt: "O conhecimento incorporado foi transmitido não através de documentos, mas através da prática partilhada e da experiência sensorial. A transmissão acontece através de corpos, lugares e relações.",
      ja: "身体化された知識は文書ではなく、共同の実践と感覚的経験を通じて伝承された。伝承は体と場所と関係の中で行われる。",
      zh: "體化的知識不是透過文件、而是透過共同實踐與感官經驗而傳承。傳承在身體、場所與關係之中進行。",
    },
    link: "/cases/jeju",
  },
  {
    num: "04",
    text: {
      ko: "민간의 참여는 전통의 지속을 가능하게 하는 핵심 기반이었지만, 그 자체만으로는 지속가능성을 보장하지 않았다. 체화된 실천 중심의 공동체에는 어떤 지속가능성 기제가 필요한가.",
      en: "Across the three cases examined, private participation emerged as a key foundation of survival — but by itself it did not guarantee sustainability. What sustainability mechanisms do communities organized around embodied practice need?",
      pt: "Nos três casos analisados, a participação privada emergiu como fundamento essencial da sobrevivência — mas, por si só, não garantiu a sustentabilidade. De que mecanismos de sustentabilidade necessitam as comunidades organizadas em torno da prática incorporada?",
      ja: "民間の参加は伝統の持続を可能にする核心的基盤だったが、それ自体では持続可能性を保障しなかった。身体化された実践を中心とする共同体には、どんな持続可能性のメカニズムが必要か。",
      zh: "民間的參與是讓傳統得以持續的關鍵基礎，但僅靠它本身並不能保障永續性。以體化實踐為中心的社群，需要怎樣的永續機制？",
    },
    link: "/cases/taiwan",
  },
  {
    num: "05",
    text: {
      ko: "(가설) 제도와 공동체는 대립이 아니라 상호보완적인 역할을 수행한다. 전통의 형태를 지키는 것이 제도와 시스템의 영역이라면, 그 의미를 살아있게 하는 것은 민간 — 제3섹터 — 의 영역이다.",
      en: "(Hypothesis) Institutions and communities play complementary roles rather than opposed ones. If keeping a tradition's form is the domain of institutions and systems, keeping its meaning alive is the domain of the private sphere — the third sector.",
      pt: "(Hipótese) As instituições e as comunidades desempenham papéis complementares, e não opostos. Se preservar a forma de uma tradição é o domínio das instituições e dos sistemas, manter vivo o seu significado é o domínio da esfera privada — o terceiro setor.",
      ja: "（仮説）制度と共同体は対立ではなく、相互補完的な役割を果たす。伝統の形を守ることが制度とシステムの領域なら、その意味を生かし続けることは民間 — 第3セクター — の領域である。",
      zh: "（假說）制度與社群不是對立，而是扮演互補的角色。守住傳統形態是制度與系統的領域，讓其意義活著則是民間——第三部門——的領域。",
    },
    link: "/research",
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
                pt: "Tradições Sobreviventes: Uma Arqueologia dos Sentidos",
                ja: "生存する伝統：感覚の考古学",
                zh: "倖存的傳統：感官的考古學",
              })}
            </h1>
            <p className="font-serif italic text-earth mb-8">
              {t({
                ko: "이 페이지는 포스터가 담지 못한 자료로 들어가는 입구입니다.",
                en: "This page is the entrance to what the poster could not hold.",
                pt: "Esta página é a entrada para aquilo que o póster não conseguiu conter.",
                ja: "このページは、ポスターが収めきれなかった資料への入口です。",
                zh: "此頁是通往海報未能容納之資料的入口。",
              })}
            </p>
          </FadeIn>

          {/* 발표 정보 */}
          <FadeIn delay={0.1}>
            <div className="bg-deep text-white rounded-2xl p-8 mb-8">
              <p className="text-xs uppercase tracking-widest text-white/50 mb-3">
                {t({ ko: "발표 정보", en: "Presentation", pt: "Apresentação", ja: "発表情報", zh: "發表資訊" })}
              </p>
              <div className="space-y-2 text-sm font-light text-white/90">
                <p>
                  {t({
                    ko: "ISTR 제17회 국제학술대회 · 리스본, 2026년 7월 14–17일",
                    en: "17th International ISTR Conference · Lisbon, July 14–17, 2026",
                    pt: "17.ª Conferência Internacional da ISTR · Lisboa, 14–17 de julho de 2026",
                    ja: "ISTR第17回国際学術大会 · リスボン、2026年7月14–17日",
                    zh: "ISTR第17屆國際學術大會 · 里斯本，2026年7月14–17日",
                  })}
                </p>
                <p>
                  {t({
                    ko: "포스터 세션: 7월 15일(수) 10:30 · Exhibition Hall (Sala de Exposições), Iscte",
                    en: "Poster Session: Wednesday, July 15, 10:30 · Exhibition Hall (Sala de Exposições), Iscte",
                    pt: "Sessão de Pósteres: quarta-feira, 15 de julho, 10h30 · Sala de Exposições (Exhibition Hall), Iscte",
                    ja: "ポスターセッション：7月15日（水）10:30 · Exhibition Hall (Sala de Exposições), Iscte",
                    zh: "海報場次：7月15日（三）10:30 · Exhibition Hall (Sala de Exposições), Iscte",
                  })}
                </p>
                <p className="text-white/60">
                  SEMI CHOI · Min Jung Oh · Moon Young Choi —{" "}
                  {t({
                    ko: "한국문화예술위원회 국제협업지원사업(4COP) 지원",
                    en: "Supported by Arts Council Korea (4COP)",
                    pt: "Com o apoio do Arts Council Korea (4COP)",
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
                {t({ ko: "핵심 연구 질문", en: "Research Question", pt: "Questão de Investigação Central", ja: "核心的な研究の問い", zh: "核心研究問題" })}
              </h2>
              <p className="font-serif text-[1.05rem] leading-relaxed text-deep">
                {t({
                  ko: "무형유산 공동체는 근대화, 식민 통치, 국가 제도, 문화유산 체계, 관광, 세대 변화 속에서 몸의 지식과 감각의 기억을 어떻게 다시 조직하며 살아남아 왔는가?",
                  en: "How have intangible cultural heritage communities survived — reorganizing bodily knowledge and sensory memory — through modernization, colonial rule, state institutions, heritage regimes, tourism, and generational change?",
                  pt: "Como sobreviveram as comunidades de património cultural imaterial — reorganizando o conhecimento corporal e a memória sensorial — através da modernização, do domínio colonial, das instituições estatais, dos regimes patrimoniais, do turismo e da mudança geracional?",
                  ja: "無形遺産の共同体は、近代化・植民地支配・国家制度・文化遺産体系・観光・世代交代の中で、体の知識と感覚の記憶をいかに再組織しながら生き延びてきたのか？",
                  zh: "無形遺產社群如何在現代化、殖民統治、國家制度、文化遺產體系、觀光與世代變遷之中，重新組織身體的知識與感官的記憶而倖存至今？",
                })}
              </p>
              <p className="text-sm text-text/60 font-light mt-4">
                {t({
                  ko: "생존전통은 하나의 질문이다. 이 연구는 보존정책을 부정하지 않는다 — 생존전통은 보존의 반대말이 아니다.",
                  en: "Surviving Traditions is a question. This research does not reject safeguarding policy — Surviving Traditions is not the opposite of preservation.",
                  pt: "Surviving Traditions é uma pergunta. Esta investigação não rejeita as políticas de salvaguarda — Surviving Traditions não é o contrário de preservação.",
                  ja: "「生存する伝統」は一つの問いだ。この研究は保存政策を否定しない — 生存する伝統は保存の反対語ではない。",
                  zh: "「倖存的傳統」是一個問題。本研究不否定保存政策——倖存的傳統不是保存的反義詞。",
                })}
              </p>
            </div>
          </FadeIn>

          {/* 잠정 관찰 */}
          <FadeIn delay={0.2}>
            <div className="bg-white rounded-2xl p-8 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8 mb-8">
              <h2 className="text-earth font-medium mb-1">
                {t({ ko: "잠정 관찰", en: "Tentative Observations", pt: "Observações Provisórias", ja: "暫定的観察", zh: "暫定觀察" })}
              </h2>
              <p className="text-xs text-text/40 mb-6">
                {t({
                  ko: "※ 현장 분석 진행 중 — 상세한 발화 인용은 각 사례 페이지에서 볼 수 있습니다.",
                  en: "Field analysis in progress — detailed quotations are available on each case page.",
                  pt: "Análise de terreno em curso — as citações detalhadas estão disponíveis na página de cada caso.",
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

          {/* 발표 포스터 실물 */}
          <FadeIn delay={0.25}>
            <div className="bg-white rounded-2xl p-8 mb-8 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8">
              <h2 className="text-earth font-medium mb-1">
                {t({ ko: "발표 포스터 (A1)", en: "Conference Poster (A1)", pt: "Póster da Conferência (A1)", ja: "発表ポスター（A1）", zh: "發表海報（A1）" })}
              </h2>
              <p className="text-xs text-text/50 font-light mb-5">
                {t({
                  ko: "제17회 ISTR 국제학술대회 · 2026년 7월 15일 10:30 · Iscte, 리스본",
                  en: "17th ISTR International Conference · 15 July 2026, 10:30 · Iscte, Lisbon",
                  pt: "17.ª Conferência Internacional da ISTR · 15 de julho de 2026, 10h30 · Iscte, Lisboa",
                  ja: "第17回ISTR国際学術大会 · 2026年7月15日 10:30 · Iscte、リスボン",
                  zh: "第17屆ISTR國際學術會議 · 2026年7月15日 10:30 · Iscte，里斯本",
                })}
              </p>
              <img
                src={t({
                  ko: "/poster/istr2026_poster_ko.png",
                  en: "/poster/istr2026_poster_en.png",
                })}
                alt={t({
                  ko: "감각의 고고학: 생존 전통 — ISTR 2026 발표 포스터",
                  en: "Surviving Traditions: An Archaeology of the Senses — ISTR 2026 conference poster",
                  pt: "Surviving Traditions: An Archaeology of the Senses — póster da conferência ISTR 2026",
                  ja: "感覚の考古学：生存する伝統 — ISTR 2026 発表ポスター",
                  zh: "感官考古學：倖存的傳統 — ISTR 2026 發表海報",
                })}
                className="w-full rounded-xl border border-earth/10"
              />
              <div className="flex flex-wrap gap-3 mt-5 text-sm">
                <a
                  href="/poster/istr2026_poster_ko.pdf"
                  className="bg-warm/60 rounded-xl px-4 py-2 text-earth hover:bg-warm transition-colors"
                >
                  {t({ ko: "국문 PDF 내려받기", en: "Download (Korean, PDF)", pt: "Descarregar (coreano, PDF)", ja: "韓国語版PDF", zh: "下載韓文PDF" })} ↓
                </a>
                <a
                  href="/poster/istr2026_poster_en.pdf"
                  className="bg-warm/60 rounded-xl px-4 py-2 text-earth hover:bg-warm transition-colors"
                >
                  {t({ ko: "영문 PDF 내려받기", en: "Download (English, PDF)", pt: "Descarregar (inglês, PDF)", ja: "英語版PDF", zh: "下載英文PDF" })} ↓
                </a>
              </div>
            </div>
          </FadeIn>

          {/* 더 깊이 들어가기 */}
          <FadeIn delay={0.3}>
            <div className="bg-warm/40 rounded-2xl p-8 mb-8">
              <h2 className="text-earth font-medium mb-4">
                {t({ ko: "더 깊이 들어가기", en: "Go Deeper", pt: "Aprofundar", ja: "さらに深く", zh: "深入探索" })}
              </h2>
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                {[
                  {
                    href: "/cases/jeju",
                    label: { ko: "제주 — 정착의 전통", en: "Jeju — Traditions of Settlement", pt: "Jeju — Tradições do Enraizamento", ja: "済州 — 定着の伝統", zh: "濟州——定著的傳統" },
                  },
                  {
                    href: "/cases/okinawa",
                    label: { ko: "오키나와 — 국가지정, 그 이후", en: "Okinawa — After National Designation", pt: "Okinawa — Depois da Designação Nacional", ja: "沖縄 — 国指定、その後", zh: "沖繩——國家指定之後" },
                  },
                  {
                    href: "/cases/taiwan",
                    label: { ko: "대만 — 등재되지 않은 전통", en: "Taiwan — Traditions Outside the List", pt: "Taiwan — Tradições Fora da Lista", ja: "台湾 — 登録されない伝統", zh: "台灣——未被列名的傳統" },
                  },
                  {
                    href: "/fieldwork",
                    label: { ko: "현장 기록", en: "Fieldwork Records", pt: "Registos de Terreno", ja: "現地記録", zh: "田野記錄" },
                  },
                  {
                    href: "/publications",
                    label: { ko: "참고문헌·발행물", en: "References & Publications", pt: "Referências e Publicações", ja: "参考文献・刊行物", zh: "參考文獻與出版物" },
                  },
                  {
                    href: "/support",
                    label: { ko: "연구를 잇는 방법 (후원·협력)", en: "Sustaining the Research (Support)", pt: "Sustentar a Investigação (Apoio e Colaboração)", ja: "研究をつなぐ方法（支援・協力）", zh: "延續研究的方式（支持與合作）" },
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
                ko: "이 페이지의 내용은 발표 포스터와 연동됩니다. 인용과 관찰은 잠정본이며, 인터뷰 전사본의 참여자 검증(member checking) 완료 후 갱신됩니다.",
                en: "This page mirrors the conference poster. Quotations and observations are provisional and will be updated once member checking of the interview transcripts is complete.",
                pt: "Esta página reflete o póster da conferência. As citações e observações são provisórias e serão atualizadas após a conclusão da verificação pelos participantes (member checking) das transcrições das entrevistas.",
                ja: "このページの内容は発表ポスターと連動しています。引用と観察は暫定版であり、インタビュー書き起こしのメンバーチェッキング完了後に更新されます。",
                zh: "本頁內容與發表海報連動。引文與觀察為暫定版本，訪談逐字稿的參與者檢核（member checking）完成後將更新。",
              })}
            </p>
          </FadeIn>
        </section>
      </main>
      <Footer />
    </>
  );
}
