import { AREAS, SCALE, type Answers } from "@/lib/survey";

const R = [58, 100, 142, 184];
const pol = (r: number, a: number) => `${(200 + r * Math.cos(a)).toFixed(1)},${(200 + r * Math.sin(a)).toFixed(1)}`;
const wedge = (r0: number, r1: number, a0: number, a1: number) =>
  `M${pol(r0, a0)}L${pol(r1, a0)}A${r1} ${r1} 0 0 1 ${pol(r1, a1)}L${pol(r0, a1)}A${r0} ${r0} 0 0 0 ${pol(r0, a0)}Z`;

/** Stained-glass rose window: one wedge per area, one pane per question, brighter for stronger answers. */
export default function RoseWindow({ answers }: { answers: Answers }) {
  const step = (Math.PI * 2) / AREAS.length;
  const g = 0.02;
  return (
    <svg className="win" viewBox="0 0 400 400" role="img" aria-label="Rose window showing your answers">
      <defs>
        <radialGradient id="sun">
          <stop offset="0" stopColor="#fff6d6" />
          <stop offset="1" stopColor="#e9b83c" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="196" fill="var(--lead)" />
      {AREAS.map((d, k) => {
        const a0 = -Math.PI / 2 + k * step + g;
        const a1 = a0 + step - 2 * g;
        return d.q.map((q, i) => {
          const v = answers[d.id + i];
          return (
            <path
              key={d.id + i}
              d={wedge(R[i] + 3, R[i + 1] - 3, a0, a1)}
              fill={v ? d.c : "var(--empty)"}
              fillOpacity={v ? 0.28 + (0.72 * (v - 1)) / 3 : 1}
            >
              <title>{`${d.name}: ${q}${v ? ` (${SCALE[v - 1]})` : ""}`}</title>
            </path>
          );
        });
      })}
      <circle cx="200" cy="200" r="52" fill="url(#sun)" stroke="var(--lead)" strokeWidth="3" />
      <path d="M193 168h14v25h25v14h-25v25h-14v-25h-25v-14h25z" fill="#fff" stroke="none" opacity=".95" />
    </svg>
  );
}
