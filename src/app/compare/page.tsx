"use client";

// /compare — 세 사례를 같은 기준(지층)으로 나란히 보는 페이지.
// 원칙: 본문 문장은 모두 기존 페이지(/research, /poster, /cases/*, ExploreMap)에 이미 있는
//       5개 국어 문장을 그대로 가져왔다. 새로 쓴 것은 층 이름·연도 라벨 같은 UI 문구뿐이다.

import type { ReactNode } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Strata from "@/components/Strata";
import { useT } from "@/lib/i18n";

type M = { ko: string; en: string; pt: string; ja: string; zh: string };

type Year = { y: string; label: M };

type Site = {
  key: "jeju" | "okinawa" | "taiwan";
  href: string;
  tag: string;
  sub: string;
  title: M;
  short: M;
  role: M;
  position: M;
  years: Year[];
  voice: { text: M; by: M; kind: "quote" | "observation" };
  question: M;
  field: M;
};

// ── 연도 라벨 (UI 문구, 사실은 기존 페이지 기준) ─────────────────────────────
const L = {
  designation: { ko: "국가 지정", en: "National designation", pt: "Designação nacional", ja: "国指定", zh: "國家指定" },
  unesco: { ko: "UNESCO 등재", en: "UNESCO inscription", pt: "Inscrição na UNESCO", ja: "ユネスコ登録", zh: "UNESCO列名" },
  disposal: { ko: "류큐 처분", en: "Ryukyu Disposal", pt: "Disposição de Ryukyu", ja: "琉球処分", zh: "琉球處分" },
  battle: { ko: "오키나와 전투", en: "Battle of Okinawa", pt: "Batalha de Okinawa", ja: "沖縄戦", zh: "沖繩戰役" },
  reversion: { ko: "일본 반환 · 구미오도리 국가 지정", en: "Reversion to Japan · Kumiodori designated", pt: "Devolução ao Japão · Kumiodori designado", ja: "日本復帰・組踊の国指定", zh: "歸還日本・組踊獲國家指定" },
  colonial: { ko: "일본 식민 통치", en: "Japanese colonial rule", pt: "Domínio colonial japonês", ja: "日本植民地統治", zh: "日本殖民統治" },
  rights: { ko: "원주민 권리 촉진 협회 설립", en: "Indigenous Rights Promotion Association founded", pt: "Fundação da Associação para a Promoção dos Direitos dos Indígenas", ja: "先住民権利促進協会設立", zh: "原住民族權利促進會成立" },
  recognition: { ko: "'원주민' 법적 인정", en: "Legal recognition of 'indigenous peoples'", pt: "Reconhecimento legal dos «povos indígenas»", ja: "「先住民」の法的認定", zh: "「原住民」獲法律認定" },
  outside: { ko: "UNESCO 미가입", en: "Outside UNESCO", pt: "Fora da UNESCO", ja: "UNESCO未加盟", zh: "非UNESCO成員" },
} satisfies Record<string, M>;

