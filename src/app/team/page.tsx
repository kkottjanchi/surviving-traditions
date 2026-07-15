"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import { useT } from "@/lib/i18n";

type Member = {
  initial: string;
  name: string;
  role: string;
  affiliation: string;
  description: string;
};

function MemberCard({ member }: { member: Member }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-full bg-warm flex-shrink-0 flex items-center justify-center text-lg text-earth">
          {member.initial}
        </div>
        <div>
          <h3 className="text-deep font-medium text-sm">{member.name}</h3>
          <p className="text-xs text-earth">{member.role}</p>
          {member.affiliation && (
            <p className="text-xs text-text/40 mt-0.5">
              {member.affiliation}
            </p>
          )}
          <p className="text-sm text-text/60 font-light mt-2 leading-relaxed">
            {member.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function TeamPage() {
  const t = useT();

  const fieldTeam: Member[] = [
    {
      initial: "S",
      name: "최샘이 SEMI CHOI",
      role: t({ ko: "총괄 · 연구 · 기획", en: "Director · Research · Planning", pt: "Direção · Investigação · Planeamento", ja: "総括・研究・企画", zh: "總監・研究・企劃" }),
      affiliation: t({
        ko: "성균관대학교 미래인문학소셜앙트레프래너십 융합전공",
        en: "Sungkyunkwan University, Future Humanities & Social Entrepreneurship",
        pt: "Universidade Sungkyunkwan, Humanidades do Futuro e Empreendedorismo Social",
        ja: "成均館大学校 未来人文学ソーシャルアントレプレナーシップ融合専攻",
        zh: "成均館大學 未來人文學社會創業融合專攻",
      }),
      description: t({
        ko: "프로젝트 총괄 기획. 전통예술 원로 예술인의 삶과 문화정책 연구(박사논문)에서 출발, 전통예술 공동체의 자생 메커니즘을 이론화. ISTR 리스본 발표자.",
        en: "Project director. Starting from doctoral research on the lives of elder traditional artists and cultural policy, theorizing the self-sustaining mechanisms of traditional art communities. ISTR Lisbon presenter.",
        pt: "Diretora do projeto. Partindo de investigação doutoral sobre a vida de artistas tradicionais veteranos e as políticas culturais, teoriza os mecanismos de autossustentação das comunidades de artes tradicionais. Oradora na ISTR Lisboa.",
        ja: "プロジェクト総括企画。伝統芸術の原老芸術家の人生と文化政策の研究（博士論文）から出発し、伝統芸術コミュニティの自生メカニズムを理論化。ISTRリスボン発表者。",
        zh: "專案總籌。從傳統藝術原老藝術家的人生與文化政策研究（博士論文）出發，理論化傳統藝術社群的自生機制。ISTR里斯本發表者。",
      }),
    },
    {
      initial: "Y",
      name: "박용화 Yonghwa Park",
      role: t({ ko: "전통예술 / 풍물", en: "Traditional Arts / Pungmul", pt: "Artes Tradicionais / Pungmul", ja: "伝統芸術・プンムル", zh: "傳統藝術 / 農樂" }),
      affiliation: t({ ko: "풍물 교육 15년", en: "15 years of Pungmul education", pt: "15 anos de ensino de Pungmul", ja: "プンムル教育15年", zh: "農樂教育15年" }),
      description: t({
        ko: "전통연희 이수자(국가무형유산). 꼭두각시놀음 인형극을 중심으로 활동하며, 풍물 교육 15년 — 현장에서 전통예술 저변의 변화를 지켜봐 온 교육자의 눈으로 전승을 본다.",
        en: "Certified transmitter of Korean traditional performance (National Intangible Cultural Heritage), focusing on Kkokdugaksi Noreum puppet theatre. Fifteen years of Pungmul education — sees transmission through the eyes of an educator who has watched the field change.",
        pt: "Transmissora certificada de artes performativas tradicionais coreanas (Património Cultural Imaterial Nacional), centrada no teatro de marionetas Kkokdugaksi Noreum. Quinze anos de ensino de Pungmul — vê a transmissão com os olhos de uma educadora que acompanhou as mudanças no terreno.",
        ja: "伝統演戯履修者（国家無形遺産）。コクドゥガクシノルム（人形劇）を中心に活動し、プンムル教育15年 — 現場の変化を見つめてきた教育者の目で伝承を見る。",
        zh: "傳統演戲履修者（國家無形遺產），以木偶戲（Kkokdugaksi Noreum）為中心活動。農樂教育15年——以長期觀察現場變化的教育者之眼看待傳承。",
      }),
    },
    {
      initial: "K",
      name: "조계영 Kyeyoung Jo",
      role: t({ ko: "배우", en: "Actor", pt: "Ator", ja: "俳優", zh: "演員" }),
      affiliation: "4COP",
      description: t({
        ko: "배우·연출. 대만·오키나와 현장 인터뷰를 함께 진행했다. 무대 언어의 관점에서 전승 현장을 기록한다.",
        en: "Actor and director. Co-conducted field interviews in Taiwan and Okinawa. Documents sites of transmission through the language of the stage.",
        pt: "Ator e encenador. Conduziu conjuntamente entrevistas de campo em Taiwan e Okinawa. Documenta os lugares de transmissão através da linguagem do palco.",
        ja: "俳優・演出。台湾・沖縄の現地インタビューを共に行った。舞台の言語の観点から伝承の現場を記録する。",
        zh: "演員・導演。共同進行台灣、沖繩的田野訪談。以舞台語言的視角記錄傳承現場。",
      }),
    },
    {
      initial: "W",
      name: "정윤희 Yunhee Jeong",
      role: t({ ko: "사진 · 기록 · 비평", en: "Photography · Documentation · Criticism", pt: "Fotografia · Documentação · Crítica", ja: "写真・記録・批評", zh: "攝影・記錄・批評" }),
      affiliation: t({
        ko: "비평그룹 시각 편집장 / 블랙리스트 이후 디렉터",
        en: "Editor-in-Chief, Criticism Group Sigak / Director, After Blacklist",
        pt: "Editora-Chefe, Grupo de Crítica Sigak / Diretora, After Blacklist",
        ja: "批評グループ視覚 編集長 / ブラックリスト以降 ディレクター",
        zh: "批評團體視覺主編 / 黑名單之後 總監",
      }),
      description: t({
        ko: "마을교육공동체 현장연구(교육부·인천시, 2021) 책임연구자. 돌봄의 정치 '오이코스폴리틱스' 주제전시 기획(2023). 사진과 비평적 시각으로 현장을 기록한다.",
        en: "Lead researcher for community education fieldwork (Ministry of Education & Incheon, 2021). Curated the 'Oikospolitics' thematic exhibition on the politics of care (2023). Documents fieldwork through photography and critical perspective.",
        pt: "Investigadora principal do estudo de campo sobre comunidades educativas (Ministério da Educação e Incheon, 2021). Comissariou a exposição temática «Oikospolitics» sobre a política do cuidado (2023). Documenta o trabalho de campo através da fotografia e de um olhar crítico.",
        ja: "マウル教育共同体現地研究（教育部・仁川市、2021年）責任研究者。ケアの政治「オイコスポリティクス」主題展示企画（2023年）。写真と批評的視点で現場を記録する。",
        zh: "村落教育社群現場研究（教育部・仁川市，2021）主責研究者。策劃照護政治「Oikospolitics」主題展覽（2023）。以攝影與批評視角記錄現場。",
      }),
    },
    {
      initial: "M",
      name: "김민솔 Minsol Kim",
      role: t({ ko: "베리어프리 / 장애학", en: "Barrier-Free / Disability Studies", pt: "Acessibilidade / Estudos da Deficiência", ja: "バリアフリー・障害学", zh: "無障礙 / 殘障研究" }),
      affiliation: t({ ko: "대구대학교 박사과정", en: "Daegu University, PhD Programme", pt: "Universidade de Daegu, Doutoramento", ja: "大邱大学校博士課程", zh: "大邱大學博士課程" }),
      description: t({
        ko: "접근성과 포용의 관점에서 전통예술의 전승을 바라본다. 베리어프리 공연기획 전문.",
        en: "Views the transmission of traditional arts through the lens of accessibility and inclusion. Specializes in barrier-free performance planning.",
        pt: "Olha a transmissão das artes tradicionais através da lente da acessibilidade e da inclusão. Especialista em planeamento de espetáculos sem barreiras.",
        ja: "アクセシビリティと包摂の観点から伝統芸術の伝承を見る。バリアフリー公演企画の専門家。",
        zh: "從可及性與包容的視角審視傳統藝術的傳承。專精無障礙演出企劃。",
      }),
    },
  ];

  const istrTeam: Member[] = [
    {
      initial: "O",
      name: "오민정 Minjung Oh",
      role: t({ ko: "공동 연구자", en: "Co-Researcher", pt: "Coinvestigadora", ja: "共同研究者", zh: "共同研究者" }),
      affiliation: t({
        ko: "한국교원대학교 독어교육과 교수",
        en: "Professor, Department of German Language Education, Korea National University of Education",
        pt: "Professora, Departamento de Educação em Língua Alemã, Korea National University of Education",
        ja: "韓国教員大学校独語教育科教授",
        zh: "韓國教員大學德語教育系教授",
      }),
      description: t({
        ko: "ISTR 2026 공동 저자. 비교교육학 관점에서 전통 전승 메커니즘을 분석.",
        en: "ISTR 2026 co-author. Analyses traditional transmission mechanisms from a comparative education perspective.",
        pt: "Coautora na ISTR 2026. Analisa os mecanismos de transmissão tradicional numa perspetiva de educação comparada.",
        ja: "ISTR 2026共同著者。比較教育学の観点から伝統伝承メカニズムを分析。",
        zh: "ISTR 2026共同作者。從比較教育學視角分析傳統傳承機制。",
      }),
    },
    {
      initial: "C",
      name: "최문영 Moonyoung Choi",
      role: t({ ko: "공동 연구자", en: "Co-Researcher", pt: "Coinvestigadora", ja: "共同研究者", zh: "共同研究者" }),
      affiliation: t({
        ko: "성균관대학교 하이브리드미래문화연구소",
        en: "Hybrid Future Culture Research Institute, Sungkyunkwan University",
        pt: "Hybrid Future Culture Research Institute, Universidade Sungkyunkwan",
        ja: "成均館大学校ハイブリッド未来文化研究所",
        zh: "成均館大學混合未來文化研究所",
      }),
      description: t({
        ko: "ISTR 2026 공동 저자. 제주 사회적기업 연구(KCI 등재 논문 3편 공동 집필).",
        en: "ISTR 2026 co-author. Jeju social enterprise research (co-authored 3 KCI-indexed papers).",
        pt: "Coautora na ISTR 2026. Investigação sobre empresas sociais de Jeju (coautoria de 3 artigos indexados na KCI).",
        ja: "ISTR 2026共同著者。済州社会的企業研究（KCI収録論文3本を共同執筆）。",
        zh: "ISTR 2026共同作者。濟州社會企業研究（共同撰寫3篇KCI收錄論文）。",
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
              Team
            </h1>
            <p className="text-earth font-light mb-12">
              {t({ ko: "각자의 시각, 각자의 생존을 봅니다.", en: "Each perspective, each survival.", pt: "Cada perspetiva, cada sobrevivência.", ja: "それぞれの視点、それぞれの生存を見ます。", zh: "各自的視角，各自的生存。" })}
            </p>
          </FadeIn>

          {/* 4COP 현장 연구팀 */}
          <FadeIn delay={0.1}>
            <h2 className="text-sm text-sage uppercase tracking-widest mb-6">
              4COP Field Research Team
            </h2>
          </FadeIn>
          <div className="space-y-4 mb-16">
            {fieldTeam.map((m, i) => (
              <FadeIn key={m.name} delay={0.1 + i * 0.05}>
                <MemberCard member={m} />
              </FadeIn>
            ))}
          </div>

          {/* ISTR 공동 연구자 */}
          <FadeIn delay={0.4}>
            <h2 className="text-sm text-sage uppercase tracking-widest mb-6">
              ISTR Co-Researchers
            </h2>
          </FadeIn>
          <div className="space-y-4">
            {istrTeam.map((m, i) => (
              <FadeIn key={m.name} delay={0.4 + i * 0.05}>
                <MemberCard member={m} />
              </FadeIn>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
