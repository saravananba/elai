import { memo, type ReactNode } from 'react';
import Svg, { Circle, ClipPath, Defs, Ellipse, G, Path } from 'react-native-svg';

import type { ArtKind } from '@/data/menu';

/** Every dish is drawn on a 120 x 100 board, on a piece of banana leaf. */

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
/** Repeatable scatter, so a dish looks the same every time it is drawn. */
const rnd = (seed: number) => { const x = Math.sin(seed * 127.1) * 43758.5453; return x - Math.floor(x); };

function LeafPiece() {
  return (
    <G>
      <Path d="M6 18 Q58 8 114 16 Q118 52 112 88 Q60 96 8 88 Q3 52 6 18Z" fill="#2F8A4E" />
      <Path d="M5 52 Q60 47 116 52 Q116 72 112 88 Q60 96 8 88 Q4 70 5 52Z" fill="#277A44" />
      {range(9).map((i) => (
        <Path key={i} d={`M${12 + i * 12} 51 L${17 + i * 12} 15 M${12 + i * 12} 51 L${17 + i * 12} 90`} stroke="#4CA567" strokeWidth={0.9} fill="none" />
      ))}
      <Path d="M4 51 Q60 47 117 51" stroke="#A9D48A" strokeWidth={2.6} fill="none" />
    </G>
  );
}

function Bowl({ x, y, r = 13, fill, dots }: { x: number; y: number; r?: number; fill: string; dots?: string[] }) {
  return (
    <G>
      <Ellipse cx={x + 2} cy={y + r * 0.75} rx={r} ry={r * 0.45} fill="#0E3F27" opacity={0.3} />
      <Path d={`M${x - r} ${y} Q${x - r * 0.8} ${y + r} ${x} ${y + r} Q${x + r * 0.8} ${y + r} ${x + r} ${y}Z`} fill="#AEB8BC" />
      <Path d={`M${x} ${y + r} Q${x + r * 0.8} ${y + r} ${x + r} ${y} L${x + r * 0.3} ${y}Z`} fill="#8A969B" />
      <Ellipse cx={x} cy={y} rx={r} ry={r * 0.48} fill="#E3E9EB" />
      <Ellipse cx={x} cy={y + 0.6} rx={r * 0.84} ry={r * 0.37} fill={fill} />
      {(dots ?? []).map((c, i) => (
        <Circle key={i} cx={x + (rnd(i + 3) - 0.5) * r * 1.2} cy={y + 0.6 + (rnd(i + 40) - 0.5) * r * 0.42} r={r * 0.09} fill={c} />
      ))}
    </G>
  );
}

const Shadow = ({ x, y, rx, ry }: { x: number; y: number; rx: number; ry: number }) => (
  <Ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#0E3F27" opacity={0.32} />
);

function Idly({ x, y }: { x: number; y: number }) {
  return (
    <G>
      <Shadow x={x + 2} y={y + 8} rx={20} ry={8} />
      <Path d={`M${x - 19} ${y} Q${x - 17} ${y + 13} ${x} ${y + 13} Q${x + 17} ${y + 13} ${x + 19} ${y}Z`} fill="#D9DCCF" />
      <Ellipse cx={x} cy={y} rx={19} ry={10} fill="#F6F6EE" />
      <Ellipse cx={x - 3} cy={y - 2} rx={11} ry={5} fill="#FFFFFF" />
      {range(6).map((i) => (
        <Circle key={i} cx={x + (rnd(i + x) - 0.5) * 26} cy={y + (rnd(i + y) - 0.5) * 11} r={0.8} fill="#DEE0D2" />
      ))}
    </G>
  );
}

function Dosa({ filled }: { filled?: boolean }) {
  return (
    <G>
      <Shadow x={60} y={69} rx={50} ry={9} />
      <Path d="M10 52 Q9 41 20 39 L100 30 Q112 31 112 44 Q112 57 102 59 L22 69 Q11 67 10 52Z" fill="#DE9A33" />
      <Path d="M10 52 Q9 41 20 39 L100 30 Q108 31 111 38 L12 47Z" fill="#F3BC55" />
      <Path d="M24 45 L96 36 M30 58 L104 48 M20 63 L82 56 M40 50 L78 45" stroke="#B26C1C" strokeWidth={2.4} strokeLinecap="round" fill="none" opacity={0.6} />
      <Ellipse cx={105} cy={44.5} rx={6.5} ry={13.5} fill="#A9641A" />
      <Ellipse cx={105} cy={44.5} rx={4.2} ry={9.5} fill={filled ? '#F5D04F' : '#E9AE4B'} />
      {filled ? (
        <G>
          <Circle cx={104} cy={41} r={2} fill="#FFE68A" />
          <Circle cx={106} cy={48} r={1.8} fill="#4E9A3A" />
          <Ellipse cx={58} cy={40} rx={6} ry={3.4} fill="#FFF0AE" />
        </G>
      ) : <Path d="M104 39 Q108 44 104 49" stroke="#A9641A" strokeWidth={1.4} fill="none" />}
      <Bowl x={32} y={78} r={11} fill="#F4F3E6" dots={['#4E7A2E', '#3A2A1C', '#4E7A2E']} />
      <Bowl x={60} y={80} r={11} fill="#D2512B" dots={['#F0A05A', '#7E2412']} />
    </G>
  );
}

