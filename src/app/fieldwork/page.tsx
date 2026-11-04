"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import { useT } from "@/lib/i18n";

export default function FieldworkPage() {
  const t = useT();

  const fieldwork = [
    {
      region: "Jeju, Korea",
      title: t({ ko: "제주 답사", en: "Jeju Field Research", pt: "Trabalho de Campo em Jeju", ja: "済州現地調査", zh: "濟州田野調查" }),
      date: "2026.03.31 — 04.02",
      status: t({ ko: "완료", en: "Completed", pt: "Concluído", ja: "完了", zh: "已完成" }),
      statusKey: "done",
      participants: "최샘이, 박용화, 조계영",
      highlights: [
        t({ ko: "4/1 오전 9시 — 영등송별제 참관 (칠머리당 사라봉)", en: "4/1 9AM — Yeongdeunggut farewell rite (Chilmeridang Sarabong)", pt: "1 de abril, 9h — Rito de despedida Yeongdeunggut (Chilmeridang, Sarabong)", ja: "4/1 午前9時 — ヨンドゥングッ送別祭参観（チルモリダン サラボン）", zh: "4/1 上午9時 — 靈登送別祭參觀（七頭堂沙羅峰）" }),
        t({ ko: "제주박물관 방문", en: "Jeju Museum visit", pt: "Visita ao Museu de Jeju", ja: "済州博物館訪問", zh: "濟州博物館參觀" }),
        t({ ko: "칠머리당영등굿보존회 전수관 방문 및 심방 면담", en: "Visit to the Chilmeoridang Yeongdeunggut Preservation Association transmission hall and interview with a simbang", pt: "Visita à sala de transmissão da Associação de Preservação do Yeongdeunggut de Chilmeoridang e entrevista com uma simbang", ja: "チルモリダン・ヨンドゥングッ保存会伝授館訪問とシンバン面談", zh: "參訪七頭堂靈登儀式保存會傳授館並訪談神房" }),
      ],
      notes: t({ ko: "현장 기록 원본은 순차적으로 이 사이트에 공개한다.", en: "The original field records are being published on this site in stages.", pt: "Os registos de campo originais estão a ser publicados neste sítio por etapas.", ja: "現地記録の原本は順次このサイトで公開する。", zh: "現場記錄原件將分階段於本站公開。" }),
    },
    {
      region: "Okinawa, Japan",
      title: t({ ko: "오키나와 답사", en: "Okinawa Field Research", pt: "Trabalho de Campo em Okinawa", ja: "沖縄現地調査", zh: "沖繩田野調查" }),
      date: "2026.05.29 — 06.02",
      status: t({ ko: "완료", en: "Completed", pt: "Concluído", ja: "完了", zh: "已完成" }),
      statusKey: "done",
      participants: "최샘이, 박용화, 조계영, 정윤희",
      highlights: [
        t({ ko: "국립극장오키나와 예술감독 金城真次 면담 (나하, 5/30 오전 10:30)", en: "Interview with Shinji Kinjo (金城真次), Artistic Director of the National Theatre Okinawa (Naha, 30 May, 10:30)", pt: "Entrevista com Shinji Kinjo (金城真次), diretor artístico do Teatro Nacional de Okinawa (Naha, 30 de maio, 10h30)", ja: "国立劇場おきなわ 金城真次芸術監督との面談（那覇、5/30 午前10:30）", zh: "訪談國立劇場沖繩藝術總監 金城真次（那霸，5/30 上午10:30）" }),
        t({ ko: "ACO Okinawa 시모야마 히사시(下山久) 인터뷰", en: "Interview with Hisashi Shimoyama (下山久), ACO Okinawa", pt: "Entrevista com Hisashi Shimoyama (下山久), ACO Okinawa", ja: "ACO沖縄 下山久氏インタビュー", zh: "訪談ACO沖繩 下山久" }),
        t({ ko: "류큐 예능 실연 참관 및 기록", en: "Observation and recording of a Ryukyuan performing arts demonstration", pt: "Observação e registo de uma demonstração de artes performativas de Ryukyu", ja: "琉球芸能の実演参観と記録", zh: "參觀並記錄琉球藝能實演" }),
      ],
      notes: t({ ko: "UNIMA 한국센터 소개로 연결. 현지 통역 동행. 사전 학습: 류큐 왕국 역사(1429-1879), 1879 일본 병합, 쿠미오도리 UNESCO 2010 등재 과정", en: "Connected through the Korean Centre of UNIMA, with a local interpreter. Preparation: Ryukyu Kingdom history (1429–1879), the 1879 Japanese annexation, and the 2010 UNESCO inscription of Kumiodori", pt: "Contacto estabelecido através do Centro Coreano da UNIMA, com intérprete local. Preparação: história do Reino de Ryukyu (1429–1879), anexação japonesa de 1879 e inscrição do Kumiodori na UNESCO em 2010", ja: "UNIMA韓国センターの紹介で連結。現地通訳同行。事前学習：琉球王国の歴史（1429-1879）、1879年日本併合、組踊UNESCO2010登録過程", zh: "透過UNIMA韓國中心介紹聯繫，並有當地口譯同行。預習：琉球王國歷史（1429-1879）、1879年日本吞併、組踊UNESCO 2010登錄過程" }),
    },
    {
      region: "Taiwan",
      title: t({ ko: "대만 답사", en: "Taiwan Field Research", pt: "Trabalho de Campo em Taiwan", ja: "台湾現地調査", zh: "台灣田野調查" }),
      date: "2026.04.19 — 04.22",
      status: t({ ko: "완료", en: "Completed", pt: "Concluído", ja: "完了", zh: "已完成" }),
      statusKey: "done",
      participants: "최샘이, 김민솔, 조계영, 정윤희",
      highlights: [
        t({ ko: "4/21 왕팅웨이(王廷瑋, 부눈족 드라마터그) 면담 — 타이베이", en: "21 April — Meeting with Wang Ting-Wei (王廷瑋), Bunun dramaturg, in Taipei", pt: "21 de abril — Reunião com Wang Ting-Wei (王廷瑋), dramaturgista Bunun, em Taipé", ja: "4/21 王廷瑋氏（ブヌン族ドラマターグ）面談 — 台北", zh: "4/21 與王廷瑋（布農族戲劇構作）會談 — 台北" }),
        t({ ko: "트윈씨어터 방문", en: "Visit to Twin Theatre", pt: "Visita ao Twin Theatre", ja: "ツインシアター訪問", zh: "訪問Twin Theatre" }),
        t({ ko: "후속 서면 인터뷰 — 부눈 마을의 형성, 정부 지원을 거부한 경위, 현재의 위기, 혼종성과 제3공간 (5/30 사례 인용 허락, 6/21 답변 및 공동체 영상 2편 수령)", en: "Follow-up written interview — the formation of the Bunun village, the decision to refuse government support, present-day pressures, hybridity and the third space (consent to cite granted 30 May; written response and two community videos received 21 June)", pt: "Entrevista escrita de seguimento — a formação da aldeia Bunun, a decisão de recusar apoio governamental, as pressões atuais, hibridez e terceiro espaço (autorização de citação a 30 de maio; resposta escrita e dois vídeos comunitários recebidos a 21 de junho)", ja: "後続の書面インタビュー — ブヌン村落の形成、政府支援を拒否した経緯、現在の危機、混淆性と第三の空間（5/30 事例引用許諾、6/21 回答および共同体映像2本受領）", zh: "後續書面訪談 — 布農聚落的形成、拒絕政府補助的經過、當前的危機、混雜性與第三空間（5/30 獲准引用案例，6/21 收到書面回覆與兩支社群影片）" }),
      ],
      notes: t({ ko: "타이베이 체류 일정이라 台東縣의 부눈족 공동체 현장은 방문하지 못하고 다음 단계로 남겨 두었다. 참고 논문: Wang Ting-Wei, \"From Ritual to Theatre: Cultural Translation and Re-ritualization of Bunun Rituals\" (한/영 번역 확보)", en: "The stay was based in Taipei, so the Bunun community site in Taitung County could not be visited and remains for the next stage. Reference paper: Wang Ting-Wei, \"From Ritual to Theatre: Cultural Translation and Re-ritualization of Bunun Rituals\" (Korean/English translations available)", pt: "A estadia decorreu em Taipé, pelo que não foi possível visitar o local da comunidade Bunun no condado de Taitung, que fica para a etapa seguinte. Artigo de referência: Wang Ting-Wei, «From Ritual to Theatre: Cultural Translation and Re-ritualization of Bunun Rituals» (traduções em coreano e inglês disponíveis)", ja: "台北滞在の日程であったため、台東縣のブヌン族共同体の現場は訪問できず、次の段階に残した。参考論文：Wang Ting-Wei, \"From Ritual to Theatre: Cultural Translation and Re-ritualization of Bunun Rituals\"（韓/英翻訳確保済み）", zh: "此行以台北為據點，未能前往台東縣的布農族社群現場，留待下一階段。參考論文：Wang Ting-Wei, \"From Ritual to Theatre: Cultural Translation and Re-ritualization of Bunun Rituals\"（已取得韓文/英文譯本）" }),
    },
  ];

  return (
    <>
      <Header />
      <main className="pt-20">
        <section className="py-20 px-6 max-w-3xl mx-auto">
          <FadeIn>
            <h1 className="font-serif text-[clamp(1.8rem,5vw,2.8rem)] text-deep mb-4">
              Fieldwork
            </h1>
            <p className="text-earth font-light mb-4">
              {t({ ko: "현장 답사 기록", en: "Field Research Records", pt: "Registos de Trabalho de Campo", ja: "現地調査記録", zh: "田野調查記錄" })}
            </p>
            <p className="text-sm text-text/60 font-light mb-12 max-w-lg">
              {t({
                ko: "답사 전 준비, 현장 기록, 답사 후 분석이 시간순으로 축적됩니다. 상세 자료(사진, 영상, 인터뷰 기록)는 당사자와 합의한 공개 범위 안에서 순차적으로 공개합니다.",
                en: "Pre-fieldwork preparation, on-site records, and post-fieldwork analysis accumulate chronologically. Detailed materials (photos, videos, interview records) are published in stages, within the scope agreed with the people involved.",
                pt: "A preparação prévia, os registos no terreno e a análise posterior acumulam-se por ordem cronológica. Os materiais detalhados (fotografias, vídeos, registos de entrevistas) são publicados por etapas, dentro do âmbito acordado com as pessoas envolvidas.",
                ja: "調査前の準備、現地記録、調査後の分析が時系列で蓄積されます。詳細資料（写真、映像、インタビュー記録）は当事者と合意した公開範囲の中で順次公開します。",
                zh: "田野調查前準備、現場記錄、調查後分析依時間順序累積。詳細資料（照片、影片、訪談記錄）將在與當事人議定的公開範圍內分階段公開。",
              })}
            </p>
          </FadeIn>

          <div className="space-y-6">
            {fieldwork.map((fw, i) => (
              <FadeIn key={fw.region} delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-8 shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-earth/8">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs text-sage uppercase tracking-widest">
                      {fw.region}
                    </p>
                    <span
                      className={`text-[0.7rem] px-2 py-0.5 rounded-full ${
                        fw.statusKey === "done"
                          ? "bg-sage/20 text-sage"
                          : "bg-accent/20 text-accent"
                      }`}
                    >
                      {fw.status}
                    </span>
                  </div>
                  <h2 className="text-lg text-deep font-medium mb-1">
                    {fw.title}
                  </h2>
                  <p className="text-sm text-earth/60 mb-4">{fw.date}</p>
                  {fw.participants !== "TBD" && (
                    <p className="text-xs text-text/40 mb-4">
                      {t({ ko: "참여", en: "Participants", pt: "Participantes", ja: "参加者", zh: "參與者" })}: {fw.participants}
                    </p>
                  )}
                  <ul className="space-y-2 mb-4">
                    {fw.highlights.map((h, j) => (
                      <li
                        key={j}
                        className="text-sm text-text/70 font-light border-l-2 border-accent/30 pl-3"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-text/40 font-light">{fw.notes}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
