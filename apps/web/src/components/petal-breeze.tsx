import type { CSSProperties } from "react";

const petals = [
  ["blush", 4, 16, 23, -5, 14],
  ["raspberry", 94, 13, 28, -18, -17],
  ["peach", 11, 21, 30, -21, 12],
  ["dusty-rose", 84, 19, 25, -9, -10],
  ["burgundy", 2, 12, 32, -24, 18],
  ["cream", 97, 20, 27, -3, -19],
  ["dusty-rose", 68, 14, 29, -13, 15],
  ["blush", 34, 16, 31, -6, 17],
  ["raspberry", 100, 15, 24, -14, -12],
] as const;

export default function PetalBreeze() {
  return <div className="petal-breeze" aria-hidden="true">
    {petals.map(([colour, left, size, duration, delay, drift]) => <img
      key={`${colour}-${left}`} className="breeze-petal" src={`/assets/petals/${colour}.svg`} alt="" width={size} height={size} decoding="async"
      style={{left:`${left}%`, "--petal-time":`${duration}s`, "--petal-delay":`${delay}s`, "--petal-drift":`${drift}vw`} as CSSProperties}/>)}
  </div>;
}
