"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SupportCTA from "@/components/SupportCTA";
import FadeIn from "@/components/FadeIn";
import UnescoDive from "@/components/UnescoDive";
import Link from "next/link";
import { useT } from "@/lib/i18n";

export default function OkinawaPage() {
  const t = useT();

  return (
    <>
      <Header />
      <main className="pt-20">
        <section className="py-20 px-6 max-w-3xl mx-auto">
          <FadeIn>
            <p className="text-xs text-sage uppercase tracking-widest mb-2">
              Case Study — Okinawa, Japan
            </p>
            <h1 className="font-serif text-[clamp(1.8rem,5vw,2.8rem)] text-deep mb-2">
              {t({ ko: "오키나와 — 국가지정, 그 이후", en: "Okinawa — After National Designation", pt: "Okinawa — Depois da Designação Nacional", ja: "沖縄 — 国指定、その後", zh: "沖繩——國家指定之後" })}
            </h1>
            <p className="font-serif italic text-earth mb-8">
              琉球 Ryukyu · Kumiodori
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="bg-white rounded-2xl p-8 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8 mb-8">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-xs px-3 py-1 bg-warm rounded-full text-earth">
                  UNESCO ICH 2010
                </span>
                <span className="text-xs px-3 py-1 bg-sage/20 rounded-full text-sage">
                  {t({ ko: "답사 완료 (2026.05–06)", en: "Field Visit Completed (May–June 2026)", pt: "Visita de campo concluída (maio–junho de 2026)", ja: "現地調査完了（2026年5〜6月）", zh: "田野調查完成（2026年5–6月）" })}
                </span>
              </div>
              <div className="space-y-4 text-[0.95rem] leading-relaxed font-light text-text/85">
                <p>
                  {t({
                    ko: "류큐 왕국(1429-1879)은 독립된 해양 왕국이었다. 1879년 일본에 강제 병합되고 왕국이 사라지자, 궁중 예술이었던 쿠미오도리는 민간 예인들의 몸을 타고 내려와 — 왕국의 외교 도구에서 오늘날 류큐 사람들의 문화이자 정체성의 상징이 되었다.",
                    en: "The Ryukyu Kingdom (1429–1879) was an independent maritime kingdom. When the kingdom vanished with Japan's forced annexation in 1879, Kumiodori — once a court art — came down through the bodies of ordinary performers: from a diplomatic tool of the kingdom into the living culture and identity of the Ryukyuan people today.",
                    pt: "O Reino de Ryukyu (1429–1879) foi um reino marítimo independente. Quando o reino desapareceu com a anexação forçada pelo Japão em 1879, o Kumiodori — outrora uma arte de corte — desceu através dos corpos de intérpretes comuns: de instrumento diplomático do reino a cultura viva e símbolo de identidade do povo ryukyuano de hoje.",
                    ja: "琉球王国（1429〜1879年）は独立した海洋王国だった。1879年の強制併合で王国が消えると、宮廷芸術だった组踊（クミオドリ）は民間の芸能者の身体を通して受け継がれ — 王国の外交ツールから、今日の琉球の人々の文化でありアイデンティティの象徴となった。",
                    zh: "琉球王國（1429-1879年）是一個獨立的海洋王國。1879年被日本強制併吞、王國消失後，曾是宮廷藝術的組踊經由民間藝人的身體傳承下來——從王國的外交工具，成為今日琉球人的文化與認同象徵。",
                  })}
                </p>
                <p>
                  {t({
                    ko: "본토와의 관계 속에서 전통이 어떻게 정체성의 도구가 되었는가. 그리고 1972년 국가지정 이후 국가는 무엇을 했고, 민간은 무엇을 계속해 왔는가를 묻는다.",
                    en: "How did tradition become a tool of identity within the relationship with the mainland? And after national designation in 1972 — what did the state do, and what did private citizens keep doing?",
                    pt: "Como se tornou a tradição um instrumento de identidade na relação com o Japão continental? E depois da designação nacional em 1972 — o que fez o Estado, e o que continuaram a fazer os cidadãos?",
                    ja: "本土との関係の中で、伝統はいかにアイデンティティの道具となったのか。そして1972年の国指定以降、国家は何をし、民間は何を続けてきたのかを問う。",
                    zh: "在與本土的關係中，傳統如何成為身份認同的工具？1972年國家指定之後——國家做了什麼，民間又持續做了什麼？",
                  })}
                </p>
                <p>
                  {t({
                    ko: "제주와의 비교점: 두 지역 모두 국가 지정을 받았지만, 지정 이후의 경로가 서로 달랐다. 그 차이가 전승과 감각에 어떻게 작동하는지가 이 비교의 질문이다.",
                    en: "The point of comparison with Jeju: both regions received national designation, but their paths afterward diverged. How that difference acts on transmission and the senses is the question of this comparison.",
                    pt: "O ponto de comparação com Jeju: ambas as regiões receberam a designação nacional, mas os seus percursos posteriores divergiram. Como essa diferença atua sobre a transmissão e os sentidos — eis a questão desta comparação.",
                    ja: "済州との比較点：両地域とも国の指定を受けたが、指定以後の経路は異なった。その違いが伝承と感覚にどう作用するのかが、この比較の問いである。",
                    zh: "與濟州的比較點：兩地都獲得國家指定，但指定之後的路徑各不相同。這種差異如何作用於傳承與感官，正是本比較的問題。",
                  })}
                </p>
              </div>
            </div>
          </FadeIn>

          {/* 현장의 목소리 */}
          <FadeIn delay={0.15}>
            <div className="bg-white rounded-2xl p-8 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8 mb-8">
              <h2 className="text-earth font-medium mb-1">
                {t({
                  ko: "현장의 목소리",
                  en: "Voices from the Field",
                  pt: "Vozes do Terreno",
                  ja: "現場の声",
                  zh: "田野之聲",
                })}
              </h2>
              <p className="text-xs text-text/40 mb-6">
                {t({
                  ko: "※ 잠정 인용 — 인터뷰 분석이 진행 중이며, 추가 전사본 수령 후 갱신됩니다. 인용은 연구팀의 번역입니다.",
                  en: "Provisional quotations — interview analysis is in progress; updated as further transcripts arrive. Quotations are the research team’s translations.",
                  pt: "Citações provisórias — a análise das entrevistas está em curso; será atualizada à medida que chegarem mais transcrições. As citações são traduções da equipa de investigação.",
                  ja: "※ 暫定引用 — インタビュー分析は進行中であり、追加の書き起こし受領後に更新されます。引用は研究チームによる翻訳です。",
                  zh: "※ 暫定引用——訪談分析進行中，收到補充逐字稿後將更新。引文為研究團隊翻譯。",
                })}
              </p>
              <div className="space-y-6">
                <blockquote className="border-l-2 border-sage/60 pl-4">
                  <p className="font-serif italic text-[0.95rem] leading-relaxed text-text/85">
                    {t({
                      ko: "“전쟁 직후 전통을 지켜낸 것은 관객이었습니다”",
                      en: "“In the immediate aftermath of the war, it was the audience who protected the tradition.”",
                      pt: "«No rescaldo imediato da guerra, foi o público quem protegeu a tradição.»",
                      ja: "「戦争直後、伝統を守り抜いたのは観客でした」",
                      zh: "「戰後初期，守住傳統的是觀眾。」",
                    })}
                  </p>
                  <footer className="text-xs text-text/50 mt-2">
                    {t({
                      ko: "— 国立劇場おきなわ 예술감독, 2026년 현장 인터뷰",
                      en: "— Artistic Director, National Theatre Okinawa, field interview, 2026",
                      pt: "— Diretor Artístico, Teatro Nacional de Okinawa, entrevista de terreno, 2026",
                      ja: "— 国立劇場おきなわ 芸術監督、2026年現地インタビュー",
                      zh: "— 沖繩國立劇場藝術總監，2026年田野訪談",
                    })}
                  </footer>
                </blockquote>
                <blockquote className="border-l-2 border-sage/60 pl-4">
                  <p className="font-serif italic text-[0.95rem] leading-relaxed text-text/85">
                    {t({
                      ko: "“국가지정 문화제가 되었다면 막대한 예산을 투입해서 이게 이제 퇴색되지 않도록 사라지지 않도록 이제 현대화시켜야 하는데도 불구하고 아무것도 하지 않았습니다”",
                      en: "“Once it became a nationally designated cultural property, enormous budgets should have been invested to modernize it so it would not fade or disappear — and yet nothing was done.”",
                      pt: "«Uma vez tornado bem cultural com designação nacional, deviam ter sido investidos orçamentos enormes para o modernizar, para que não desbotasse nem desaparecesse — e, no entanto, nada foi feito.»",
                      ja: "「国指定になったのなら、莫大な予算を投じて、色あせないよう、消えないよう現代化すべきだったのに、何もされませんでした」",
                      zh: "「既然成了國家指定文化財，本應投入龐大預算使其現代化、不致褪色消失——然而什麼都沒有做。」",
                    })}
                  </p>
                  <footer className="text-xs text-text/50 mt-2">
                    {t({
                      ko: "— 시모야마 히사시 (연극인·ACO Okinawa), 1972년 국가지정 이후에 대해",
                      en: "— Hisashi Shimoyama (theatre director, ACO Okinawa), on the years after 1972",
                      pt: "— Hisashi Shimoyama (encenador, ACO Okinawa), sobre os anos após 1972",
                      ja: "— 下山久（演劇人・ACO沖縄）、1972年の国指定以降について",
                      zh: "— 下山久（劇場人・ACO沖繩），談1972年國家指定之後",
                    })}
                  </footer>
                </blockquote>
                <blockquote className="border-l-2 border-sage/60 pl-4">
                  <p className="font-serif italic text-[0.95rem] leading-relaxed text-text/85">
                    {t({
                      ko: "“마을 사람들이 관객이 되어야만 의미가 있는 것이기 때문에 — 국립극장이 대신할 수 없다”",
                      en: "“It has meaning only when the villagers themselves become the audience — the National Theatre cannot take their place.”",
                      pt: "«Só tem sentido quando os próprios aldeões se tornam o público — o Teatro Nacional não pode ocupar o seu lugar.»",
                      ja: "「村の人々が観客になってこそ意味があるものだから — 国立劇場が代わることはできない」",
                      zh: "「唯有村民成為觀眾才有意義——國立劇場無法取而代之。」",
                    })}
                  </p>
                  <footer className="text-xs text-text/50 mt-2">
                    {t({
                      ko: "— 오키나와 현장 인터뷰(보유 전사본 미확인 — 확인 중), 마을 후계자 단절 문제에 대해",
                      en: "— Okinawa field interview (not yet located in transcripts — being verified), on the loss of successors",
                      pt: "— Entrevista de terreno em Okinawa (ainda não localizada nas transcrições — em verificação), sobre a perda de sucessores",
                      ja: "— 沖縄現地インタビュー（書き起こし未確認）、村落の後継者断絶の問題について",
                      zh: "— 沖繩田野訪談（逐字稿未確認），談村落後繼者斷絕的問題",
                    })}
                  </footer>
                </blockquote>
                <blockquote className="border-l-2 border-sage/60 pl-4">
                  <p className="font-serif italic text-[0.95rem] leading-relaxed text-text/85">
                    {t({
                      ko: "“말만으로는 한계가 있다. 실제로 해서 보여주는 것, 몸을 써서 가르치는 것이 필요하다”",
                      en: "“Words alone have their limits. You must actually do it and show it — teach with the body.”",
                      pt: "«As palavras, por si sós, têm limites. É preciso fazê-lo de facto e mostrá-lo — ensinar com o corpo.»",
                      ja: "「言葉だけでは限界がある。実際にやって見せること、体を使って教えることが必要だ」",
                      zh: "「僅憑言語有其極限。必須親身示範，用身體去教。」",
                    })}
                  </p>
                  <footer className="text-xs text-text/50 mt-2">
                    {t({
                      ko: "— 오키나와 현장 인터뷰(보유 전사본 미확인 — 확인 중), 춤 수련 경험에 대해",
                      en: "— Okinawa field interview (not yet located in transcripts — being verified), on training in dance",
                      pt: "— Entrevista de terreno em Okinawa (ainda não localizada nas transcrições — em verificação), sobre o treino na dança",
                      ja: "— 沖縄現地インタビュー（書き起こし未確認）、踊りの修練経験について",
                      zh: "— 沖繩田野訪談（逐字稿未確認），談舞蹈修練經驗",
                    })}
                  </footer>
                </blockquote>
                <blockquote className="border-l-2 border-sage/60 pl-4">
                  <p className="font-serif italic text-[0.95rem] leading-relaxed text-text/85">
                    {t({
                      ko: "“이거는 개인의 힘, 민간의 힘 — 하지만 무한하지 않으니까 지나면 사라질 수도 있어요”",
                      en: "“This is the strength of individuals, of the private sphere — but it is not infinite, so in time it may disappear.”",
                      pt: "«Isto é a força dos indivíduos, da esfera privada — mas não é infinita, e por isso, com o tempo, pode desaparecer.»",
                      ja: "「これは個人の力、民間の力 — でも無限ではないから、いつか消えてしまうかもしれません」",
                      zh: "「這是個人的力量、民間的力量——但它並非無限，時日一過也可能消失。」",
                    })}
                  </p>
                  <footer className="text-xs text-text/50 mt-2">
                    {t({
                      ko: "— 시모야마 히사시 (연극인·ACO Okinawa)",
                      en: "— Hisashi Shimoyama (theatre director, ACO Okinawa)",
                      pt: "— Hisashi Shimoyama (encenador, ACO Okinawa)",
                      ja: "— 下山久（演劇人・ACO沖縄）",
                      zh: "— 下山久（劇場人・ACO沖繩）",
                    })}
                  </footer>
                </blockquote>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="bg-warm/40 rounded-2xl p-8 mb-8">
              <h2 className="text-earth font-medium mb-4">
                {t({ ko: "역사적 맥락", en: "Historical Context", pt: "Contexto Histórico", ja: "歴史的背景", zh: "歷史背景" })}
              </h2>
              <div className="space-y-3 text-sm text-text/70 font-light">
                <p>
                  <span className="text-earth font-medium">1429-1879</span> —{" "}
                  {t({
                    ko: "류큐 왕국 450년 독립. 나하를 수도로 한·중·일 3국과 무역, '만국의 가교'로 번성. 쿠미오도리는 중국 사신 접대용 궁중 무용극",
                    en: "450 years of Ryukyu Kingdom independence. Flourished as the 'bridge of nations,' trading with Korea, China, and Japan from the capital Naha. Kumiodori was a royal court dance-drama for receiving Chinese envoys.",
                    pt: "450 anos de independência do Reino de Ryukyu. Floresceu como a «ponte das nações», comerciando com a Coreia, a China e o Japão a partir da capital, Naha. O Kumiodori era um drama dançado de corte para a receção de enviados chineses.",
                    ja: "450年の琉球王国の独立。那覇を首都に韓・中・日3国と貿易し、「万国の架け橋」として繁栄。组踊は中国使節接待用の宮廷舞踊劇だった。",
                    zh: "琉球王國450年的獨立。以那霸為首都，與韓中日三國貿易，作為「萬國之橋」繁榮昌盛。組踊是招待中國使節的宮廷舞蹈劇。",
                  })}
                </p>
                <p>
                  <span className="text-earth font-medium">1879</span> —{" "}
                  {t({
                    ko: "메이지 정부의 '류큐 처분'. 군대를 보내 왕을 폐위, 오키나와현으로 강제 병합. 류큐어 사용 금지, 일본식 교육 강제",
                    en: "The Meiji government's 'Ryukyu Disposal.' Troops sent to depose the king; forcible annexation as Okinawa Prefecture. Ryukyuan language banned; Japanese-style education forced.",
                    pt: "A «Disposição de Ryukyu» (1879) do governo Meiji. Tropas enviadas para depor o rei; anexação forçada como Prefeitura de Okinawa. Língua ryukyuana proibida; educação ao estilo japonês imposta.",
                    ja: "明治政府による「琉球処分」。軍隊を送り王を廃位し、沖縄県として強制的に併合。琉球語の使用禁止、日本式教育の強制。",
                    zh: "明治政府的「琉球處分」。派遣軍隊廢黜國王，強制併入沖繩縣。禁止使用琉球語，強制推行日本式教育。",
                  })}
                </p>
                <p>
                  <span className="text-earth font-medium">1945</span> —{" "}
                  {t({
                    ko: "오키나와 전투. 태평양전쟁 유일의 본토 지상전. 주민 10만 명 이상 사망. 집단 자결 강요",
                    en: "The Battle of Okinawa. The only ground battle on Japanese soil in the Pacific War. Over 100,000 civilians killed. Forced mass suicide.",
                    pt: "A Batalha de Okinawa. A única batalha terrestre em solo japonês na Guerra do Pacífico. Mais de 100 000 civis mortos. Suicídios coletivos forçados.",
                    ja: "沖縄戦。太平洋戦争で唯一の本土地上戦。住民10万人以上が死亡。集団自決を強要された。",
                    zh: "沖繩戰役。太平洋戰爭中唯一的本土地面戰。超過10萬名居民死亡。被迫集體自決。",
                  })}
                </p>
                <p>
                  <span className="text-earth font-medium">1972</span> —{" "}
                  {t({
                    ko: "미군정 27년 후 일본 반환. 현재도 본토 면적 0.6%에 주일미군 기지 70%",
                    en: "Returned to Japan after 27 years of U.S. military administration. Still today, 70% of U.S. military bases in Japan occupy just 0.6% of Japan's land area.",
                    pt: "Devolvida ao Japão após 27 anos de administração militar norte-americana. Ainda hoje, 70% das bases militares dos EUA no Japão ocupam apenas 0,6% do território japonês.",
                    ja: "米軍統治27年後、日本に返還。現在も本土面積0.6%に在日米軍基地の70%が集中。",
                    zh: "美軍統治27年後歸還日本。至今，駐日美軍基地的70%仍集中在占日本本土面積0.6%的土地上。",
                  })}
                </p>
                <p>
                  <span className="text-earth font-medium">2009</span> —{" "}
                  {t({
                    ko: "UNESCO, 류큐어를 '소멸 위기 언어'로 지정. 60대 이상만 유창하게 구사",
                    en: "UNESCO designated the Ryukyuan language as 'endangered.' Only those in their 60s and older speak it fluently.",
                    pt: "A UNESCO classificou a língua ryukyuana como «em perigo». Só quem tem 60 anos ou mais a fala fluentemente.",
                    ja: "UNESCOが琉球語を「消滅危機言語」に指定。60代以上しか流暢に話せない。",
                    zh: "聯合國教科文組織將琉球語列為「瀕危語言」。只有60歲以上的人才能流利使用。",
                  })}
                </p>
                <p>
                  <span className="text-earth font-medium">2010</span> —{" "}
                  {t({
                    ko: "쿠미오도리(組踊) UNESCO 무형문화유산 대표목록 등재",
                    en: "Kumiodori (組踊) inscribed on UNESCO's Representative List of Intangible Cultural Heritage.",
                    pt: "O Kumiodori (組踊) foi inscrito na Lista Representativa do Património Cultural Imaterial da UNESCO.",
                    ja: "组踊（クミオドリ）がUNESCOの無形文化遺産代表一覧表に登録。",
                    zh: "組踊列入聯合國教科文組織非物質文化遺產代表作名錄。",
                  })}
                </p>
              </div>
            </div>
          </FadeIn>

          {/* 예술의 생존 */}
          <FadeIn delay={0.25}>
            <div className="bg-white rounded-2xl p-8 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8 mb-8">
              <h2 className="text-earth font-medium mb-4">
                {t({ ko: "예술의 생존", en: "Survival of the Arts", pt: "A Sobrevivência das Artes", ja: "芸術の生存", zh: "藝術的生存" })}
              </h2>
              <p className="text-xs text-text/40 mb-4">
                {t({
                  ko: "※ 아래 배경 서술은 문헌·현장 재확인 중인 일반 정보이며, 확정 서술이 아닙니다.",
                  en: "Background notes below are general information under verification — not settled statements.",
                  pt: "As notas de contexto abaixo são informação geral em verificação — não são afirmações definitivas.",
                  ja: "※ 以下の背景記述は文献・現地で再確認中の一般情報であり、確定した記述ではありません。",
                  zh: "※ 以下背景敘述為文獻與田野再確認中的一般資訊，並非定論。",
                })}
              </p>
              <div className="space-y-4 text-[0.95rem] leading-relaxed font-light text-text/85">
                <p>
                  <strong className="font-medium text-deep">{t({ ko: "에이사(エイサー)", en: "Eisa (エイサー)", pt: "Eisa (エイサー)", ja: "エイサー", zh: "艾薩舞（エイサー）" })}</strong>{" "}
                  —{" "}
                  {t({
                    ko: "오본 축제 때 추는 류큐 전통춤. 일본 정부가 금지하려 했지만 마을 사람들이 은밀하게 이어왔다. 지금은 오키나와 정체성의 상징.",
                    en: "the Ryukyuan traditional dance performed at the Obon festival. The Japanese government tried to ban it, but villagers passed it on in secret. Today it is a symbol of Okinawan identity.",
                    pt: "a dança tradicional ryukyuana executada no festival de Obon. O governo japonês tentou proibi-la, mas os aldeões transmitiram-na em segredo. Hoje é um símbolo da identidade de Okinawa.",
                    ja: "お盆に踊る琉球の伝統舞踊。日本政府が禁止しようとしたが、村人たちが密かに受け継いできた。今では沖縄のアイデンティティの象徴。",
                    zh: "盂蘭盆節跳的琉球傳統舞蹈。日本政府試圖禁止，但村民們秘密傳承下來。如今是沖繩認同的象徵。",
                  })}
                </p>
                <p>
                  <strong className="font-medium text-deep">{t({ ko: "삼선(三線)", en: "Sanshin (三線)", pt: "Sanshin (三線)", ja: "三線", zh: "三線" })}</strong>{" "}
                  —{" "}
                  {t({
                    ko: "뱀가죽으로 만든 3현 악기. 일제 시기 탄압받았지만 노인들이 집에서 연주했다. 지금은 오키나와 모든 학교에서 가르친다.",
                    en: "a three-stringed instrument made of snakeskin. Suppressed during the Japanese colonial period, but elders continued to play it at home. Today it is taught in every school in Okinawa.",
                    pt: "um instrumento de três cordas feito de pele de cobra. Reprimido durante o período colonial japonês, mas os mais velhos continuaram a tocá-lo em casa. Hoje é ensinado em todas as escolas de Okinawa.",
                    ja: "ヘビの皮で作った3弦楽器。日本統治時代に弾圧されたが、老人たちが家で弾き続けた。今では沖縄のすべての学校で教えられている。",
                    zh: "用蛇皮製成的三弦樂器。日治時期遭受壓制，但老人們在家中繼續演奏。如今在沖繩所有學校都有教授。",
                  })}
                </p>
                <p>
                  <strong className="font-medium text-deep">{t({ ko: "쿠미오도리(組踊)", en: "Kumiodori (組踊)", pt: "Kumiodori (組踊)", ja: "组踊（クミオドリ）", zh: "組踊" })}</strong>{" "}
                  —{" "}
                  {t({
                    ko: "18세기 류큐 왕조의 궁중 무용극으로 태어났다. 왕조가 해체되자 궁중 예인들은 민간으로 흩어져 무대를 이어왔고 — 궁중의 예술은 류큐의 문화가 되었다. 2010년 UNESCO 등재는 그 생존의 결과이지 시작이 아니다.",
                    en: "born as the court dance-drama of the 18th-century Ryukyu dynasty. When the dynasty dissolved, court performers scattered into civilian life and kept the stage alive — a court art became the culture of Ryukyu. Its 2010 UNESCO inscription is the result of that survival, not its beginning.",
                    pt: "nascido como drama dançado de corte da dinastia de Ryukyu do século XVIII. Quando a dinastia se dissolveu, os intérpretes da corte dispersaram-se pela vida civil e mantiveram o palco vivo — uma arte de corte tornou-se a cultura de Ryukyu. A sua inscrição na UNESCO em 2010 é o resultado dessa sobrevivência, não o seu começo.",
                    ja: "18世紀琉球王朝の宮廷舞踊劇として生まれた。王朝が解体されると宮廷の芸能者たちは民間に散り、舞台をつないできた — 宮廷の芸術は琉球の文化になった。2010年のUNESCO登録はその生存の結果であって、始まりではない。",
                    zh: "誕生於18世紀琉球王朝的宮廷舞蹈劇。王朝解體後，宮廷藝人散入民間、延續舞台——宮廷的藝術成為琉球的文化。2010年列入聯合國教科文組織名錄，是這場生存的結果，而非起點。",
                  })}
                </p>
                <p className="text-text/60">
                  {t({
                    ko: "하지만 관광 산업화가 진행되고 있다. 에이사는 호텔 쇼가 되고, 삼선은 기념품 가게에서 팔린다. 류큐어가 사라지면, 류큐 예능의 '감각'은 어떻게 되는가.",
                    en: "But touristification is advancing. Eisa has become a hotel show; sanshin is sold in souvenir shops. If the Ryukyuan language disappears, what becomes of the 'senses' of Ryukyuan performing arts?",
                    pt: "Mas a turistificação avança. O Eisa tornou-se um espetáculo de hotel; o sanshin vende-se em lojas de recordações. Se a língua ryukyuana desaparecer, o que será dos «sentidos» das artes performativas ryukyuanas?",
                    ja: "しかし観光産業化が進んでいる。エイサーはホテルのショーになり、三線はお土産屋で売られる。琉球語が消えれば、琉球芸能の「感覚」はどうなるのか。",
                    zh: "但觀光產業化正在推進。艾薩成了飯店表演，三線在紀念品店裡販售。如果琉球語消失，琉球藝能的「感覺」將何去何從？",
                  })}
                </p>
              </div>
            </div>
          </FadeIn>

          {/* UNESCO Dive 시각화 */}
          <FadeIn delay={0.3}>
            <div className="mb-8">
              <UnescoDive
                elementId="00405"
                title="Kumiodori, traditional Okinawan musical theatre (2010)"
                url="https://ich.unesco.org/en/RL/kumiodori-traditional-okinawan-musical-theatre-00405"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="bg-white rounded-2xl p-8 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8">
              <h2 className="text-earth font-medium mb-4">
                {t({ ko: "열린 질문", en: "Open Questions", pt: "Questões em Aberto", ja: "開かれた問い", zh: "開放性問題" })}
              </h2>
              <ul className="space-y-3 text-sm text-text/70 font-light">
                <li className="border-l-2 border-accent/40 pl-4">
                  {t({
                    ko: "오키나와 전투(1945) 이후 전통 예술은 어떻게 재건되었는가?",
                    en: "How were traditional arts rebuilt after the Battle of Okinawa (1945)?",
                    pt: "Como foram reconstruídas as artes tradicionais depois da Batalha de Okinawa (1945)?",
                    ja: "沖縄戦（1945年）以後、伝統芸能はどのように再建されたのか？",
                    zh: "沖繩戰役（1945）之後，傳統藝能如何重建？",
                  })}
                </li>
                <li className="border-l-2 border-accent/40 pl-4">
                  {t({
                    ko: "류큐 정체성과 일본 국민 정체성 사이에서 쿠미오도리는 어떤 위치를 점하는가?",
                    en: "What position does Kumiodori occupy between Ryukyuan identity and Japanese national identity?",
                    pt: "Que posição ocupa o Kumiodori entre a identidade ryukyuana e a identidade nacional japonesa?",
                    ja: "琉球のアイデンティティと日本国民のアイデンティティの間で、组踊はどのような位置を占めるのか？",
                    zh: "在琉球認同與日本國民認同之間，組踊占據什麼樣的位置？",
                  })}
                </li>
                <li className="border-l-2 border-accent/40 pl-4">
                  {t({
                    ko: "정부 지원 외에, 공동체가 스스로 전통을 유지해 온 방식은 무엇인가?",
                    en: "Beyond government support, how has the community sustained its traditions on its own?",
                    pt: "Para além do apoio governamental, como tem a comunidade sustentado por si própria as suas tradições?",
                    ja: "政府の支援以外に、共同体が自ら伝統を維持してきた方法は何か？",
                    zh: "在政府支援之外，社群靠什麼方式自行維繫傳統？",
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
              {t({ ko: "← 전체 사례 보기", en: "← All Cases", pt: "← Todos os Casos", ja: "← すべての事例", zh: "← 所有案例" })}
            </Link>
          </FadeIn>
        </section>
              <SupportCTA />
      </main>
      <Footer />
    </>
  );
}