function PooriPuff({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <G>
      <Shadow x={x + 3} y={y + r * 0.75} rx={r} ry={r * 0.4} />
      <Ellipse cx={x} cy={y} rx={r} ry={r * 0.86} fill="#D98F2B" />
      <Ellipse cx={x - 1.5} cy={y - 2} rx={r * 0.9} ry={r * 0.74} fill="#EDB04A" />
      <Ellipse cx={x - r * 0.3} cy={y - r * 0.36} rx={r * 0.42} ry={r * 0.24} fill="#FAD88A" />
      <Path d={`M${x + r * 0.2} ${y + r * 0.4} q${r * 0.3} -2 ${r * 0.45} -${r * 0.35}`} stroke="#B8701D" strokeWidth={1.6} fill="none" strokeLinecap="round" />
    </G>
  );
}

function Rice({ base, dark, grain, bits, x = 60, y = 52, s = 1 }: {
  base: string; dark: string; grain: string; bits: string[]; x?: number; y?: number; s?: number;
}) {
  return (
    <G transform={`translate(${x} ${y}) scale(${s})`}>
      <Shadow x={3} y={19} rx={40} ry={10} />
      <Path d="M-38 16 Q-36 -4 -18 -14 Q0 -27 18 -14 Q37 -3 38 16 Q20 25 0 25 Q-22 25 -38 16Z" fill={dark} />
      <Path d="M-38 16 Q-36 -4 -18 -14 Q0 -27 16 -15 Q27 -4 24 9 Q0 20 -38 16Z" fill={base} />
      {range(54).map((i) => {
        const a = rnd(i + 1) * Math.PI * 2;
        const d = Math.sqrt(rnd(i + 77));
        const gx = Math.cos(a) * d * 31;
        const gy = 4 + Math.sin(a) * d * 16;
        return <Ellipse key={i} cx={gx} cy={gy} rx={2.7} ry={1.05} fill={grain} transform={`rotate(${rnd(i + 9) * 180} ${gx} ${gy})`} />;
      })}
      {range(15).map((i) => {
        const a = rnd(i + 200) * Math.PI * 2;
        const d = Math.sqrt(rnd(i + 300));
        return <Circle key={i} cx={Math.cos(a) * d * 28} cy={2 + Math.sin(a) * d * 14} r={i % 3 ? 1.5 : 2.4} fill={bits[i % bits.length]} />;
      })}
      <Path d="M-7 -13 q5 -7 11 -3 q-3 6 -11 3Z M5 -11 q7 -4 11 1 q-5 4 -11 -1Z" fill="#3C7A2C" />
    </G>
  );
}

function VadaRing({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <G>
      <Shadow x={x + 3} y={y + r * 0.7} rx={r} ry={r * 0.45} />
      <Ellipse cx={x} cy={y + 3} rx={r} ry={r * 0.8} fill="#8F4F17" />
      <Ellipse cx={x} cy={y} rx={r} ry={r * 0.78} fill="#C67F2C" />
      <Ellipse cx={x - 2} cy={y - 2} rx={r * 0.78} ry={r * 0.55} fill="#DB9A43" />
      <Ellipse cx={x} cy={y} rx={r * 0.27} ry={r * 0.2} fill="#5B300D" />
      {range(9).map((i) => {
        const a = (i / 9) * Math.PI * 2;
        return <Circle key={i} cx={x + Math.cos(a) * r * 0.64} cy={y + Math.sin(a) * r * 0.5} r={1.3} fill={i % 3 ? '#F0BE6E' : '#4B6E22'} />;
      })}
    </G>
  );
}

function Disc({ x, y, rx, ry, edge, top }: { x: number; y: number; rx: number; ry: number; edge: string; top: string }) {
  return (
    <G>
      <Shadow x={x + 3} y={y + 9} rx={rx} ry={ry} />
      <Ellipse cx={x} cy={y + 4} rx={rx} ry={ry} fill={edge} />
      <Ellipse cx={x} cy={y} rx={rx} ry={ry} fill={top} />
    </G>
  );
}