const sites: Site[] = [
  {
    key: "jeju",
    href: "/cases/jeju",
    tag: "Jeju, Korea",
    short: { ko: "제주", en: "Jeju", pt: "Jeju", ja: "済州", zh: "濟州" },
    sub: "Chilmeoridang Yeongdeung-gut",
    title: { ko: "제주 — 칠머리당 영등굿", en: "Jeju — Chilmeoridang Yeongdeunggut", pt: "Jeju — Chilmeoridang Yeongdeunggut", ja: "済州 — チルメオリダン・ヨンドゥングッ", zh: "濟州——七梅里堂靈登祭" },
    role: { ko: "1차 심층 사례", en: "Primary In-depth Case", pt: "Caso Principal em Profundidade", ja: "第1次深層事例", zh: "主要深度案例" },
    position: {
      ko: "UNESCO 2009 등재. 정착형 생존. 제도화 전/후 비교 — 섬이라는 지형이 무엇을 지켰는지는 열린 질문.",
      en: "UNESCO 2009. Sedentary survival. Comparison before/after institutionalization — what the island's geography protected remains an open question.",
      pt: "UNESCO 2009. Sobrevivência sedentária. Comparação antes/depois da institucionalização — o que a geografia da ilha protegeu permanece uma questão em aberto.",
      ja: "UNESCO2009年登録。定着型生存。制度化前後の比較 — 島という地形が何を守ったのかは開かれた問い。",
      zh: "UNESCO 2009年登錄。定居型生存。制度化前後比較——島嶼地形守住了什麼仍是開放問題。",
    },
    years: [
      { y: "1980", label: L.designation },
      { y: "2009", label: L.unesco },
    ],
    voice: {
      kind: "quote",
      text: {
        ko: "“이게 딱 지정돼 버리니까 그거 위주로만 돌아가야 될 수밖에 없는 면도 있죠”",
        en: "“Once it was designated, there was no choice but for everything to revolve around that alone.”",
        pt: "«Uma vez designado, não houve outro remédio senão tudo passar a girar apenas em torno disso.»",
        ja: "「指定されてしまうと、それ中心にしか回らなくなる面もあるんですよ」",
        zh: "「一旦被指定，就不得不只圍繞著它運轉了。」",
      },
      by: {
        ko: "— 칠머리당 영등굿 보존회장, 2026년 현장 인터뷰",
        en: "— Head of the Chilmeoridang Yeongdeunggut Preservation Society, field interview, 2026",
        pt: "— Presidente da Sociedade de Preservação do Chilmeoridang Yeongdeunggut, entrevista de terreno, 2026",
        ja: "— チルメオリダン・ヨンドゥングッ保存会長、2026年現地インタビュー",
        zh: "— 七梅里堂靈登祭保存會會長，2026年田野訪談",
      },
    },
    question: {
      ko: "공식 제도 밖에서도 전승이 이루어지고 있는가?",
      en: "Is transmission also taking place outside formal institutions?",
      pt: "A transmissão também está a acontecer fora das instituições formais?",
      ja: "公式の制度の外でも伝承は行われているのか？",
      zh: "在官方制度之外，傳承是否仍在進行？",
    },
    field: { ko: "1차 답사 완료 · 2026.03.31 — 04.02", en: "Field Visit Completed · 2026.03.31 — 04.02", pt: "Visita de campo concluída · 2026.03.31 — 04.02", ja: "現地調査完了 · 2026.03.31 — 04.02", zh: "田野調查完成 · 2026.03.31 — 04.02" },
  },
  {
    key: "okinawa",
    href: "/cases/okinawa",
    tag: "Okinawa, Japan",
    short: { ko: "오키나와", en: "Okinawa", pt: "Okinawa", ja: "沖縄", zh: "沖繩" },
    sub: "琉球 Ryukyu · Kumiodori",
    title: { ko: "오키나와 — 국가지정, 그 이후", en: "Okinawa — After National Designation", pt: "Okinawa — Depois da Designação Nacional", ja: "沖縄 — 国指定、その後", zh: "沖繩——國家指定之後" },
    role: { ko: "비교 사례", en: "Comparative Case", pt: "Caso Comparativo", ja: "比較事例", zh: "比較案例" },
    position: {
      ko: "UNESCO 2010 등재. 류큐 처분·왕국 해체(1879) 이후 재조직. 계보·사제 관계 중심의 전승 (현장 인터뷰 기반).",
      en: "UNESCO 2010. Reorganized after the abolition of the Ryukyu Kingdom (1879). Transmission through lineages and master–disciple ties (based on field interviews).",
      pt: "UNESCO 2010. Reorganização após a abolição do Reino de Ryukyu (1879). Transmissão através de linhagens e de laços mestre–discípulo (com base em entrevistas de terreno).",
      ja: "UNESCO2010年。琉球処分・王国解体（1879年）以後の再組織。系譜と師弟関係を中心とする伝承（現地インタビューに基づく）。",
      zh: "UNESCO 2010年。琉球處分・王國解體（1879）後的重組。以系譜與師徒關係為中心的傳承（基於田野訪談）。",
    },
    years: [
      { y: "1879", label: L.disposal },
      { y: "1945", label: L.battle },
      { y: "1972", label: L.reversion },
      { y: "2010", label: L.unesco },
    ],
    voice: {
      kind: "quote",
      text: {
        ko: "“전쟁 직후 전통을 지켜낸 것은 관객이었습니다”",
        en: "“In the immediate aftermath of the war, it was the audience who protected the tradition.”",
        pt: "«No rescaldo imediato da guerra, foi o público quem protegeu a tradição.»",
        ja: "「戦争直後、伝統を守り抜いたのは観客でした」",
        zh: "「戰後初期，守住傳統的是觀眾。」",
      },
      by: {
        ko: "— 国立劇場おきなわ 예술감독, 2026년 현장 인터뷰",
        en: "— Artistic Director, National Theatre Okinawa, field interview, 2026",
        pt: "— Diretor Artístico, Teatro Nacional de Okinawa, entrevista de terreno, 2026",
        ja: "— 国立劇場おきなわ 芸術監督、2026年現地インタビュー",
        zh: "— 沖繩國立劇場藝術總監，2026年田野訪談",
      },
    },
    question: {
      ko: "정부 지원 외에, 공동체가 스스로 전통을 유지해 온 방식은 무엇인가?",
      en: "Beyond government support, how has the community sustained its traditions on its own?",
      pt: "Para além do apoio governamental, como tem a comunidade sustentado por si própria as suas tradições?",
      ja: "政府の支援以外に、共同体が自ら伝統を維持してきた方法は何か？",
      zh: "在政府支援之外，社群靠什麼方式自行維繫傳統？",
    },
    field: { ko: "답사 완료 (2026.05–06)", en: "Field Visit Completed (May–June 2026)", pt: "Visita de campo concluída (maio–junho de 2026)", ja: "現地調査完了（2026年5〜6月）", zh: "田野調查完成（2026年5–6月）" },
  },
  {
    key: "taiwan",
    href: "/cases/taiwan",
    tag: "Taiwan",
    short: { ko: "대만", en: "Taiwan", pt: "Taiwan", ja: "台湾", zh: "台灣" },
    sub: "台灣 · Bunun Ritual",
    title: { ko: "대만 — 등재되지 않은 전통", en: "Taiwan — Traditions Outside the List", pt: "Taiwan — Tradições Fora da Lista", ja: "台湾 — 登録されない伝統", zh: "台灣——未被列名的傳統" },
    role: { ko: "비교 사례 — UNESCO 밖", en: "Comparative Case — Outside UNESCO", pt: "Caso Comparativo — Fora da UNESCO", ja: "比較事例 — UNESCO外", zh: "比較案例——UNESCO之外" },
    position: {
      ko: "UNESCO 미가입. 식민화·강제이주 속에서 등재 없이 살아남는 의례 — 이 비교의 고유한 축.",
      en: "Not a UNESCO member. Reconstructing rituals as tourism and performance amid colonization and forced relocation. Our unique contribution.",
      pt: "Não é membro da UNESCO. Reconstrução dos rituais como turismo e espetáculo em plena colonização e deslocação forçada. O nosso contributo singular.",
      ja: "UNESCO未加盟。植民地化・強制移住の中で儀礼を観光/公演として再構成しながら生存。私たちだけの貢献。",
      zh: "非UNESCO成員。在殖民化、強制遷移中將儀式重構為觀光/演出而生存。我們獨有的貢獻。",
    },
    years: [
      { y: "1895–1945", label: L.colonial },
      { y: "1984", label: L.rights },
      { y: "1994", label: L.recognition },
      { y: "—", label: L.outside },
    ],
    voice: {
      kind: "observation",
      text: {
        ko: "부눈족의 한 공동체는 정부 지원을 거부하고 교회 펀딩으로 독립 운영을 선택했다. 일상과 예술과 교육과 일이 분리되지 않는 통합 공동체로, 법적 제한이 아닌 도덕적·윤리적 제한이 작동한다.",
        en: "One Bunun community declined government support, choosing independent operation through church funding. It is an integrated community where daily life, art, education, and work are not separated — governed by moral and ethical constraints rather than legal ones.",
        pt: "Uma comunidade Bunun recusou o apoio governamental, optando por um funcionamento independente através de financiamento da igreja. É uma comunidade integrada onde a vida quotidiana, a arte, a educação e o trabalho não estão separados — regida por limites morais e éticos, e não legais.",
        ja: "あるブヌン族の共同体は政府支援を拒み、教会の資金による独立運営を選んだ。日常と芸術と教育と仕事が分離されない統合的共同体であり、法的制限ではなく道徳的・倫理的制限が働いている。",
        zh: "一個布農族社群拒絕政府支援，選擇以教會資助獨立運營。這是一個日常、藝術、教育與工作不相分離的整合社群，其運作依循道德倫理約束而非法律限制。",
      },
      by: { ko: "현장 관찰", en: "Field Observations", pt: "Observações de Terreno", ja: "現地観察", zh: "田野觀察" },
    },
    question: {
      ko: "UNESCO 등재가 불가능한 상황에서 대만 원주민 문화의 국제적 가시성은 어떻게 확보되는가?",
      en: "How can the international visibility of Taiwan's indigenous cultures be secured when UNESCO inscription is not an option?",
      pt: "Como assegurar a visibilidade internacional das culturas indígenas de Taiwan quando a inscrição na UNESCO não é uma opção?",
      ja: "UNESCO登録が不可能な状況で、台湾先住民文化の国際的可視性はどのように確保されるか？",
      zh: "在UNESCO列名不可能的情況下，台灣原住民文化的國際能見度如何得到保障？",
    },
    field: { ko: "답사 완료 (2026)", en: "Field Visit Completed (2026)", pt: "Visita de campo concluída (2026)", ja: "現地調査完了（2026年）", zh: "田野調查完成（2026年）" },
  },
];

