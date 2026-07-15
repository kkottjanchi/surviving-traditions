"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SupportCTA from "@/components/SupportCTA";
import FadeIn from "@/components/FadeIn";
import Link from "next/link";
import { useT } from "@/lib/i18n";

export default function ResearchPage() {
  const t = useT();

  const theories = [
    {
      author: "Helena Norberg-Hodge",
      work: "Ancient Futures: Learning from Ladakh (1991)",
      point: t({
        ko: "전통은 과거가 아니라, 우리가 잃어버린 미래의 가능성이다. 라다크가 가지고 있던 공동체, 자급, 지속가능성은 '아직 오지 않은 미래'였다.",
        en: "Tradition is not the past — it is the possibility of a future we have lost. What Ladakh possessed — community, self-sufficiency, sustainability — was 'a future yet to come.'",
        pt: "A tradição não é o passado — é a possibilidade de um futuro que perdemos. Aquilo que o Ladakh possuía — comunidade, autossuficiência, sustentabilidade — era «um futuro ainda por vir».",
        ja: "伝統は過去ではなく、私たちが失った未来の可能性だ。ラダックが持っていたコミュニティ、自給、持続可能性は「まだ来ていない未来」だった。",
        zh: "傳統不是過去，而是我們失去的未來的可能性。拉達克所擁有的共同體、自給、永續性，是「尚未到來的未來」。",
      }),
      connection: t({
        ko: "전통예술은 오래된 미래다 — 이 프로젝트의 출발점",
        en: "Traditional arts are an ancient future — the starting point of this project",
        pt: "As artes tradicionais são um futuro antigo — o ponto de partida deste projeto",
        ja: "伝統芸術は古い未来だ——このプロジェクトの出発点",
        zh: "傳統藝術是古老的未來——本計畫的出發點",
      }),
    },
    {
      author: "Christine Rosen",
      work: "The Extinction of Experience (2024)",
      point: t({
        ko: "직접 경험이 사라지면 존재 방식 자체를 잃는다. 몸으로 받고, 감각으로 느끼고, 타인과 부딪히는 것이 인간으로 존재하는 방식이다.",
        en: "When direct experience disappears, we lose the very way of being. Receiving with the body, feeling with the senses, and colliding with others — this is the way of being human.",
        pt: "Quando a experiência direta desaparece, perdemos o próprio modo de ser. Receber com o corpo, sentir com os sentidos e chocar com os outros — é este o modo de existir enquanto ser humano.",
        ja: "直接経験が消えると、存在の方法そのものを失う。身体で受け取り、感覚で感じ、他者とぶつかること——それが人間として存在する方法だ。",
        zh: "當直接體驗消失，我們失去的是存在方式本身。用身體接受、用感覺感受、與他人碰撞——這是作為人類存在的方式。",
      }),
      connection: t({
        ko: "전통예술의 소멸 = 박제. 살아있는 것에서 보존해야 할 것으로 바뀌는 과정",
        en: "Extinction of traditional arts = taxidermy. The process of changing from something living to something to be preserved.",
        pt: "Extinção das artes tradicionais = taxidermia. O processo pelo qual algo vivo se transforma em algo a preservar.",
        ja: "伝統芸術の消滅＝剥製。生きているものから保存すべきものへと変わる過程。",
        zh: "傳統藝術的消滅＝標本化。從活著的事物轉變為需要被保存的過程。",
      }),
    },
    {
      author: "Laurajane Smith",
      work: "Uses of Heritage (2006)",
      point: t({
        ko: "Authorized Heritage Discourse(AHD) — 국가·전문가 담론이 무형문화유산을 박제한다",
        en: "Authorized Heritage Discourse (AHD) — state and expert discourses taxidermify intangible cultural heritage.",
        pt: "Discurso Autorizado do Património (Authorized Heritage Discourse, AHD) — os discursos do Estado e dos especialistas convertem o património cultural imaterial em taxidermia.",
        ja: "Authorized Heritage Discourse（AHD）——国家・専門家の言説が無形文化遺産を剥製にする。",
        zh: "Authorized Heritage Discourse（AHD）——國家與專家論述將非物質文化遺產標本化。",
      }),
      connection: t({
        ko: "제도 역설: 보호하려다 공동체 자생력을 지운 메커니즘",
        en: "The institutional paradox: the mechanism by which protection erases community self-sufficiency.",
        pt: "O paradoxo institucional: o mecanismo pelo qual a proteção apaga a capacidade de subsistência autónoma das comunidades.",
        ja: "制度の逆説：保護しようとしてコミュニティの自生力を消したメカニズム。",
        zh: "制度悖論：試圖保護卻抹去社群自生力的機制。",
      }),
    },
    {
      author: "UNESCO",
      work: "Convention for the Safeguarding of the Intangible Cultural Heritage (2003)",
      point: t({
        ko: "무형문화유산 보호 협약 — 'heritage'가 아닌 'living heritage'로의 전환. 그러나 등재 과정 자체가 전통을 고정시키는 역설.",
        en: "Convention for the Safeguarding of Intangible Cultural Heritage — a shift from 'heritage' to 'living heritage.' Yet the inscription process itself paradoxically fixes tradition.",
        pt: "Convenção para a Salvaguarda do Património Cultural Imaterial — uma passagem de «património» para «património vivo». Contudo, o próprio processo de inscrição fixa, paradoxalmente, a tradição.",
        ja: "無形文化遺産保護条約——「遺産」から「生きた遺産」への転換。しかし登録プロセス自体が伝統を固定する逆説。",
        zh: "非物質文化遺產保護公約——從「遺產」到「活態遺產」的轉換。然而登錄過程本身卻產生固定傳統的悖論。",
      }),
      connection: t({
        ko: "칠머리당영등굿(2009)·구미오도리(2010) 등재 — 등재 전후 비교의 기준점",
        en: "Chilmeoridang Yeongdeunggut (2009) and Kumiodori (2010) inscriptions — baseline for before/after comparison.",
        pt: "Inscrições do Chilmeoridang Yeongdeunggut (2009) e do Kumiodori (2010) — ponto de referência para a comparação antes/depois.",
        ja: "チルモリダンヨンドゥングッ（2009年）・组踊（2010年）登録——登録前後比較の基準点。",
        zh: "靈登祭（2009）・組踊（2010）登錄——登錄前後比較的基準點。",
      }),
    },
    {
      author: "Victor Turner",
      work: "The Ritual Process: Structure and Anti-Structure (1969)",
      point: t({
        ko: "의례는 공동체를 일상에서 분리시켜 다시 결합하는 과정이다. 리미널리티(liminal)의 경험이 공동체를 유지한다.",
        en: "Ritual is the process of separating the community from everyday life and re-joining them. The experience of liminality maintains the community.",
        pt: "O ritual é o processo de separar a comunidade da vida quotidiana e de a voltar a unir. A experiência da liminaridade mantém a comunidade.",
        ja: "儀礼は共同体を日常から切り離し、再び結合させるプロセスだ。リミナリティ（liminality）の経験がコミュニティを維持する。",
        zh: "儀式是將社群從日常中分離、再重新結合的過程。邊限性（liminality）的體驗維繫著社群。",
      }),
      connection: t({
        ko: "영등굿·류큐 예능·부눈족 의례가 공동체를 '되살리는' 메커니즘 분석의 틀",
        en: "Framework for analysing how Yeongdeunggut, Ryukyuan performing arts, and Bunun rituals 'revive' communities.",
        pt: "Quadro de análise do modo como o Yeongdeunggut, as artes performativas de Ryukyu e os rituais bunun «reavivam» as comunidades.",
        ja: "ヨンドゥングッ・琉球芸能・ブヌン族の儀礼がコミュニティを「蘇らせる」メカニズム分析の枠組み。",
        zh: "分析靈登祭・琉球藝能・布農族儀式「復活」社群機制的框架。",
      }),
    },
  ];

  return (
    <>
      <Header />
      <main className="pt-20">
        <section className="py-20 px-6 max-w-3xl mx-auto">
          <FadeIn>
            <h1 className="font-serif text-[clamp(1.8rem,5vw,2.8rem)] text-deep mb-4">
              Research
            </h1>
            <p className="text-earth font-light mb-12">
              {t({
                ko: "핵심 질문 + 이론 프레임",
                en: "Core Questions + Theoretical Framework",
                pt: "Questões Centrais + Quadro Teórico",
                ja: "核心問い＋理論フレーム",
                zh: "核心問題＋理論框架",
              })}
            </p>
          </FadeIn>

          {/* 핵심 가설 */}
          <FadeIn delay={0.1}>
            <div className="bg-white rounded-2xl p-8 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8 mb-12">
              <h2 className="text-earth font-medium mb-4">
                {t({
                  ko: "핵심 가설",
                  en: "Core Hypothesis",
                  pt: "Hipótese Central",
                  ja: "核心仮説",
                  zh: "核心假說",
                })}
              </h2>
              <blockquote className="text-[1.05rem] leading-relaxed text-text/90 border-l-3 border-accent pl-5">
                {t({
                  ko: "“제도(법·협약)는 문화를 보호하려 했지만, 동시에 공동체가 스스로 살아남던 방식을 지워버렸을 수 있다.”",
                  en: "“Institutions (laws and conventions) sought to protect culture — but may simultaneously have erased the modes through which communities once survived on their own.”",
                  pt: "«As instituições (leis e convenções) procuraram proteger a cultura — mas podem, simultaneamente, ter apagado os modos pelos quais as comunidades outrora sobreviviam por si próprias.»",
                  ja: "「制度（法や条約）は文化を保護しようとしたが、同時にコミュニティが自力で生き残ってきた方法を消し去ってしまったかもしれない。」",
                  zh: "「制度（法律與協約）試圖保護文化，但同時可能抹去了社群自行生存的方式。」",
                })}
              </blockquote>
              <div className="mt-6 space-y-3 text-sm text-text/70 font-light">
                <p>
                  <span className="text-earth font-medium">
                    {t({
                      ko: "외부 변수",
                      en: "External Variables",
                      pt: "Variáveis Externas",
                      ja: "外部変数",
                      zh: "外部變數",
                    })}
                  </span>{" "}
                  —{" "}
                  {t({
                    ko: "식민화, 근대화, 관광 정책, 그리고 각국의 문화유산 법제 — 한국 「무형유산의 보전 및 진흥에 관한 법률」, 일본 「문화재보호법」, 대만 「문화자산보존법」 — 와 유네스코 무형문화유산 보호협약(2003). 이 연구에서 '제도'란 이 법·협약과 지정·등재·지원의 운영 체계를 말합니다",
                    en: "Colonization, modernization, tourism policy, and each country's heritage legislation — Korea's Act on the Safeguarding and Promotion of Intangible Cultural Heritage, Japan's Law for the Protection of Cultural Properties, Taiwan's Cultural Heritage Preservation Act — together with the UNESCO 2003 Convention. In this research, 'institution' means these laws and conventions and their systems of designation, inscription, and support",
                    pt: "A colonização, a modernização, as políticas de turismo e a legislação patrimonial de cada país — a Lei de Salvaguarda e Promoção do Património Cultural Imaterial (Coreia), a Lei de Proteção dos Bens Culturais (Japão), a Lei de Preservação do Património Cultural (Taiwan) — juntamente com a Convenção da UNESCO de 2003. Nesta investigação, «instituição» designa estas leis e convenções, bem como os seus sistemas de designação, inscrição e apoio",
                    ja: "植民地化、近代化、観光政策、そして各国の文化遺産法制 — 韓国「無形遺産の保全及び振興に関する法律」、日本「文化財保護法」、台湾「文化資産保存法」 — とユネスコ無形文化遺産保護条約（2003年）。本研究で「制度」とは、これらの法・条約と指定・登録・支援の運営体系を指します",
                    zh: "殖民化、現代化、觀光政策，以及各國的文化遺產法制——韓國《無形遺產保存及振興法》、日本《文化財保護法》、台灣《文化資產保存法》——與聯合國教科文組織2003年公約。本研究所稱「制度」，指這些法律、公約及其指定、登錄、支援的運作體系",
                  })}
                </p>
                <p>
                  <span className="text-earth font-medium">
                    {t({
                      ko: "내부 변수",
                      en: "Internal Variables",
                      pt: "Variáveis Internas",
                      ja: "内部変数",
                      zh: "內部變數",
                    })}
                  </span>{" "}
                  —{" "}
                  {t({
                    ko: "개인이 시대 변화에 즉각 적응하지 못하는 특성 (예술인 개개인의 삶)",
                    en: "The tendency of individuals not to adapt immediately to changes of the era (the lives of individual artists)",
                    pt: "A tendência dos indivíduos para não se adaptarem de imediato às mudanças da época (a vida de cada artista)",
                    ja: "個人が時代の変化に即座に適応できない特性（芸術家個人の生活）",
                    zh: "個人無法即時適應時代變化的特性（藝術家個人的生活）",
                  })}
                </p>
                <p>
                  <span className="text-earth font-medium">
                    {t({
                      ko: "연구 질문",
                      en: "Research Question",
                      pt: "Questão de Investigação",
                      ja: "研究問い",
                      zh: "研究問題",
                    })}
                  </span>{" "}
                  —{" "}
                  {t({
                    ko: "제도 이전/이후 공동체는 어떻게 생존하려 했나? 제도가 우리에게 잊게 만든 것은 무엇인가?",
                    en: "How did communities try to survive before and after institutionalization? What has the institution made us forget?",
                    pt: "Como tentaram as comunidades sobreviver antes e depois da institucionalização? O que é que a instituição nos fez esquecer?",
                    ja: "制度の前後、コミュニティはどのように生存しようとしたか？制度が私たちに忘れさせたものは何か？",
                    zh: "制度前後，社群如何嘗試生存？制度讓我們忘記了什麼？",
                  })}
                </p>
              </div>
            </div>
          </FadeIn>

          {/* 경험의 멸종 */}
          <FadeIn delay={0.2}>
            <div className="bg-warm/40 rounded-2xl p-8 mb-12">
              <h2 className="font-serif text-xl text-deep mb-4">
                Extinction of Experience
              </h2>
              <p className="text-sm text-earth mb-4">
                {t({
                  ko: "경험의 멸종",
                  en: "Extinction of Experience",
                  pt: "Extinção da Experiência",
                  ja: "経験の絶滅",
                  zh: "經驗的滅絕",
                })}
              </p>
              <p className="text-[0.95rem] leading-relaxed font-light text-text/85">
                {t({
                  ko: "'경험의 멸종(extinction of experience)'은 나비학자 로버트 마이클 파일(Pyle, 1993)이 제안한 개념입니다. 자연을 직접 경험할 기회가 사라지면 애정과 관심이 함께 사라지고, 관심을 잃은 것은 보호에서 밀려나 다시 경험의 가능성이 줄어든다 — 파일은 이 악순환을 '경험의 멸종 순환'이라 불렀습니다. 소가·개스턴(Soga & Gaston, 2016)은 이를 기회의 상실과 지향성의 상실이라는 두 원인과 피드백 루프 구조로 정식화했고, 크리스틴 로즌(Rosen, 2024)은 몸의 직접 경험이 '사용자 경험'으로 대체되는 기술사회의 문제로 확장했습니다. 이 연구는 이 계보를 이어받아 무형문화유산과 문화정책의 영역으로 가져옵니다. 전통 공연예술에서의 '경험의 멸종'이란 — 체화된 기예의 전승이 이루어지던 관계적·환경적·제도적 조건이 해체됨으로써, 특정한 방식으로 세계를 감각하고 체현하며 전달하는 능력 자체가 세대 간에 이전되지 못하고 소멸하는 과정입니다. 우리는 이를 세 차원으로 분석합니다: 감각적 단절(체화된 기예가 몸에서 몸으로 전해지지 못함 — Bourdieu의 체화된 자본), 환경적 단절(마을굿의 마당(제주), 왕국 해체로 사라진 궁정 무대(류큐), 강제 이주로 흩어진 부락의 의례 마당(대만) — 전승이 살아 있던 환경의 소실), 제도적 단절('보호'를 위한 제도가 살아있는 실천을 고정된 보존 대상으로 바꿈 — Smith의 AHD). 세 단절은 서로를 강화하는 순환을 이룹니다: 제도가 전승의 서식지를 바꾸고, 서식지가 바뀌면 몸의 전달 방식이 바뀌고, 체화된 경험이 줄면 관심이 잃혀 제도는 '보존'의 논리를 더 강화합니다. 제도가 해결책인 동시에 원인이라는 양면성, 그리고 각 공동체가 그것을 극복해 온 대안 — 이것이 이 연구가 기존 논의에 더하는 세 번째 차원입니다.",
                  en: "'Extinction of experience' was proposed by lepidopterist Robert Michael Pyle (1993): when opportunities for direct experience of nature disappear, affection and attention disappear with them; what loses attention falls out of protection, which further shrinks the possibility of experience — Pyle called this 'the cycle of the extinction of experience.' Soga & Gaston (2016) formalized it into two causes — loss of opportunity and loss of orientation — linked by feedback loops, and Christine Rosen (2024) extended it to a techno-social critique in which the human condition is replaced by 'user experience.' This research carries the lineage into intangible cultural heritage and cultural policy. In traditional performing arts, the extinction of experience is the process in which the relational, environmental, and institutional conditions under which embodied artistry was transmitted are dismantled — so that the very capacity to sense, embody, and convey the world in a particular way fails to pass between generations. We analyse it in three dimensions: sensory disconnection (embodied skill no longer passes from body to body — Bourdieu's embodied capital), environmental disconnection (the village-ritual grounds of Jeju, the court stage that vanished with the fall of the Ryukyu Kingdom, and the village ritual grounds of Taiwan's indigenous communities scattered by forced relocation — the loss of the environments where transmission lived), and institutional disconnection (institutions meant to 'safeguard' turn living practice into a fixed object of preservation — Smith's AHD). The three reinforce one another in a loop: institutions transform the habitat of transmission; a changed habitat changes how bodies transmit; as embodied experience thins, attention is lost, and policy doubles down on 'preservation.' The duality of institutions as cure and cause at once — and the alternatives each community has built to overcome it — this is the third dimension this research adds to the existing frameworks.",
                  pt: "O conceito de «extinção da experiência» foi proposto pelo lepidopterólogo Robert Michael Pyle (1993): quando desaparecem as oportunidades de experiência direta da natureza, desaparecem com elas o afeto e a atenção; aquilo que perde atenção fica fora da proteção, o que reduz ainda mais a possibilidade de experiência — Pyle chamou a este círculo vicioso «o ciclo da extinção da experiência». Soga & Gaston (2016) formalizaram-no em duas causas — a perda de oportunidade e a perda de orientação — ligadas por ciclos de retroalimentação, e Christine Rosen (2024) alargou-o a uma crítica tecnossocial em que a condição humana é substituída pela «experiência do utilizador». Esta investigação transporta essa linhagem para o domínio do património cultural imaterial e das políticas culturais. Nas artes performativas tradicionais, a extinção da experiência é o processo pelo qual são desmanteladas as condições relacionais, ambientais e institucionais sob as quais a mestria incorporada era transmitida — de tal modo que a própria capacidade de sentir, incorporar e transmitir o mundo de uma maneira particular deixa de passar entre gerações. Analisamo-la em três dimensões: a desconexão sensorial (a perícia incorporada deixa de passar de corpo a corpo — o capital incorporado de Bourdieu), a desconexão ambiental (os terreiros dos rituais de aldeia de Jeju, o palco da corte que desapareceu com a queda do Reino de Ryukyu e os terreiros rituais das comunidades indígenas de Taiwan dispersas pela deslocação forçada — a perda dos ambientes onde a transmissão vivia) e a desconexão institucional (as instituições destinadas a «salvaguardar» transformam a prática viva num objeto fixo de preservação — o AHD de Smith). As três desconexões reforçam-se mutuamente num ciclo: as instituições transformam o habitat da transmissão; um habitat alterado muda o modo como os corpos transmitem; à medida que a experiência incorporada rareia, perde-se a atenção — e a política redobra a lógica da «preservação». A dualidade das instituições, simultaneamente remédio e causa — e as alternativas que cada comunidade construiu para a superar — é esta a terceira dimensão que esta investigação acrescenta aos quadros existentes.",
                  ja: "「経験の絶滅（extinction of experience）」は、蝶類学者ロバート・マイケル・パイル（Pyle, 1993）が提唱した概念です。自然を直接経験する機会が消えると愛着と関心も消え、関心を失ったものは保護から外れ、経験の可能性はさらに縮む — パイルはこの悪循環を「経験の絶滅の循環」と呼びました。ソガ＆ガストン（2016）はこれを機会の喪失と指向性の喪失という二つの原因とフィードバック・ループとして定式化し、ローゼン（2024）は身体の直接経験が「ユーザー経験」に置き換えられる技術社会の問題へと拡張しました。本研究はこの系譜を無形文化遺産と文化政策の領域へ引き継ぎます。伝統芸能における「経験の絶滅」とは — 身体化された技芸の伝承を支えていた関係的・環境的・制度的条件が解体されることで、特定の仕方で世界を感覚し体現し伝える能力そのものが世代間で受け渡されずに消滅していく過程です。私たちはこれを三つの次元で分析します：感覚的断絶（技芸が体から体へ伝わらない — ブルデューの身体化された資本）、環境的断絶（済州の村祭りの庭、王国解体とともに消えた琉球の宮廷舞台、強制移住で散った台湾先住民集落の儀礼の庭 — 伝承が生きていた環境の喪失）、制度的断絶（「保護」のための制度が生きた実践を固定された保存対象に変える — スミスのAHD）。三つの断絶は互いを強化する循環をなします。制度が解決策であると同時に原因でもあるという両面性、そして各共同体がそれを乗り越えてきた代案 — これが本研究が既存の枠組みに加える第三の次元です。",
                  zh: "「經驗的滅絕（extinction of experience）」由鱗翅類學者派爾（Pyle, 1993）提出：當直接體驗自然的機會消失，情感與關注也隨之消失；失去關注之物被排除在保護之外，經驗的可能性進一步縮小——派爾稱之為「經驗滅絕的循環」。Soga與Gaston（2016）將其定式化為機會喪失與指向性喪失兩種原因及回饋迴路，羅森（Rosen, 2024）則將其擴展為身體直接經驗被「使用者經驗」取代的技術社會批判。本研究承接此譜系，將其帶入無形文化遺產與文化政策領域。傳統表演藝術中的「經驗滅絕」，是指支撐體化技藝傳承的關係性、環境性、制度性條件被解體，以致以特定方式感知、體現並傳遞世界的能力本身無法在世代間傳承而消亡的過程。我們以三個維度分析：感覺斷裂（技藝無法從身體傳到身體——布迪厄的體化資本）、環境斷裂（濟州的村祭之場、隨王國解體而消失的琉球宮廷舞台、因強制遷徙而散落的台灣原住民部落儀禮之場——傳承所生存環境的喪失）、制度斷裂（以「保護」為名的制度將活的實踐變為固定的保存對象——Smith的AHD）。三種斷裂相互強化、形成循環。制度既是解方也是原因的兩面性，以及各社群為克服它而建立的替代方案——這是本研究為既有框架增添的第三個維度。",
                })}
              </p>
            </div>
          </FadeIn>

          {/* 감각의 고고학 */}
          <FadeIn delay={0.25}>
            <div className="bg-white rounded-2xl p-8 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8 mb-12">
              <h2 className="font-serif text-xl text-deep mb-4">
                {t({
                  ko: "감각의 고고학",
                  en: "Archaeology of the Senses",
                  pt: "Arqueologia dos Sentidos",
                  ja: "感覚の考古学",
                  zh: "感官考古學",
                })}
              </h2>
              <p className="text-sm text-earth mb-4">
                {t({
                  ko: "Archaeology of the Senses — 프로젝트의 렌즈",
                  en: "Archaeology of the Senses — The Project's Lens",
                  pt: "Archaeology of the Senses — a lente do projeto",
                  ja: "Archaeology of the Senses — プロジェクトのレンズ",
                  zh: "Archaeology of the Senses — 計畫的視角",
                })}
              </p>
              <div className="space-y-3 text-[0.95rem] leading-relaxed font-light text-text/85">
                <p>
                  {t({
                    ko: "소멸의 불안 속에서 DNA에 새겨진 감각을 되찾는 기억의 발굴. 전통예술의 지층에는 원류의 정체성만이 아니라, 시대마다 겪은 비극과 저항, 적응과 변형이 층층이 쌓여 있다.",
                    en: "An excavation of memory that recovers the senses written into our DNA amid the anxiety of extinction. In the strata of traditional arts lie not only the identity of the source, but layer upon layer of tragedy and resistance, adaptation and transformation experienced across each era.",
                    pt: "Uma escavação da memória que recupera os sentidos inscritos no nosso ADN, no meio da ansiedade da extinção. Nos estratos das artes tradicionais jaz não apenas a identidade da origem, mas camada sobre camada de tragédia e resistência, de adaptação e transformação, vividas em cada época.",
                    ja: "消滅の不安の中で、DNAに刻まれた感覚を取り戻す記憶の発掘。伝統芸術の地層には、原流のアイデンティティだけでなく、時代ごとに経験した悲劇と抵抗、適応と変容が層を重ねて積み重なっている。",
                    zh: "在消滅的不安中，找回刻印於DNA的感覺的記憶發掘。傳統藝術的地層中，不只有源頭的認同，還層層堆疊著每個時代所經歷的悲劇與抵抗、適應與變形。",
                  })}
                </p>
                <p>
                  {t({
                    ko: "고고학자는 유물을 꺼내서 박물관에 넣는다. 하지만 우리는 그 지층 속으로 들어가려 한다. 감각으로. 몸으로. 질문으로.",
                    en: "An archaeologist removes artefacts and places them in a museum. But we seek to enter into those strata. With senses. With bodies. With questions.",
                    pt: "O arqueólogo retira os artefactos e coloca-os num museu. Mas nós procuramos entrar nesses estratos. Com os sentidos. Com o corpo. Com perguntas.",
                    ja: "考古学者は遺物を取り出して博物館に入れる。しかし私たちはその地層の中へ入ろうとする。感覚で。身体で。問いで。",
                    zh: "考古學家取出文物放入博物館。但我們試圖進入那些地層。用感覺。用身體。用問題。",
                  })}
                </p>
                <p className="text-sm text-text/60">
                  {t({
                    ko: "연구 방법은 감각 민족지학(Pink, 2009)과 구성주의적 근거이론(Charmaz, 2014)입니다. 직접 만남, 실연 참여, 역사적 맥락 분석, 관광화/보존의 이중성 포착, 소수 언어(류큐어·제주어) 기록.",
                    en: "Our research methods are sensory ethnography (Pink, 2009) and constructivist grounded theory (Charmaz, 2014). Direct encounters, participation in live performances, historical context analysis, capturing the duality of touristification and preservation, documentation of minority languages (Ryukyuan, Jeju dialect).",
                    pt: "Os nossos métodos de investigação são a etnografia sensorial (Pink, 2009) e a teoria fundamentada construtivista (Charmaz, 2014). Encontros diretos, participação em atuações ao vivo, análise do contexto histórico, captação da dualidade entre turistificação e preservação, documentação de línguas minoritárias (língua de Ryukyu, dialeto de Jeju).",
                    ja: "研究方法は感覚民族誌（Pink, 2009）と構成主義的グラウンデッド・セオリー（Charmaz, 2014）です。直接の出会い、実演参加、歴史的背景分析、観光化/保存の二重性の把握、少数言語（琉球語・済州語）の記録。",
                    zh: "研究方法為感官民族誌（Pink, 2009）與建構主義扎根理論（Charmaz, 2014）。直接相遇、參與實演、歷史背景分析、捕捉觀光化/保存的雙重性、少數語言（琉球語・濟州語）記錄。",
                  })}
                </p>
              </div>
            </div>
          </FadeIn>

          {/* 비교 구조 */}
          <FadeIn delay={0.3}>
            <h2 className="font-serif text-xl text-deep mb-6">
              {t({
                ko: "비교 구조",
                en: "Comparative Structure",
                pt: "Estrutura Comparativa",
                ja: "比較構造",
                zh: "比較結構",
              })}
            </h2>
            <div className="grid grid-cols-1 gap-4 mb-12">
              <Link
                href="/cases/jeju"
                className="block bg-white rounded-2xl p-6 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8 hover:-translate-y-0.5 transition-transform"
              >
                <p className="text-xs text-sage uppercase tracking-widest mb-1">
                  {t({
                    ko: "1차 심층 사례",
                    en: "Primary In-depth Case",
                    pt: "Caso Principal em Profundidade",
                    ja: "第1次深層事例",
                    zh: "主要深度案例",
                  })}
                </p>
                <h3 className="text-deep font-medium">
                  {t({
                    ko: "제주 — 칠머리당 영등굿",
                    en: "Jeju — Chilmeoridang Yeongdeunggut",
                    pt: "Jeju — Chilmeoridang Yeongdeunggut",
                    ja: "済州 — チルメオリダン・ヨンドゥングッ",
                    zh: "濟州——七梅里堂靈登祭",
                  })}
                </h3>
                <p className="text-sm text-text/60 font-light mt-2">
                  {t({
                    ko: "UNESCO 2009 등재. 정착형 생존. 제도화 전/후 비교 — 섬이라는 지형이 무엇을 지켰는지는 열린 질문.",
                    en: "UNESCO 2009. Sedentary survival. Comparison before/after institutionalization — what the island's geography protected remains an open question.",
                    pt: "UNESCO 2009. Sobrevivência sedentária. Comparação antes/depois da institucionalização — o que a geografia da ilha protegeu permanece uma questão em aberto.",
                    ja: "UNESCO2009年登録。定着型生存。制度化前後の比較 — 島という地形が何を守ったのかは開かれた問い。",
                    zh: "UNESCO 2009年登錄。定居型生存。制度化前後比較——島嶼地形守住了什麼仍是開放問題。",
                  })}
                </p>
              </Link>
              <Link
                href="/cases/okinawa"
                className="block bg-white rounded-2xl p-6 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8 hover:-translate-y-0.5 transition-transform"
              >
                <p className="text-xs text-sage uppercase tracking-widest mb-1">
                  {t({
                    ko: "비교 사례",
                    en: "Comparative Case",
                    pt: "Caso Comparativo",
                    ja: "比較事例",
                    zh: "比較案例",
                  })}
                </p>
                <h3 className="text-deep font-medium">
                  {t({
                    ko: "오키나와 — 구미오도리와 류큐 예능",
                    en: "Okinawa — Kumiodori and Ryukyuan Performing Arts",
                    pt: "Okinawa — Kumiodori e as Artes Performativas de Ryukyu",
                    ja: "沖縄 — 组踊と琉球芸能",
                    zh: "沖繩——組踊與琉球藝能",
                  })}
                </h3>
                <p className="text-sm text-text/60 font-light mt-2">
                  {t({
                    ko: "UNESCO 2010 등재. 류큐 처분·왕국 해체(1879) 이후 재조직. 계보·사제 관계 중심의 전승 (현장 인터뷰 기반).",
                    en: "UNESCO 2010. Reorganized after the abolition of the Ryukyu Kingdom (1879). Transmission through lineages and master–disciple ties (based on field interviews).",
                    pt: "UNESCO 2010. Reorganização após a abolição do Reino de Ryukyu (1879). Transmissão através de linhagens e de laços mestre–discípulo (com base em entrevistas de terreno).",
                    ja: "UNESCO2010年。琉球処分・王国解体（1879年）以後の再組織。系譜と師弟関係を中心とする伝承（現地インタビューに基づく）。",
                    zh: "UNESCO 2010年。琉球處分・王國解體（1879）後的重組。以系譜與師徒關係為中心的傳承（基於田野訪談）。",
                  })}
                </p>
              </Link>
              <Link
                href="/cases/taiwan"
                className="block bg-white rounded-2xl p-6 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8 hover:-translate-y-0.5 transition-transform"
              >
                <p className="text-xs text-sage uppercase tracking-widest mb-1">
                  {t({
                    ko: "비교 사례 — UNESCO 밖",
                    en: "Comparative Case — Outside UNESCO",
                    pt: "Caso Comparativo — Fora da UNESCO",
                    ja: "比較事例 — UNESCO外",
                    zh: "比較案例——UNESCO之外",
                  })}
                </p>
                <h3 className="text-deep font-medium">
                  {t({
                    ko: "대만 — 부눈족 의례의 무대화",
                    en: "Taiwan — Bunun Rituals on Stage",
                    pt: "Taiwan — Rituais Bunun em Palco",
                    ja: "台湾 — ブヌン族の儀礼の舞台化",
                    zh: "台灣——布農族儀式的舞台化",
                  })}
                </h3>
                <p className="text-sm text-text/60 font-light mt-2">
                  {t({
                    ko: "UNESCO 미가입. 식민화·강제이주 속에서 등재 없이 살아남는 의례 — 이 비교의 고유한 축.",
                    en: "Not a UNESCO member. Reconstructing rituals as tourism and performance amid colonization and forced relocation. Our unique contribution.",
                    pt: "Não é membro da UNESCO. Reconstrução dos rituais como turismo e espetáculo em plena colonização e deslocação forçada. O nosso contributo singular.",
                    ja: "UNESCO未加盟。植民地化・強制移住の中で儀礼を観光/公演として再構成しながら生存。私たちだけの貢献。",
                    zh: "非UNESCO成員。在殖民化、強制遷移中將儀式重構為觀光/演出而生存。我們獨有的貢獻。",
                  })}
                </p>
              </Link>
            </div>
          </FadeIn>

          {/* 이론적 앵커 */}
          <FadeIn delay={0.4}>
            <h2 className="font-serif text-xl text-deep mb-6">
              Theoretical Anchors
            </h2>
            <p className="text-sm text-earth font-light mb-8">
              {t({
                ko: "이론적 앵커",
                en: "Theoretical Anchors",
                pt: "Âncoras Teóricas",
                ja: "理論的アンカー",
                zh: "理論錨點",
              })}
            </p>
            <div className="space-y-4">
              {theories.map((theory, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-6 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8"
                >
                  <h3 className="text-deep font-medium text-sm">
                    {theory.author}
                  </h3>
                  <p className="text-xs text-earth/60 font-serif italic mb-3">
                    {theory.work}
                  </p>
                  <p className="text-sm text-text/70 font-light mb-2">
                    {theory.point}
                  </p>
                  <p className="text-xs text-sage font-light">
                    → {theory.connection}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* 각국의 무형유산 제도 */}
          <FadeIn delay={0.45}>
            <h2 className="font-serif text-xl text-deep mb-2 mt-16">
              {t({ ko: "각국의 무형유산 제도", en: "Intangible Heritage Regimes by Country", pt: "Regimes de Património Imaterial por País", ja: "各国の無形遺産制度", zh: "各國無形遺產制度" })}
            </h2>
            <p className="text-sm text-earth font-light mb-8">
              {t({
                ko: "이 연구가 '제도'라고 부르는 것의 실체입니다. 각 법의 정의·목적과 제정 시기만 간단히 정리합니다.",
                en: "These are what this research calls 'institutions.' A brief summary of each law's definition, purpose, and enactment.",
                pt: "É a isto que esta investigação chama «instituições». Um breve resumo da definição, do propósito e da data de promulgação de cada lei.",
                ja: "本研究が「制度」と呼ぶものの実体です。各法の定義・目的と制定時期を簡潔に整理します。",
                zh: "這些就是本研究所稱的「制度」。簡要整理各法的定義、目的與制定時期。",
              })}
            </p>
            <div className="space-y-4">
              {[
                {
                  name: t({ ko: "UNESCO 무형문화유산 보호협약 (2003)", en: "UNESCO Convention for the Safeguarding of the Intangible Cultural Heritage (2003)", pt: "Convenção da UNESCO para a Salvaguarda do Património Cultural Imaterial (2003)", ja: "ユネスコ無形文化遺産保護条約（2003）", zh: "聯合國教科文組織《保護非物質文化遺產公約》（2003）" }),
                  desc: t({
                    ko: "무형유산을 '공동체·집단·개인이 자신의 문화유산으로 인식하는 실천·표상·표현·지식·기술'로 정의합니다. 핵심은 '보호(safeguarding)'가 박제가 아니라 생명력의 보장이어야 하고, 공동체의 참여가 중심이어야 한다는 것입니다. 이 연구가 '무형유산 공동체'라는 말을 쓰는 근거입니다.",
                    en: "Defines intangible heritage as 'the practices, representations, expressions, knowledge and skills that communities, groups and individuals recognize as part of their cultural heritage.' Its core: safeguarding must guarantee vitality rather than fossilize, with communities at the centre. This is the basis for this research's use of 'intangible cultural heritage communities.'",
                    pt: "Define o património imaterial como «as práticas, representações, expressões, conhecimentos e aptidões que as comunidades, os grupos e os indivíduos reconhecem como fazendo parte do seu património cultural». O essencial: a salvaguarda deve garantir a vitalidade, e não fossilizar, com as comunidades no centro. É esta a base do uso, nesta investigação, da expressão «comunidades de património cultural imaterial».",
                    ja: "無形遺産を「共同体・集団・個人が自らの文化遺産と認識する慣習・表象・表現・知識・技術」と定義します。核心は、保護（safeguarding）が剥製化ではなく生命力の保障であり、共同体の参加が中心であるべきだという点です。",
                    zh: "將無形遺產定義為「社群、群體與個人視為其文化遺產一部分的實踐、表現形式、知識與技能」。核心在於：保護（safeguarding）應保障生命力而非固化，並以社群參與為中心。",
                  }),
                },
                {
                  name: t({ ko: "한국 — 무형유산의 보전 및 진흥에 관한 법률 (2015 제정)", en: "Korea — Act on the Safeguarding and Promotion of Intangible Cultural Heritage (enacted 2015)", pt: "Coreia — Lei de Salvaguarda e Promoção do Património Cultural Imaterial (promulgada em 2015)", ja: "韓国 — 無形遺産の保全及び振興に関する法律（2015制定）", zh: "韓國 —《無形遺產保全及振興法》（2015制定）" }),
                  desc: t({
                    ko: "문화재보호법에서 무형유산을 분리해 제정했습니다. '원형' 대신 '전형' 개념을 도입해 변화의 여지를 열었고, 보전과 함께 '진흥'을 목적에 넣었습니다. 2024년 국가유산기본법 시행으로 '문화재'라는 말 자체가 '국가유산'으로 바뀌었습니다. 보유자 인정과 전승 지원이 제도의 축입니다.",
                    en: "Enacted by separating intangible heritage from the Cultural Heritage Protection Act. It replaced 'original form' with the more flexible 'archetype,' and added 'promotion' alongside preservation as its purpose. With the Framework Act on National Heritage in force since 2024, the very word 'cultural property' changed to 'national heritage.' Holder recognition and transmission subsidies are the regime's pillars.",
                    pt: "Promulgada ao separar o património imaterial da Lei de Proteção do Património Cultural. Substituiu a «forma original» pelo conceito mais flexível de «arquétipo» e acrescentou a «promoção», a par da preservação, entre as suas finalidades. Com a entrada em vigor, em 2024, da Lei-Quadro do Património Nacional, a própria expressão «bem cultural» passou a «património nacional». O reconhecimento de detentores e os apoios à transmissão são os pilares do regime.",
                    ja: "文化財保護法から無形遺産を分離して制定。「原形」に代えて「典型」概念を導入して変化の余地を開き、保全とともに「振興」を目的に加えました。2024年の国家遺産基本法施行により「文化財」という言葉自体が「国家遺産」に変わりました。",
                    zh: "從《文化財保護法》中將無形遺產分離而制定。以較有彈性的「典型」取代「原形」，並在保存之外加入「振興」目的。隨著2024年《國家遺產基本法》施行，「文化財」一詞本身改為「國家遺產」。",
                  }),
                },
                {
                  name: t({ ko: "일본 — 문화재보호법 (1950)", en: "Japan — Law for the Protection of Cultural Properties (1950)", pt: "Japão — Lei de Proteção dos Bens Culturais (1950)", ja: "日本 — 文化財保護法（1950）", zh: "日本 —《文化財保護法》（1950）" }),
                  desc: t({
                    ko: "세계에서 처음으로 무형문화재를 법으로 보호한 사례입니다. 중요무형문화재를 지정하고 그 기예를 체현한 개인을 보유자(이른바 '인간국보')로 인정합니다. 구미오도리는 1972년 — 오키나와가 일본에 반환된 바로 그날 — 이 법에 따라 지정되었습니다.",
                    en: "The world's first law to protect intangible cultural properties. It designates Important Intangible Cultural Properties and recognizes the individuals who embody them as holders (the so-called 'Living National Treasures'). Kumiodori was designated under this law in 1972 — on the very day Okinawa reverted to Japan.",
                    pt: "A primeira lei do mundo a proteger bens culturais imateriais. Designa Bens Culturais Imateriais Importantes e reconhece como detentores os indivíduos que incorporam essas artes (os chamados «Tesouros Nacionais Vivos»). O Kumiodori foi designado ao abrigo desta lei em 1972 — no próprio dia em que Okinawa foi devolvida ao Japão.",
                    ja: "世界で初めて無形文化財を法律で保護した事例です。重要無形文化財を指定し、その技芸を体現した個人を保持者（いわゆる「人間国宝」）として認定します。組踊は1972年 — 沖縄が日本に返還されたまさにその日 — この法律により指定されました。",
                    zh: "世界上首部以法律保護無形文化財的立法。指定重要無形文化財，並認定體現其技藝的個人為保持者（即「人間國寶」）。組踊於1972年——沖繩回歸日本的同一天——依此法被指定。",
                  }),
                },
                {
                  name: t({ ko: "대만 — 문화자산보존법 (1982 제정, 2016 전면 개정)", en: "Taiwan — Cultural Heritage Preservation Act (enacted 1982, fully revised 2016)", pt: "Taiwan — Lei de Preservação do Património Cultural (promulgada em 1982, integralmente revista em 2016)", ja: "台湾 — 文化資産保存法（1982制定、2016全面改正）", zh: "台灣 —《文化資產保存法》（1982制定，2016全面修訂）" }),
                  desc: t({
                    ko: "대만은 UNESCO 비회원국이어서 2003 협약에 가입할 수 없고, 이 법으로 자체 무형문화자산 등록 체계를 운영합니다. 2016년 개정에서 무형문화자산 범주를 정비하고 원주민 문화에 관한 규정을 강화했습니다. 별도로 원주민위원회가 원주민 복지·문화 지원을 담당합니다 — 부눈 공동체가 자율성을 위해 거부한 것이 바로 이 지원입니다.",
                    en: "As Taiwan is not a UNESCO member, it cannot join the 2003 Convention and runs its own registration system for intangible cultural heritage under this act. The 2016 revision reorganized the intangible categories and strengthened provisions on indigenous cultures. Separately, the Council of Indigenous Peoples handles indigenous welfare and cultural support — the very support the Bunun community declined for the sake of its autonomy.",
                    pt: "Como Taiwan não é membro da UNESCO, não pode aderir à Convenção de 2003 e gere, ao abrigo desta lei, o seu próprio sistema de registo do património cultural imaterial. A revisão de 2016 reorganizou as categorias do património imaterial e reforçou as disposições relativas às culturas indígenas. Paralelamente, o Conselho dos Povos Indígenas assegura o apoio social e cultural aos povos indígenas — precisamente o apoio que a comunidade bunun recusou em nome da sua autonomia.",
                    ja: "台湾はユネスコ非加盟国のため2003年条約に加入できず、この法律により独自の無形文化資産登録体系を運営しています。2016年の改正で無形文化資産の範疇を整備し、先住民文化に関する規定を強化しました。別途、原住民族委員会が先住民の福祉・文化支援を担当します。",
                    zh: "台灣非聯合國教科文組織會員，無法加入2003年公約，依此法運作自己的無形文化資產登錄體系。2016年修訂整備了無形文化資產範疇，並強化原住民文化相關規定。另設原住民族委員會負責原住民福利與文化支持——布農社群為自主性而婉拒的正是這項支持。",
                  }),
                },
              ].map((law, i) => (
                <div key={i} className="bg-white rounded-2xl p-6 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8">
                  <h3 className="text-deep font-medium text-sm mb-2">{law.name}</h3>
                  <p className="text-sm text-text/70 font-light leading-relaxed">{law.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </section>
              <SupportCTA />
      </main>
      <Footer />
    </>
  );
}
