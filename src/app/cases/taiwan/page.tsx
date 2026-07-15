"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SupportCTA from "@/components/SupportCTA";
import FadeIn from "@/components/FadeIn";
import Link from "next/link";
import { useT } from "@/lib/i18n";

export default function TaiwanPage() {
  const t = useT();

  return (
    <>
      <Header />
      <main className="pt-20">
        <section className="py-20 px-6 max-w-3xl mx-auto">
          <FadeIn>
            <p className="text-xs text-sage uppercase tracking-widest mb-2">
              Case Study — Taiwan
            </p>
            <h1 className="font-serif text-[clamp(1.8rem,5vw,2.8rem)] text-deep mb-2">
              {t({
                ko: "대만 — 등재되지 않은 전통",
                en: "Taiwan — Traditions Outside the List",
                pt: "Taiwan — Tradições Fora da Lista",
                ja: "台湾 — 登録されない伝統",
                zh: "台灣——未被列名的傳統",
              })}
            </h1>
            <p className="font-serif italic text-earth mb-8">
              台灣 · Bunun Ritual · From Ritual to Theatre
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="bg-white rounded-2xl p-8 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8 mb-8">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-xs px-3 py-1 bg-accent/20 rounded-full text-accent">
                  {t({
                    ko: "UNESCO 미가입",
                    en: "Outside UNESCO",
                    pt: "Fora da UNESCO",
                    ja: "UNESCO未加盟",
                    zh: "非UNESCO成員",
                  })}
                </span>
                <span className="text-xs px-3 py-1 bg-sage/20 rounded-full text-sage">
                  {t({
                    ko: "답사 완료 (2026)",
                    en: "Field Visit Completed (2026)",
                    pt: "Visita de campo concluída (2026)",
                    ja: "現地調査完了（2026年）",
                    zh: "田野調查完成（2026年）",
                  })}
                </span>
              </div>
              <div className="space-y-4 text-[0.95rem] leading-relaxed font-light text-text/85">
                <p>
                  {t({
                    ko: "대만은 유엔/UNESCO 회원국이 아니다. 따라서 UNESCO 무형문화유산 협약의 당사국이 될 수 없고, 국제 지위로 인해 공식 등재의 경로가 제약된다. 이것은 이 프로젝트의 핵심적 차별점이다 —",
                    en: "Taiwan is not a member of the UN/UNESCO. It cannot become a party to the UNESCO Convention on Intangible Cultural Heritage, and its international status constrains the formal pathway to inscription. This is a core distinction of this project —",
                    pt: "Taiwan não é membro da ONU/UNESCO. Não pode tornar-se parte da Convenção da UNESCO para a Salvaguarda do Património Cultural Imaterial, e o seu estatuto internacional condiciona a via formal para a inscrição. Esta é uma distinção central deste projeto —",
                    ja: "台湾は国連/UNESCOの加盟国ではない。したがってUNESCO無形文化遺産条約の締約国になることができず、国際的地位により公式登録への経路が制約されている。これがこのプロジェクトの核心的な差別点だ —",
                    zh: "台灣並非聯合國/UNESCO成員。因此無法成為UNESCO非物質文化遺產公約的締約方，其國際地位使正式列名的途徑受到限制。這正是本計畫的核心差異所在——",
                  })}{" "}
                  <strong className="font-medium">
                    {t({
                      ko: "UNESCO가 못 담는 사례를 우리가 담는다.",
                      en: "We document what UNESCO cannot.",
                      pt: "Nós documentamos o que a UNESCO não pode.",
                      ja: "UNESCOが担えない事例を私たちが担う。",
                      zh: "我們記錄UNESCO無法涵蓋的案例。",
                    })}
                  </strong>
                </p>
                <p>
                  {t({
                    ko: "부눈족(Bunun)은 대만 16개 공식 원주민 부족 중 하나이다. 일본 식민 통치(1895-1945) 하에서 이동성 친족 공동체(sidohk)가 고정된 부락으로 재편되었고, 의례는 친족 중심에서 부락 공동 행사로 변환되었다.",
                    en: "The Bunun are one of Taiwan's 16 officially recognized indigenous peoples. Under Japanese colonial rule (1895–1945), mobile kinship communities (sidohk) were reorganized into fixed settlements, and rituals shifted from kin-centred to village-wide communal events.",
                    pt: "Os Bunun são um dos 16 povos indígenas oficialmente reconhecidos de Taiwan. Sob o domínio colonial japonês (1895–1945), as comunidades móveis de parentesco (sidohk) foram reorganizadas em povoações fixas, e os rituais passaram de eventos centrados no parentesco a eventos comunitários de toda a aldeia.",
                    ja: "ブヌン族（Bunun）は台湾の16公式先住民族の一つだ。日本植民地統治（1895-1945）下で、移動性の親族共同体（sidohk）が固定した部落に再編され、儀礼は親族中心から部落共同行事へと変換された。",
                    zh: "布農族（Bunun）是台灣16個官方認定原住民族之一。在日本殖民統治（1895-1945）期間，移動性的親族社群（sidohk）被重組為固定部落，儀式也從以親族為中心轉變為部落共同活動。",
                  })}
                </p>
                <p>
                  {t({
                    ko: "타이퉁의 부눈 부족 레저 농장에서 의례는 관광 공연으로 재구성되었다. 왕팅웨이(王廷瑋)는 초기 연구에서 이를 '재의례화(re-ritualization)'로 읽었으나, 이후 문화를 하나의 '올바른' 형태로 고정하는 것 자체가 오히려 소멸을 부를 수 있다는 문제의식으로 나아가고 있다(2026 서면 교신). 이 페이지의 개념은 그 대화를 따라 갱신된다.",
                    en: "At a Bunun tribal leisure farm in Taitung, rituals have been restructured as tourist performances. Wang Ting-Wei (王廷瑋) first read this as 're-ritualization,' but has since moved toward a different concern: fixing culture into one 'correct' form may itself hasten its disappearance (written correspondence, 2026). The concepts on this page are updated as that conversation continues.",
                    pt: "Numa quinta de lazer tribal Bunun em Taitung, os rituais foram reestruturados como espetáculos turísticos. Wang Ting-Wei (王廷瑋) leu-o inicialmente como «re-ritualização», mas avançou entretanto para uma preocupação diferente: fixar a cultura numa única forma «correta» pode, em si mesmo, apressar o seu desaparecimento (correspondência escrita, 2026). Os conceitos desta página são atualizados à medida que essa conversa continua.",
                    ja: "台東のブヌン部族レジャー農場では、儀礼が観光公演として再構成された。王廷瑋は初期の研究でこれを「再儀礼化（re-ritualization）」と読んだが、その後、文化を一つの「正しい」形に固定すること自体がかえって消滅を招きうるという問題意識へと進んでいる（2026年書面交信）。このページの概念はその対話とともに更新される。",
                    zh: "在台東的布農部落休閒農場，儀式被重構為觀光表演。王廷瑋在早期研究中將其解讀為「再儀式化（re-ritualization）」，但此後他的問題意識已轉向：將文化固定為單一「正確」形態，本身可能加速其消逝（2026年書面通信）。本頁的概念將隨這場對話持續更新。",
                  })}
                </p>
              </div>
            </div>
          </FadeIn>

          {/* 현장 관찰 */}
          <FadeIn delay={0.15}>
            <div className="bg-white rounded-2xl p-8 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8 mb-8">
              <h2 className="text-earth font-medium mb-1">
                {t({
                  ko: "현장 관찰",
                  en: "Field Observations",
                  pt: "Observações de Terreno",
                  ja: "現地観察",
                  zh: "田野觀察",
                })}
              </h2>
              <p className="text-xs text-text/40 mb-6">
                {t({
                  ko: "※ 잠정 관찰 — 2026년 답사 기록에 기반하며, 분석 확정 후 갱신됩니다.",
                  en: "Provisional observations — based on 2026 fieldwork records; updated as analysis is finalized.",
                  pt: "Observações provisórias — baseadas nos registos do trabalho de campo de 2026; serão atualizadas à medida que a análise for finalizada.",
                  ja: "※ 暫定的観察 — 2026年の現地調査記録に基づき、分析確定後に更新されます。",
                  zh: "※ 暫定觀察——基於2026年田野調查記錄，分析確定後將更新。",
                })}
              </p>
              <ul className="space-y-4 text-[0.95rem] leading-relaxed font-light text-text/85">
                <li className="border-l-2 border-sage/60 pl-4">
                  {t({
                    ko: "부눈족의 한 공동체는 정부 지원을 거부하고 교회 펀딩으로 독립 운영을 선택했다. 일상과 예술과 교육과 일이 분리되지 않는 통합 공동체로, 법적 제한이 아닌 도덕적·윤리적 제한이 작동한다.",
                    en: "One Bunun community declined government support, choosing independent operation through church funding. It is an integrated community where daily life, art, education, and work are not separated — governed by moral and ethical constraints rather than legal ones.",
                    pt: "Uma comunidade Bunun recusou o apoio governamental, optando por um funcionamento independente através de financiamento da igreja. É uma comunidade integrada onde a vida quotidiana, a arte, a educação e o trabalho não estão separados — regida por limites morais e éticos, e não legais.",
                    ja: "あるブヌン族の共同体は政府支援を拒み、教会の資金による独立運営を選んだ。日常と芸術と教育と仕事が分離されない統合的共同体であり、法的制限ではなく道徳的・倫理的制限が働いている。",
                    zh: "一個布農族社群拒絕政府支援，選擇以教會資助獨立運營。這是一個日常、藝術、教育與工作不相分離的整合社群，其運作依循道德倫理約束而非法律限制。",
                  })}
                </li>
                <li className="border-l-2 border-sage/60 pl-4">
                  {t({
                    ko: "대만 원주민의 사냥꾼 학교(獵人學校)에서는 바람을 몸으로 느끼는 법을 가르친다. 언어와 문서로 완전히 포착되지 않는 체화된 지식이 몸과 장소와 관계 속에서 전승되고 있다.",
                    en: "At the Hunter School (獵人學校) of Taiwan's indigenous communities, students learn to feel the wind with their bodies. Embodied knowledge that cannot be fully captured in language or documents is transmitted through bodies, places, and relationships.",
                    pt: "Na Escola de Caçadores (獵人學校) das comunidades indígenas de Taiwan, aprende-se a sentir o vento com o corpo. O conhecimento incorporado, que não pode ser plenamente captado em linguagem ou documentos, é transmitido através de corpos, lugares e relações.",
                    ja: "ハンター学校では、風を体で感じる方法を教える。言語や文書では完全に捉えられない身体化された知識が、体と場所と関係の中で伝承されている。",
                    zh: "在獵人學校，人們學習用身體感受風。無法完全以語言和文件捕捉的體化知識，正透過身體、場所與關係傳承下去。",
                  })}
                </li>
                <li className="border-l-2 border-sage/60 pl-4">
                  {t({
                    ko: "부눈족 예술가이자 드라마터그인 왕팅웨이(王廷瑋, Wang Ting-Wei)에게 드라마터그의 역할은 연구와 번역, 그리고 문화 훼손을 방지하는 일이다.",
                    en: "For Wang Ting-Wei (王廷瑋), a Bunun artist and dramaturg, the dramaturg’s role is research, translation, and preventing cultural harm.",
                    pt: "Para Wang Ting-Wei (王廷瑋), artista e dramaturgista Bunun, o papel do dramaturgista é a investigação, a tradução e a prevenção de danos culturais.",
                    ja: "ブヌン族のアーティストでありドラマトゥルクである王廷瑋（Wang Ting-Wei）にとって、ドラマトゥルクの役割とは研究と翻訳、そして文化毀損を防ぐことである。",
                    zh: "對布農族藝術家暨戲劇顧問王廷瑋（Wang Ting-Wei）而言，戲劇顧問的角色是研究、翻譯，以及防止文化受損。",
                  })}
                </li>
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="bg-warm/40 rounded-2xl p-8 mb-8">
              <h2 className="text-earth font-medium mb-4">
                {t({
                  ko: "역사적 맥락",
                  en: "Historical Context",
                  pt: "Contexto Histórico",
                  ja: "歴史的背景",
                  zh: "歷史背景",
                })}
              </h2>
              <div className="space-y-3 text-sm text-text/70 font-light">
                <p>
                  <span className="text-earth font-medium">1895-1945</span>{" "}
                  —{" "}
                  {t({
                    ko: "일본 식민 통치. 고지대 부눈족 거주지 재편, 조(기장) 중심 생계가 쌀 재배로 전환",
                    en: "Japanese colonial rule. Bunun highland settlements reorganized; millet-based livelihoods converted to rice cultivation.",
                    pt: "Domínio colonial japonês. Povoações Bunun das terras altas reorganizadas; modos de vida baseados no milho-miúdo convertidos ao cultivo do arroz.",
                    ja: "日本植民地統治。高地ブヌン族居住地の再編、粟（キビ）中心の生計が米作りに転換。",
                    zh: "日本殖民統治。布農族高地聚落重組，以粟（小米）為主的生計轉為種植水稻。",
                  })}
                </p>
                <p>
                  <span className="text-earth font-medium">1984</span> —{" "}
                  {t({
                    ko: "대만 원주민 권리 촉진 협회 설립, 문화 부흥 시작",
                    en: "Taiwan Indigenous Rights Promotion Association established; cultural revival begins.",
                    pt: "Fundação da Associação para a Promoção dos Direitos dos Indígenas de Taiwan; começa o renascimento cultural.",
                    ja: "台湾先住民権利促進協会設立、文化復興が始まる。",
                    zh: "台灣原住民族權利促進會成立，文化復興運動展開。",
                  })}
                </p>
                <p>
                  <span className="text-earth font-medium">1994</span> —{" "}
                  {t({
                    ko: "'원주민' 법적 공식 인정",
                    en: 'Legal recognition of "indigenous peoples" formally established.',
                    pt: "Reconhecimento legal dos «povos indígenas» formalmente estabelecido.",
                    ja: "「先住民」の法的公式認定。",
                    zh: "「原住民」獲得正式法律認定。",
                  })}
                </p>
                <p>
                  <span className="text-earth font-medium">
                    {t({ ko: "현재", en: "Present", pt: "Presente", ja: "現在", zh: "現在" })}
                  </span>{" "}
                  —{" "}
                  {t({
                    ko: "16개 공식 부족, 자체 무형문화재 체계 운영 (600개 이상 지정)",
                    en: "16 officially recognized peoples; Taiwan operates its own intangible cultural heritage system (600+ designations).",
                    pt: "16 povos oficialmente reconhecidos; Taiwan gere o seu próprio sistema de património cultural imaterial (mais de 600 designações).",
                    ja: "16の公式部族、独自の無形文化財体系を運営（600件以上指定）。",
                    zh: "16個官方認定部族，自行運營無形文化資產體系（逾600項指定）。",
                  })}
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="bg-white rounded-2xl p-8 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8 mb-8">
              <h2 className="text-earth font-medium mb-4">
                {t({
                  ko: "참고 논문",
                  en: "Reference Paper",
                  pt: "Artigo de Referência",
                  ja: "参考論文",
                  zh: "參考論文",
                })}
              </h2>
              <div className="text-sm text-text/70 font-light space-y-2">
                <p className="font-medium text-text/90">
                  Wang Ting-Wei. "From Ritual to Theatre: Cultural
                  Translation and Re-ritualization of Bunun Rituals."
                </p>
                <p>
                  {t({
                    ko: "타이퉁 부눈 부족 레저 농장의 의례 공연을 중심으로, 문화 관광과 연극적 맥락에서 부눈족 의례의 문화적 번역 전략을 분석한다.",
                    en: "Analyses cultural translation strategies of Bunun rituals in the context of cultural tourism and theatrical performance, focusing on a Bunun tribal leisure farm in Taitung.",
                    pt: "Analisa as estratégias de tradução cultural dos rituais Bunun no contexto do turismo cultural e da performance teatral, centrando-se numa quinta de lazer tribal Bunun em Taitung.",
                    ja: "台東のブヌン部族レジャー農場での儀礼公演を中心に、文化観光と演劇的文脈におけるブヌン族儀礼の文化的翻訳戦略を分析する。",
                    zh: "以台東布農部落休閒農場的儀式演出為中心，分析文化觀光與劇場脈絡下布農族儀式的文化翻譯策略。",
                  })}
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="bg-white rounded-2xl p-8 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8">
              <h2 className="text-earth font-medium mb-4">
                {t({
                  ko: "열린 질문",
                  en: "Open Questions",
                  pt: "Questões em Aberto",
                  ja: "開かれた問い",
                  zh: "開放性問題",
                })}
              </h2>
              <ul className="space-y-3 text-sm text-text/70 font-light">
                <li className="border-l-2 border-accent/40 pl-4">
                  {t({
                    ko: "'재의례화'는 상품화의 다른 이름인가, 생존 전략인가 — 아니면 이미 넘어서야 할 개념인가?",
                    en: "Is 're-ritualization' another name for commodification, a survival strategy — or a concept already to be moved beyond?",
                    pt: "Será a «re-ritualização» outro nome para a mercantilização, uma estratégia de sobrevivência — ou um conceito já a ultrapassar?",
                    ja: "「再儀礼化」は商品化の別名か、生存戦略か — それともすでに乗り越えるべき概念か？",
                    zh: "「再儀式化」是商品化的別名、生存策略——還是已該被超越的概念？",
                  })}
                </li>
                <li className="border-l-2 border-accent/40 pl-4">
                  {t({
                    ko: "UNESCO 등재가 불가능한 상황에서 대만 원주민 문화의 국제적 가시성은 어떻게 확보되는가?",
                    en: "How can the international visibility of Taiwan's indigenous cultures be secured when UNESCO inscription is not an option?",
                    pt: "Como assegurar a visibilidade internacional das culturas indígenas de Taiwan quando a inscrição na UNESCO não é uma opção?",
                    ja: "UNESCO登録が不可能な状況で、台湾先住民文化の国際的可視性はどのように確保されるか？",
                    zh: "在UNESCO列名不可能的情況下，台灣原住民文化的國際能見度如何得到保障？",
                  })}
                </li>
                <li className="border-l-2 border-accent/40 pl-4">
                  {t({
                    ko: "범원주민주의(pan-indigenism)는 개별 부족의 고유성을 보호하는가, 침식하는가?",
                    en: "Does pan-indigenism protect or erode the distinctiveness of individual peoples?",
                    pt: "O pan-indigenismo protege ou erode a especificidade de cada povo?",
                    ja: "汎先住民主義（pan-indigenism）は個別部族の固有性を保護するか、侵食するか？",
                    zh: "泛原住民主義（pan-indigenism）是保護還是侵蝕各部族的獨特性？",
                  })}
                </li>
              </ul>
            </div>
          </FadeIn>

          <FadeIn delay={0.5} className="mt-8">
            <Link
              href="/cases"
              className="text-sm text-earth border-b border-dotted border-earth/40 hover:border-earth transition-colors"
            >
              {t({
                ko: "← 전체 사례 보기",
                en: "← All Cases",
                pt: "← Todos os Casos",
                ja: "← すべての事例",
                zh: "← 所有案例",
              })}
            </Link>
          </FadeIn>
        </section>
              <SupportCTA />
      </main>
      <Footer />
    </>
  );
}