const Parotta = ({ x, y }: { x: number; y: number }) => (
  <G>
    <Disc x={x} y={y} rx={27} ry={18} edge="#B87C30" top="#EFC678" />
    <Path
      d={`M${x} ${y} q4 -4 8 0 q2 7 -8 7 q-13 0 -13 -8 q2 -9 14 -9 q17 1 17 11 q-2 12 -19 12 q-21 -1 -21 -14`}
      stroke="#C48A3A" strokeWidth={2.2} fill="none" strokeLinecap="round"
    />
    <Ellipse cx={x - 10} cy={y - 6} rx={5} ry={2.4} fill="#A8651F" opacity={0.55} />
    <Ellipse cx={x + 13} cy={y + 5} rx={4} ry={2} fill="#A8651F" opacity={0.55} />
  </G>
);

function Coffee() {
  return (
    <G>
      <Shadow x={63} y={82} rx={35} ry={8} />
      <Path d="M28 64 Q31 84 60 84 Q89 84 92 64Z" fill="#B27B34" />
      <Path d="M60 84 Q89 84 92 64 L74 64Z" fill="#8C5B20" />
      <Ellipse cx={60} cy={64} rx={32} ry={9} fill="#E3B76C" />
      <Ellipse cx={60} cy={65} rx={26} ry={6.5} fill="#A8712C" />
      <Path d="M43 24 L47 66 Q60 71 73 66 L77 24Z" fill="#D3A052" />
      <Path d="M64 24 L62 69 Q70 68 73 66 L77 24Z" fill="#A9742E" />
      <Path d="M48 30 L51 62" stroke="#F6DCA4" strokeWidth={3} strokeLinecap="round" />
      <Ellipse cx={60} cy={24} rx={19} ry={6} fill="#EBC784" />
      <Ellipse cx={60} cy={24} rx={16} ry={4.6} fill="#8A5327" />
      <Ellipse cx={58} cy={23.4} rx={12} ry={3} fill="#E7CBA0" />
      {[[50, 23], [57, 22], [64, 24], [68, 23]].map(([cx, cy]) => <Circle key={cx} cx={cx} cy={cy} r={1.5} fill="#F7E8CF" />)}
    </G>
  );
}

const sambarDots = ['#E8A33A', '#5C8A2E', '#F0D9B0', '#8E2F12', '#5C8A2E'];
const rice = {
  pongal: { base: '#F7E5A6', dark: '#DDBE6A', grain: '#FFF6D2', bits: ['#2F2A22', '#E9B75E', '#2F2A22'] },
  puliyodarai: { base: '#B4702B', dark: '#8A4F1A', grain: '#D59A4F', bits: ['#5A2A12', '#E8C284', '#A32A1A'] },
  temple: { base: '#EFE3C4', dark: '#CDBB8E', grain: '#FFFBEE', bits: ['#2C2620', '#7A5A2C', '#3C7A2C'] },
  sambarRice: { base: '#D98A35', dark: '#AE6220', grain: '#EFB266', bits: ['#5C8A2E', '#D4491F', '#F3D78E'] },
  lemonRice: { base: '#FAD737', dark: '#DDB016', grain: '#FFF08C', bits: ['#A8642A', '#2F2A22', '#B8321E'] },
  curdRice: { base: '#FAFAF5', dark: '#DADCD2', grain: '#FFFFFF', bits: ['#B5173B', '#2F2A22', '#5C8A2E'] },
  upma: { base: '#F1DDA0', dark: '#D2B566', grain: '#FFF2C6', bits: ['#D96B2B', '#5C8A2E', '#2F2A22'] },
  sweetPongal: { base: '#A9611F', dark: '#7C410F', grain: '#C9853B', bits: ['#F0D29A', '#5B2A0E', '#F0D29A'] },
};

