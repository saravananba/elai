import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';

/** Road from the kitchen (left) to the door (right), as a cubic curve. */
const P = [[74, 150], [170, 210], [214, 92], [322, 140]];
const at = (t: number, k: 0 | 1) => {
  const u = 1 - t;
  return u * u * u * P[0][k] + 3 * u * u * t * P[1][k] + 3 * u * t * t * P[2][k] + t * t * t * P[3][k];
};
const road = `M${P[0]} C${P[1]} ${P[2]} ${P[3]}`;

const palm = (x: number, y: number, s: number) => (
  <G key={x} transform={`translate(${x} ${y}) scale(${s})`}>
    <Path d="M-2 0 Q2 -26 0 -50 L5 -50 Q7 -24 4 0Z" fill="#8A6238" />
    <Path d="M2 -50 Q-14 -66 -30 -50 Q-14 -56 2 -50 Q-10 -46 -20 -32 Q-6 -42 2 -50 Q14 -68 32 -52 Q16 -56 2 -50 Q14 -46 24 -30 Q10 -40 2 -50Z" fill="#2F8A4E" />
  </G>
);

function Rider({ x, y }: { x: number; y: number }) {
  return (
    <G transform={`translate(${x} ${y - 13})`}>
      <Ellipse cx={0} cy={14} rx={24} ry={4} fill="#0E3F27" opacity={0.3} />
      <Rect x={-26} y={-20} width={19} height={18} rx={3} fill="#D2321E" />
      <Rect x={-26} y={-20} width={19} height={5} rx={2} fill="#F0543E" />
      <Path d="M-22 2 Q-12 -6 2 -2 L10 2 L15 -14 L19 -14 L20 6 L-20 8Z" fill="#17603A" />
      <Path d="M-5 -4 Q-6 -20 2 -22 Q9 -20 8 -6 L12 2 L5 3 L2 -4Z" fill="#23405E" />
      <Path d="M5 -17 L17 -12" stroke="#A4683F" strokeWidth={4} strokeLinecap="round" />
      <Circle cx={4} cy={-28} r={7.5} fill="#F7B916" />
      <Path d="M5 -29 h7 q0 7 -6 7Z" fill="#A4683F" />
      {[-15, 17].map((cx) => (
        <G key={cx}><Circle cx={cx} cy={8} r={7} fill="#1B2420" /><Circle cx={cx} cy={8} r={2.8} fill="#C9D2CC" /></G>
      ))}
    </G>
  );
}

/** An illustration of the ride, not live GPS. `ride` runs from 0 to 1. */
export function RideScene({ width, ride, showRider }: { width: number; ride: number; showRider: boolean }) {
  return (
    <Svg width={width} height={width * 0.56} viewBox="0 0 400 224" preserveAspectRatio="xMidYMid slice"
      accessibilityLabel={`Delivery is ${Math.round(ride * 100)} percent of the way`}>
      <Rect width={400} height={224} fill="#FFDF8A" />
      <Circle cx={206} cy={52} r={24} fill="#FFF3C9" />
      <Path d="M0 96 Q80 58 160 88 T400 74 V224 H0Z" fill="#A6CF8B" />
      <Path d="M0 122 Q120 88 230 112 T400 104 V224 H0Z" fill="#7FBA74" />
      {palm(140, 112, 0.9)}{palm(176, 106, 0.6)}{palm(262, 104, 0.8)}
      <Path d={road} stroke="#5F6B64" strokeWidth={24} fill="none" strokeLinecap="round" />
      <Path d={road} stroke="#FFFFFF" strokeWidth={2} strokeDasharray="9 9" fill="none" />

      <G>
        <Rect x={16} y={88} width={72} height={54} fill="#FFF6DF" />
        <Rect x={68} y={88} width={20} height={54} fill="#E8D9B2" />
        <Path d="M8 90 L20 64 H84 L96 90Z" fill="#B5432A" />
        <Path d="M64 64 H84 L96 90 H70Z" fill="#8E301B" />
        <Rect x={24} y={102} width={26} height={18} fill="#17603A" />
        <Rect x={58} y={104} width={18} height={38} fill="#6B4423" />
        <Path d="M20 122 H54 V128 H20Z" fill="#C98B3A" />
        <Path d="M32 60 q-5 -8 0 -14 t0 -14" stroke="#FFFFFF" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
      </G>
      <G>
        <Rect x={318} y={72} width={62} height={60} fill="#FFFFFF" />
        <Rect x={360} y={72} width={20} height={60} fill="#DCE6EA" />
        <Rect x={312} y={64} width={74} height={9} fill="#2C6E9B" />
        <Rect x={325} y={82} width={14} height={14} fill="#8CC3DD" />
        <Rect x={325} y={102} width={14} height={14} fill="#8CC3DD" />
        <Rect x={345} y={98} width={14} height={34} fill="#2C6E9B" />
      </G>
      <Path d="M0 206 Q90 186 200 204 T400 194 V224 H0Z" fill="#4C9A57" />
      {showRider ? <Rider x={at(ride, 0)} y={at(ride, 1)} /> : null}
    </Svg>
  );
}
