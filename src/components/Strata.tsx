// 지층(strata) 장식선 — "감각의 고고학"의 발굴 단면을 닮은 가로 곡선들.
// 순수 장식이므로 스크린리더에서 숨긴다. 색은 브랜드 토큰(earth/accent/sage)만 사용.

const layers = [
  { d: "M0 38 C 180 22, 360 52, 560 34 S 900 18, 1200 36", color: "var(--earth)", o: 0.22 },
  { d: "M0 70 C 220 58, 420 88, 640 70 S 980 54, 1200 74", color: "var(--accent)", o: 0.28 },
  { d: "M0 104 C 160 96, 380 120, 600 102 S 940 90, 1200 108", color: "var(--sage)", o: 0.22 },
  { d: "M0 136 C 240 128, 460 150, 680 134 S 1000 124, 1200 140", color: "var(--earth)", o: 0.14 },
  { d: "M0 164 C 200 158, 420 176, 620 162 S 960 154, 1200 168", color: "var(--accent)", o: 0.16 },
];

export default function Strata({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      focusable="false"
      className={className}
      viewBox="0 0 1200 190"
      preserveAspectRatio="none"
      fill="none"
    >
      {layers.map((l, i) => (
        <path
          key={i}
          d={l.d}
          stroke={l.color}
          strokeOpacity={l.o}
          strokeWidth={i === 1 ? 1.4 : 1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {/* 흩어진 입자 — 지층 속 파편 */}
      {[
        [140, 52], [420, 84], [760, 46], [980, 118], [300, 146], [640, 160], [1080, 70],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.6} fill="var(--earth)" fillOpacity={0.25} />
      ))}
    </svg>
  );
}