// ── 층(layer) 이름 — UI 문구 ─────────────────────────────────────────────
const layerNames = {
  position: { ko: "비교 속의 자리", en: "Place in the comparison", pt: "Lugar na comparação", ja: "比較の中の位置", zh: "比較中的位置" },
  years: { ko: "연도로 본 지층", en: "Strata in years", pt: "Estratos em anos", ja: "年で見る地層", zh: "以年份看地層" },
  voice: { ko: "현장의 목소리", en: "Voices from the Field", pt: "Vozes do Terreno", ja: "現場の声", zh: "田野之聲" },
  question: { ko: "열린 질문", en: "Open Questions", pt: "Questões em Aberto", ja: "開かれた問い", zh: "開放性問題" },
  field: { ko: "현장 답사 기록", en: "Fieldwork Record", pt: "Registo do Trabalho de Campo", ja: "現地調査記録", zh: "田野調查記錄" },
} satisfies Record<string, M>;

// 포스터 잠정 관찰 01 — 세 사례를 가로지르는 한 문장 (/poster 원문 그대로)
const acrossReading: M = {
  ko: "제도는 전통의 생존 조건이었지만, 생존을 결정한 것은 공동체의 대응 방식이었다. 제주 칠머리당 영등굿은 지정 후 위상과 제약이 함께 왔고, 오키나와 쿠미오도리는 지정 이후 국가 지원이 거의 없는 채 민간 계보가 무대를 이어왔으며, 대만 부눈 공동체는 자율성을 위해 정부(원주민위원회) 지원을 거부하고 교회 펀딩의 독립 운영을 선택했다.",
  en: "Institutions were a condition of survival — but what determined survival was how each community responded. In Jeju, designation brought status and constraint together; in Okinawa, interviewees described post-designation support as limited — private lineages kept the stage alive; the Bunun community examined in this study declined government support (the Council of Indigenous Peoples) to keep its autonomy and chose independent operation through church funding.",
  pt: "As instituições foram uma condição de sobrevivência — mas o que determinou a sobrevivência foi o modo como cada comunidade respondeu. Em Jeju, a designação trouxe, em simultâneo, estatuto e constrangimento; em Okinawa, os entrevistados descreveram o apoio pós-designação como limitado — foram as linhagens privadas que mantiveram o palco vivo; a comunidade bunun analisada neste estudo recusou o apoio governamental (do Conselho dos Povos Indígenas) para preservar a sua autonomia e optou por um funcionamento independente financiado pela igreja.",
  ja: "制度は伝統の生存条件だったが、生存を決めたのは共同体の対応方式だった。済州は指定後に地位と制約が共に訪れ、沖縄は指定後ほぼ国家支援のないまま民間の系譜が舞台をつなぎ、台湾ブヌン共同体は自律性のため政府（原住民族委員会）支援を拒み、教会ファンディングの独立運営を選んだ。",
  zh: "制度是傳統生存的條件，但決定生存的是社群的應對方式。濟州在指定後地位與限制並至；沖繩在指定後幾乎沒有國家支援，由民間系譜延續舞台；台灣布農社群為自主性而拒絕政府（原住民族委員會）資助，選擇透過教會資金獨立運營。",
};

