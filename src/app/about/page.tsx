"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import { useT } from "@/lib/i18n";

export default function AboutPage() {
  const t = useT();

  return (
    <>
      <Header />
      <main className="pt-20">
        {/* 히어로 */}
        <section className="py-20 px-6 max-w-3xl mx-auto">
          <FadeIn>
            <h1 className="font-serif text-[clamp(1.8rem,5vw,2.8rem)] text-deep mb-4">
              About
            </h1>
            <p className="text-earth font-light mb-8">
              {t({
                ko: "이 프로젝트에 대하여",
                en: "About This Project",
                pt: "Sobre Este Projeto",
                ja: "このプロジェクトについて",
                zh: "關於本計畫",
              })}
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="bg-white rounded-2xl p-8 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8 mb-8">
              <h2 className="text-lg text-earth font-medium mb-4">
                {t({
                  ko: "핵심 질문",
                  en: "Core Question",
                  pt: "Questão Central",
                  ja: "核心的な問い",
                  zh: "核心問題",
                })}
              </h2>
              <blockquote className="text-[1.05rem] leading-relaxed text-text/90 border-l-3 border-accent pl-5 italic">
                {t({
                  ko: "전통예술 공동체는 제도 없이도 자생했다. 제도가 보존을 위해 들어왔지만, 오히려 살아있던 생존 방식 — 몸의 감각, 호혜, 세대 간 전수 — 을 잠식했을 수 있다.",
                  en: "Traditional arts communities survived without institutions. Institutions entered in the name of preservation — but may have eroded the living modes of survival: bodily senses, mutual aid, intergenerational transmission.",
                  pt: "As comunidades de artes tradicionais sobreviveram sem instituições. As instituições entraram em nome da preservação — mas podem ter erodido os modos vivos de sobrevivência: os sentidos do corpo, a ajuda mútua, a transmissão intergeracional.",
                  ja: "伝統芸術のコミュニティは制度なしでも自生していた。制度が保存のために入ってきたが、むしろ生きていた生存の方法——身体の感覚、相互扶助、世代間継承——を侵食してしまったかもしれない。",
                  zh: "傳統藝術社群在沒有制度的情況下自生自存。制度以保存之名介入，但可能反而侵蝕了原本活著的生存方式——身體的感覺、互助、世代間的傳承。",
                })}
              </blockquote>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="space-y-6 text-[0.95rem] leading-relaxed font-light text-text/85">
              <p>
                <strong className="font-medium text-deep">
                  {t({
                    ko: "감각의 고고학 : 생존 전통",
                    en: "Archaeology of the Senses: Surviving Traditions",
                    pt: "Arqueologia dos Sentidos: Surviving Traditions",
                    ja: "感覚の考古学：生存する伝統",
                    zh: "感官考古學：生存傳統",
                  })}
                </strong>{" "}
                {t({
                  ko: "(Archaeology of Senses: Surviving Traditions)은 전통 공연예술이 어떻게 살아남았고, 지금도 무엇을 바꾸고 무엇을 지키고 무엇을 잃으며 살아남는 중인가를 묻는 비교 연구 프로젝트입니다. 이 연구는 몸에서 몸으로 전승되는 전통 공연예술 공동체에서 출발했지만, 국제적으로 소통 가능한 공통 언어로 유네스코의 '무형유산(intangible cultural heritage)' 개념을 채택해 이들을 '무형유산 공동체'라고 부릅니다 — 문서에 남지 않는 전승이 격변의 영향을 가장 직접 받기 때문입니다. 2026년 한국문화예술위원회 국제협력네트워크 사업의 지원을 받아 제주, 오키나와(류큐), 대만 세 지역을 비교합니다. 연구책임(디렉터)은 최샘이 — 공연기획자이자 연구자입니다.",
                  en: "Archaeology of the Senses: Surviving Traditions is a comparative research project asking how traditional performing arts have survived — and how they keep surviving now: what they change, keep, and lose. This research began with traditional performing arts communities transmitted from body to body, but adopts UNESCO's concept of 'intangible cultural heritage' as an internationally shared language, calling them intangible cultural heritage communities — because transmission that leaves no documents is hit most directly by upheaval. Supported by the 2026 Arts Council Korea International Cooperation Network, it compares three regions: Jeju, Okinawa (Ryukyu), and Taiwan. Directed by SEMI CHOI — performing arts producer and researcher.",
                  pt: "Arqueologia dos Sentidos: Surviving Traditions é um projeto de investigação comparativa que pergunta como as artes performativas tradicionais sobreviveram — e como continuam a sobreviver agora: o que mudam, o que mantêm e o que perdem. Esta investigação partiu de comunidades de artes performativas tradicionais transmitidas de corpo a corpo, mas adota o conceito de «património cultural imaterial» da UNESCO como língua partilhada internacionalmente, chamando-lhes comunidades de património cultural imaterial — porque a transmissão que não deixa documentos é a mais diretamente atingida pelas convulsões. Com o apoio da Rede de Cooperação Internacional do Arts Council Korea de 2026, compara três regiões: Jeju, Okinawa (Ryukyu) e Taiwan. Dirigido por SEMI CHOI — produtora de artes performativas e investigadora.",
                  ja: "「感覚の考古学：生存する伝統」は、伝統芸能がいかに生き残り、今も何を変え、何を守り、何を失いながら生き延びているのかを問う比較研究プロジェクトです。本研究は体から体へ伝承される伝統芸能の共同体から出発しましたが、国際的な共通言語としてユネスコの「無形遺産（intangible cultural heritage）」概念を採用し、これらを「無形遺産共同体」と呼びます。2026年韓国文化芸術委員会国際協力ネットワーク事業の支援を受け、済州・沖縄（琉球）・台湾の3地域を比較します。研究責任（ディレクター）はチェ・セミ — 公演企画者・研究者です。",
                  zh: "「感官考古學：生存傳統」是一個比較研究計畫，探問傳統表演藝術如何存活至今——現在仍在改變什麼、守住什麼、失去什麼。本研究從身體傳承的傳統表演藝術社群出發，但採用聯合國教科文組織的「無形文化遺產」概念作為國際共通語言，稱之為「無形遺產社群」。獲得2026年韓國文化藝術委員會國際合作網絡事業支援，比較濟州、沖繩（琉球）、台灣三地。研究負責人（總監）為崔賽米（SEMI CHOI）——表演藝術製作人暨研究者。",
                })}
              </p>
              <p>
                <strong className="font-medium text-deep">4COP</strong>
                {t({
                  ko: "는 떠도는 것들의 감각을 연구하는 프로젝트 그룹입니다. 이동하며 공연해 온 한국 예술의 감각을 출발점으로, 떠도는 것들의 생존 전략, 이동 속의 정체성, 정주하지 않는 예술의 미래를 탐구합니다.",
                  en: " is a project group that researches the senses of things that move. Starting from the sensibility of Korea's travelling performing arts, we explore the survival strategies of wandering things, identity in motion, and the future of art that does not settle.",
                  pt: " é um grupo de projeto que investiga os sentidos das coisas que se movem. Partindo da sensibilidade das artes performativas itinerantes da Coreia, exploramos as estratégias de sobrevivência das coisas errantes, a identidade em movimento e o futuro de uma arte que não se fixa.",
                  ja: "は、さまようものの感覚を研究するプロジェクトグループです。移動しながら演じてきた韓国の芸術の感覚を出発点に、さまようものの生存戦略、移動の中のアイデンティティ、定住しない芸術の未来を探求します。",
                  zh: "是研究移動事物感覺的計畫團體。以韓國移動表演藝術的感覺為出發點，探索流浪事物的生存策略、移動中的認同，以及不定居藝術的未來。",
                })}
              </p>
              <p>
                {t({
                  ko: "류큐는 450년 독립 왕국에서 일본 병합과 오키나와 전투를 거쳤고, 대만 원주민은 16개 부족이 평지에서 산으로 밀려났으며, 제주는 4·3 사건으로 육지로 흩어졌습니다. 이들의 전통예술은 쫓겨나면서도 살아남았습니다. 우리는 '감각의 고고학'이라는 렌즈로 — 연구 방법은 감각 민족지학(Sarah Pink)입니다 — 관광화와 보존 사이, 소멸과 변신 사이의 이중성을 발굴합니다.",
                  en: "Ryukyu survived a 450-year independent kingdom before annexation by Japan and the Battle of Okinawa. Taiwan's sixteen indigenous tribes were pushed from the plains into the mountains. Jeju was scattered to the mainland by the April 3rd Incident. Their traditional arts survived even while being driven out. We excavate this duality — between touristification and preservation, between extinction and transformation — through the lens we call 'Archaeology of the Senses' — our research method is sensory ethnography (Sarah Pink).",
                  pt: "Ryukyu atravessou 450 anos de reino independente antes da anexação pelo Japão e da Batalha de Okinawa. Os dezasseis povos indígenas de Taiwan foram empurrados das planícies para as montanhas. Jeju foi dispersa para o continente pelo Incidente de 3 de Abril. As suas artes tradicionais sobreviveram mesmo enquanto eram expulsas. Escavamos esta dualidade — entre turistificação e preservação, entre extinção e transformação — através da lente a que chamamos «Arqueologia dos Sentidos» — o nosso método de investigação é a etnografia sensorial (Sarah Pink).",
                  ja: "琉球は450年の独立王国の後、日本への併合と沖縄戦を経た。台湾の16の先住民族は平地から山へと追いやられた。済州は4・3事件によって本土へ散らばった。彼らの伝統芸術は、追われながらも生き残った。私たちは「感覚の考古学」というレンズで——研究方法は感覚民族誌（Sarah Pink）——観光化と保存の間、消滅と変身の間の二重性を発掘します。",
                  zh: "琉球在450年獨立王國後，經歷了被日本併吞與沖繩戰役。台灣的16個原住民族從平地被趕到山上。濟州因四三事件而流散至本土。他們的傳統藝術在被驅逐的過程中仍然存活下來。我們用「感官考古學」這一視角——研究方法為感官民族誌（Sarah Pink）——發掘觀光化與保存之間、消滅與變身之間的雙重性。",
                })}
              </p>
              <p>
                {t({
                  ko: "우리는 '보존'이 아니라 '생존'에 주목합니다. 전통은 박제된 유산이 아닙니다. 살아남기 위해 변화하고, 때로는 좁아지고, 때로는 확장하며 버텨온 것입니다. 그 버팀의 방식 자체가 연구의 대상입니다.",
                  en: "We focus not on 'preservation' but on 'survival.' Tradition is not a preserved heritage. It is something that changed to survive — sometimes narrowing, sometimes expanding — and endured. The very modes of that endurance are the subject of our research.",
                  pt: "Não nos centramos na «preservação», mas na «sobrevivência». A tradição não é um património preservado. É algo que mudou para sobreviver — ora estreitando-se, ora expandindo-se — e que resistiu. Os próprios modos dessa resistência são o objeto da nossa investigação.",
                  ja: "私たちは「保存」ではなく「生存」に注目します。伝統は保存された遺産ではありません。生き残るために変化し、時に狭まり、時に拡張しながら耐えてきたものです。その耐え方そのものが研究の対象です。",
                  zh: "我們關注的不是「保存」而是「生存」。傳統不是被保存的遺產。它是為了生存而改變的——有時收縮，有時擴展——堅持下來的。那種堅持的方式本身，就是我們的研究對象。",
                })}
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-warm/50 rounded-2xl p-6 text-center">
                <p className="text-2xl text-earth font-serif mb-1">3</p>
                <p className="text-sm text-text/60 font-light">
                  {t({
                    ko: "비교 지역 (제주·오키나와·대만)",
                    en: "Regions (Jeju · Okinawa · Taiwan)",
                    pt: "Regiões (Jeju · Okinawa · Taiwan)",
                    ja: "比較地域（済州・沖縄・台湾）",
                    zh: "比較地區（濟州・沖繩・台灣）",
                  })}
                </p>
              </div>
              <div className="bg-warm/50 rounded-2xl p-6 text-center">
                <p className="text-2xl text-earth font-serif mb-1">7</p>
                <p className="text-sm text-text/60 font-light">
                  {t({
                    ko: "연구팀 + 공동 연구자",
                    en: "Research Team + Collaborators",
                    pt: "Equipa de Investigação + Colaboradores",
                    ja: "研究チーム＋共同研究者",
                    zh: "研究團隊＋共同研究者",
                  })}
                </p>
              </div>
              <div className="bg-warm/50 rounded-2xl p-6 text-center">
                <p className="text-2xl text-earth font-serif mb-1">2026</p>
                <p className="text-sm text-text/60 font-light">
                  {t({
                    ko: "ISTR 리스본 발표",
                    en: "ISTR Lisbon Presentation",
                    pt: "Apresentação na ISTR em Lisboa",
                    ja: "ISTRリスボン発表",
                    zh: "ISTR里斯本發表",
                  })}
                </p>
              </div>
            </div>
          </FadeIn>
        </section>

        {/* 지원 기관 */}
        <section className="py-12 px-6 max-w-3xl mx-auto">
          <FadeIn>
            <h2 className="font-serif text-xl text-deep mb-6">Supported by</h2>
            <div className="space-y-3 text-sm text-text/60 font-light">
              <p>
                {t({
                  ko: "2026 한국문화예술위원회 국제협력네트워크 (기획·네트워크, 단년)",
                  en: "2026 Arts Council Korea International Cooperation Network (Planning & Network, Single-Year)",
                  pt: "Rede de Cooperação Internacional do Arts Council Korea 2026 (Planeamento e Rede, Ano Único)",
                  ja: "2026年 韓国文化芸術委員会 国際協力ネットワーク（企画・ネットワーク、単年）",
                  zh: "2026年 韓國文化藝術委員會 國際合作網絡（企劃・網絡，單年）",
                })}
              </p>
              <p>ISTR — International Society for Third-Sector Research</p>
              <p>
                {t({
                  ko: "성균관대학교 미래인문학소셜앙트레프래너십 융합전공",
                  en: "Sungkyunkwan University, Future Humanities & Social Entrepreneurship",
                  pt: "Universidade Sungkyunkwan, Humanidades do Futuro e Empreendedorismo Social",
                  ja: "成均館大学校 未来人文学ソーシャルアントレプレナーシップ融合専攻",
                  zh: "成均館大學 未來人文學社會創業融合專業",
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