const dishes: Record<ArtKind, ReactNode> = {
  idly: <G><Idly x={36} y={34} /><Idly x={78} y={33} /><Idly x={48} y={58} /><Bowl x={90} y={64} r={15} fill="#C9571F" dots={sambarDots} /></G>,
  dosa: <Dosa />,
  masalaDosa: <Dosa filled />,
  poori: <G><PooriPuff x={38} y={40} r={25} /><PooriPuff x={73} y={52} r={24} /><Bowl x={98} y={74} r={14} fill="#F0C234" dots={['#FFE58A', '#4E9A3A', '#FFE58A', '#8C4A1A']} /></G>,
  pongal: <G><Rice {...rice.pongal} x={50} y={46} /><Bowl x={95} y={70} r={16} fill="#C9571F" dots={sambarDots} /></G>,
  puliyodarai: <Rice {...rice.puliyodarai} />,
  temple: <Rice {...rice.temple} />,
  sambarRice: <Rice {...rice.sambarRice} />,
  lemonRice: <Rice {...rice.lemonRice} />,
  curdRice: <Rice {...rice.curdRice} />,
  upma: <Rice {...rice.upma} />,
  sweetPongal: <Rice {...rice.sweetPongal} />,
  uttapam: (
    <G>
      <Disc x={54} y={48} rx={42} ry={28} edge="#B97727" top="#F1D08A" />
      {range(34).map((i) => {
        const a = rnd(i + 5) * Math.PI * 2;
        const d = Math.sqrt(rnd(i + 60)) * 0.84;
        return <Ellipse key={i} cx={54 + Math.cos(a) * d * 42} cy={48 + Math.sin(a) * d * 28} rx={3} ry={1.7} fill={['#C44F7A', '#5C9A34', '#E9A6BC', '#B4691F'][i % 4]} />;
      })}
      <Bowl x={98} y={74} r={13} fill="#F4F3E6" dots={['#4E7A2E', '#3A2A1C']} />
    </G>
  ),
  parotta: <G><Parotta x={38} y={37} /><Parotta x={68} y={52} /><Bowl x={98} y={74} r={14} fill="#B5471C" dots={sambarDots} /></G>,
  vada: <G><VadaRing x={38} y={40} r={24} /><VadaRing x={74} y={54} r={24} /><Bowl x={98} y={26} r={13} fill="#F4F3E6" dots={['#4E7A2E', '#3A2A1C', '#4E7A2E']} /></G>,
  sambar: <Bowl x={60} y={42} r={36} fill="#C9571F" dots={[...sambarDots, ...sambarDots, ...sambarDots]} />,
  kesari: (
    <G>
      <Shadow x={63} y={66} rx={42} ry={14} />
      <Path d="M20 48 L60 66 L60 82 L20 63Z" fill="#D9630F" />
      <Path d="M60 66 L100 48 L100 63 L60 82Z" fill="#B84E08" />
      <Path d="M20 48 L60 30 L100 48 L60 66Z" fill="#F58A1F" />
      {range(26).map((i) => {
        const u = rnd(i + 11) - 0.5, v = rnd(i + 31) - 0.5;
        return <Circle key={i} cx={60 + (u - v) * 36} cy={48 + (u + v) * 16} r={1.2} fill="#FFB65A" />;
      })}
      <Path d="M50 44 q8 -8 16 0 q-3 7 -8 2 q-5 4 -8 -2Z" fill="#F7E1B0" />
      <Path d="M70 52 q6 -5 11 0 q-3 5 -6 1 q-3 3 -5 -1Z" fill="#F7E1B0" />
    </G>
  ),
  coffee: <Coffee />,
};

export const FoodArt = memo(function FoodArt({ kind, width }: { kind: ArtKind; width: number }) {
  return (
    <Svg width={width} height={(width * 100) / 120} viewBox="0 0 120 100" aria-hidden>
      <LeafPiece />
      {dishes[kind]}
    </Svg>
  );
});

/** A full meal on one banana leaf, for the welcome and home screens. */
export const LeafMeal = memo(function LeafMeal({ width }: { width: number }) {
  const place = (kind: ArtKind, x: number, y: number, s: number) => (
    <G transform={`translate(${x} ${y}) scale(${s})`}>{dishes[kind]}</G>
  );
  return (
    <Svg width={width} height={width * 0.56} viewBox="0 0 400 224" aria-hidden>
      <Path d="M8 128 Q60 14 230 12 Q360 14 396 104 Q372 208 220 218 Q58 220 8 128Z" fill="#082C1A" opacity={0.5} />
      <Path d="M4 116 Q56 4 226 2 Q356 4 394 94 Q370 198 216 208 Q54 210 4 116Z" fill="#3B9A59" />
      <Path d="M4 116 Q200 88 394 94 Q370 198 216 208 Q54 210 4 116Z" fill="#2F8A4E" />
      <Defs>
        <ClipPath id="leaf"><Path d="M4 116 Q56 4 226 2 Q356 4 394 94 Q370 198 216 208 Q54 210 4 116Z" /></ClipPath>
      </Defs>
      <G clipPath="url(#leaf)">
      {range(15).map((i) => (
        <Path key={i} d={`M${52 + i * 22} ${111 - i} q14 -44 34 -${70 + (i < 8 ? i * 3 : (15 - i) * 4)} M${52 + i * 22} ${111 - i} q14 40 34 ${50 + (i < 8 ? i * 3 : (15 - i) * 3)}`} stroke="#5DB477" strokeWidth={1.3} fill="none" opacity={0.6} />
      ))}
      </G>
      <Path d="M4 116 Q200 88 394 94" stroke="#C3E39C" strokeWidth={5} fill="none" strokeLinecap="round" />
      {place('idly', 42, 34, 1.2)}
      {place('vada', 182, 6, 0.95)}
      {place('puliyodarai', 278, 30, 0.86)}
      {place('masalaDosa', 160, 92, 1.12)}
    </Svg>
  );
});