function LayerLabel({ n, name }: { n: string; name: string }) {
  return (
    <div className="md:pt-1">
      <p className="font-serif italic text-accent text-sm leading-none tabular">{n}</p>
      <h2 className="mt-2 text-[0.8rem] uppercase tracking-[0.14em] text-earth font-medium leading-snug">
        {name}
      </h2>
    </div>
  );
}

// 한 층 = 왼쪽 라벨 + 세 섬 칸. 모바일에서는 섬 이름을 칸마다 붙여 세로로 쌓는다.
function Layer({
  n,
  name,
  tone,
  render,
}: {
  n: string;
  name: string;
  tone: "cream" | "warm";
  render: (s: Site) => ReactNode;
}) {
  return (
    <section
      className={`border-t border-earth/15 ${tone === "warm" ? "bg-warm/35" : ""}`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-9 md:py-11 grid gap-6 md:grid-cols-[10rem_1fr_1fr_1fr] md:gap-8">
        <LayerLabel n={n} name={name} />
        {sites.map((s) => (
          <div key={s.key} className="min-w-0">
            <p className="md:hidden text-[0.7rem] uppercase tracking-[0.14em] text-sage mb-1.5">
              {s.tag}
            </p>
            {render(s)}
          </div>
        ))}
      </div>
    </section>
  );
}

export default function ComparePage() {
  const t = useT();

  return (
    <>
      <Header />
      <main className="pt-14">
        {/* 도입 */}
        <section className="relative overflow-hidden">
          <Strata className="absolute inset-x-0 bottom-0 w-full h-40 md:h-52" />
          <div className="relative max-w-6xl mx-auto px-5 sm:px-6 pt-16 md:pt-24 pb-24 md:pb-32">
            <p className="text-[0.72rem] uppercase tracking-[0.18em] text-sage mb-5">
              {t({ ko: "사례 연구", en: "Case Studies", pt: "Estudos de Caso", ja: "事例研究", zh: "案例研究" })}
              <span className="mx-2 text-earth/30">/</span>
              {t({ ko: "비교 구조", en: "Comparative Structure", pt: "Estrutura Comparativa", ja: "比較構造", zh: "比較結構" })}
            </p>
            <h1 className="font-serif text-deep font-normal tracking-tight leading-[1.05] text-[clamp(2.4rem,7vw,4.6rem)]">
              {t({ ko: "세 개의 섬", en: "Three Islands", pt: "Três Ilhas", ja: "三つの島", zh: "三座島嶼" })}
            </h1>
            <p className="mt-5 max-w-xl text-[1.05rem] md:text-lg font-light text-text/75 leading-relaxed">
              {t({
                ko: "제주·오키나와·대만 — 같은 압력, 세 가지 다른 생존. 현장의 목소리와 함께",
                en: "Jeju, Okinawa, Taiwan — the same pressure, three different survivals, with voices from the field.",
                pt: "Jeju, Okinawa, Taiwan — a mesma pressão, três sobrevivências diferentes, com vozes do terreno.",
                ja: "済州・沖縄・台湾 — 同じ圧力、三つの異なる生存。現場の声とともに。",
                zh: "濟州、沖繩、台灣——相同的壓力，三種不同的生存，附田野之聲。",
              })}
            </p>

            {/* 공통 질문 */}
            <div className="mt-12 md:mt-16 max-w-3xl border-l-2 border-accent pl-5 md:pl-7">
              <p className="text-[0.72rem] uppercase tracking-[0.18em] text-earth mb-3">
                {t({ ko: "핵심 연구 질문", en: "Research Question", pt: "Questão de Investigação Central", ja: "核心的な研究の問い", zh: "核心研究問題" })}
              </p>
              <p className="font-serif text-deep text-[1.15rem] md:text-[1.35rem] leading-[1.55]">
                {t({
                  ko: "무형유산 공동체는 근대화, 식민 통치, 국가 제도, 문화유산 체계, 관광, 세대 변화 속에서 몸의 지식과 감각의 기억을 어떻게 다시 조직하며 살아남아 왔는가?",
                  en: "How have intangible cultural heritage communities survived — reorganizing bodily knowledge and sensory memory — through modernization, colonial rule, state institutions, heritage regimes, tourism, and generational change?",
                  pt: "Como sobreviveram as comunidades de património cultural imaterial — reorganizando o conhecimento corporal e a memória sensorial — através da modernização, do domínio colonial, das instituições estatais, dos regimes patrimoniais, do turismo e da mudança geracional?",
                  ja: "無形遺産の共同体は、近代化・植民地支配・国家制度・文化遺産体系・観光・世代交代の中で、体の知識と感覚の記憶をいかに再組織しながら生き延びてきたのか？",
                  zh: "無形遺產社群如何在現代化、殖民統治、國家制度、文化遺產體系、觀光與世代變遷之中，重新組織身體的知識與感官的記憶而倖存至今？",
                })}
              </p>
            </div>
          </div>
        </section>

        {/* 섬 머리글 — 데스크톱에서 스크롤해도 붙어 있음 */}
        <div className="hidden md:block sticky top-14 z-20 bg-cream/95 backdrop-blur-sm border-y border-earth/20">
          <div className="max-w-6xl mx-auto px-6 py-4 grid grid-cols-[10rem_1fr_1fr_1fr] gap-8 items-end">
            <p className="text-[0.7rem] uppercase tracking-[0.16em] text-text/40">
              {t({ ko: "층", en: "Layer", pt: "Camada", ja: "層", zh: "層" })}
            </p>
            {sites.map((s) => (
              <Link key={s.key} href={s.href} className="group min-w-0">
                <p className="text-[0.7rem] uppercase tracking-[0.16em] text-sage">{s.tag}</p>
                <p className="font-serif text-deep text-lg leading-tight group-hover:text-earth transition-colors">
                  {t(s.short)}
                  <span className="text-accent ml-1.5 inline-block transition-transform group-hover:translate-x-0.5">→</span>
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* 00 — 사례 이름 (모바일/데스크톱 공통) */}
        <Layer
          n="00"
          name={t({ ko: "사례", en: "Case", pt: "Caso", ja: "事例", zh: "案例" })}
          tone="cream"
          render={(s) => (
            <div>
              <p className="text-[0.7rem] uppercase tracking-[0.14em] text-accent mb-2">{t(s.role)}</p>
              <h3 className="text-deep font-medium leading-snug">{t(s.title)}</h3>
              <p className="font-serif italic text-earth text-sm mt-1">{s.sub}</p>
            </div>
          )}
        />

        <Layer
          n="01"
          name={t(layerNames.position)}
          tone="warm"
          render={(s) => (
            <p className="text-[0.95rem] font-light leading-relaxed text-text/85">{t(s.position)}</p>
          )}
        />

        <Layer
          n="02"
          name={t(layerNames.years)}
          tone="cream"
          render={(s) => (
            <ol className="relative border-l border-earth/25 pl-4 space-y-3">
              {s.years.map((yr) => (
                <li key={yr.y} className="relative">
                  <span
                    aria-hidden
                    className={`absolute -left-[1.3rem] top-[0.55rem] w-[7px] h-[7px] rounded-full ${
                      yr.y === "—" ? "border border-accent bg-cream" : "bg-accent"
                    }`}
                  />
                  <p className="font-serif text-deep text-[1.05rem] leading-none tabular">{yr.y}</p>
                  <p className="text-[0.85rem] font-light text-text/70 leading-snug mt-1">{t(yr.label)}</p>
                </li>
              ))}
            </ol>
          )}
        />

        {/* 가로지르는 읽기 — 포스터 잠정 관찰 01 */}
        <section className="bg-deep text-cream">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 py-12 md:py-16 grid gap-6 md:grid-cols-[10rem_1fr] md:gap-8">
            <div>
              <p className="font-serif italic text-accent text-sm leading-none">↔</p>
              <p className="mt-2 text-[0.8rem] uppercase tracking-[0.14em] text-cream/60 font-medium leading-snug">
                {t({ ko: "잠정 관찰", en: "Tentative Observations", pt: "Observações Provisórias", ja: "暫定的観察", zh: "暫定觀察" })} 01
              </p>
            </div>
            <div className="max-w-3xl">
              <p className="font-serif text-[1.1rem] md:text-[1.25rem] leading-[1.7] text-cream/90">
                {t(acrossReading)}
              </p>
              <Link
                href="/poster"
                className="inline-block mt-6 text-sm text-accent border-b border-accent/40 hover:border-accent transition-colors"
              >
                {t({ ko: "ISTR 발표", en: "ISTR Presentation", pt: "Apresentação ISTR", ja: "ISTR発表", zh: "ISTR發表" })} →
              </Link>
            </div>
          </div>
        </section>

        <Layer
          n="03"
          name={t(layerNames.voice)}
          tone="cream"
          render={(s) => (
            <figure>
              <blockquote
                className={
                  s.voice.kind === "quote"
                    ? "font-serif italic text-deep text-[1.02rem] leading-relaxed"
                    : "text-[0.95rem] font-light text-text/85 leading-relaxed"
                }
              >
                {t(s.voice.text)}
              </blockquote>
              <figcaption className="text-xs text-text/50 mt-3 leading-snug">{t(s.voice.by)}</figcaption>
            </figure>
          )}
        />

        <Layer
          n="04"
          name={t(layerNames.question)}
          tone="warm"
          render={(s) => (
            <p className="text-[0.98rem] text-deep leading-relaxed">
              <span aria-hidden className="font-serif text-accent mr-1.5">?</span>
              {t(s.question)}
            </p>
          )}
        />

        <Layer
          n="05"
          name={t(layerNames.field)}
          tone="cream"
          render={(s) => (
            <div>
              <p className="text-[0.9rem] text-text/75 tabular">{t(s.field)}</p>
              <Link
                href={s.href}
                className="inline-block mt-4 text-sm text-earth border-b border-dotted border-earth/40 hover:border-earth transition-colors"
              >
                {t(s.short)} →
              </Link>
            </div>
          )}
        />

        {/* 맺음 — 잠정성 고지 + 다음 길 */}
        <section className="border-t border-earth/15">
          <div className="max-w-6xl mx-auto px-5 sm:px-6 py-14 md:py-20 grid gap-10 md:grid-cols-[10rem_1fr] md:gap-8">
            <div />
            <div className="max-w-3xl">
              <p className="text-xs text-text/45 leading-relaxed">
                {t({
                  ko: "이 페이지의 내용은 발표 포스터와 연동됩니다. 인용과 관찰은 잠정본이며, 인터뷰 전사본의 참여자 검증(member checking) 완료 후 갱신됩니다.",
                  en: "This page mirrors the conference poster. Quotations and observations are provisional and will be updated once member checking of the interview transcripts is complete.",
                  pt: "Esta página reflete o póster da conferência. As citações e observações são provisórias e serão atualizadas após a conclusão da verificação pelos participantes (member checking) das transcrições das entrevistas.",
                  ja: "このページの内容は発表ポスターと連動しています。引用と観察は暫定版であり、インタビュー書き起こしのメンバーチェッキング完了後に更新されます。",
                  zh: "本頁內容與發表海報連動。引文與觀察為暫定版本，訪談逐字稿的參與者檢核（member checking）完成後將更新。",
                })}
              </p>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
                <Link href="/research" className="text-earth border-b border-dotted border-earth/40 hover:border-earth transition-colors">
                  {t({ ko: "이론과 제도", en: "Theory & Institutions", pt: "Teoria e Instituições", ja: "理論と制度", zh: "理論與制度" })} →
                </Link>
                <Link href="/fieldwork" className="text-earth border-b border-dotted border-earth/40 hover:border-earth transition-colors">
                  {t({ ko: "현장 기록", en: "Fieldwork Records", pt: "Registos de Terreno", ja: "現地記録", zh: "田野記錄" })} →
                </Link>
                <Link href="/join" className="text-earth border-b border-dotted border-earth/40 hover:border-earth transition-colors">
                  {t({ ko: "함께하기", en: "Join Us", pt: "Junte-se a Nós", ja: "参加する", zh: "加入我們" })} →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
