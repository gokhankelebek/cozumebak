// A blank squared coordinate plane printed under a practice-exam question for
// the student to draw on: unit grid, both axes with arrows, x / y / O labels
// and integer tick numbers. It carries no curve, so it gives nothing away.
// Server component; sized in px on screen and scaled by the print stylesheet.

const KARE = 24; // one unit, px
const KENAR = 22; // room for arrows and axis names
const CIZGI = "#c9ced8";
const EKSEN = "#0e1b33";

/** Is the x axis the bottom edge of the window (so text under it falls outside the grid)? */
const oyAltta = (y: [number, number]) => Math.floor(y[0]) >= -1;

export default function DenemeIzgara({
  x,
  y,
  adlar = ["x", "y"],
}: {
  x: [number, number];
  y: [number, number];
  adlar?: [string, string];
}) {
  // Single letters are set in italics like variables; longer names ("t (dk)") upright.
  const egik = (ad: string) => (ad.length <= 2 ? "italic" : "normal");
  // A long y-axis name starts above the arrow and runs right; it needs head room and width.
  const ust = adlar[1].length > 2 ? 16 : 0;
  const sag = Math.max(0, adlar[0].length - 2) * 6.5;
  // A long x name is written under the axis; when the axis is the bottom edge it needs room below.
  const alt = adlar[0].length > 2 && oyAltta(y) ? 12 : 0;
  const [x0, x1] = [Math.floor(x[0]), Math.ceil(x[1])];
  const [y0, y1] = [Math.floor(y[0]), Math.ceil(y[1])];
  const w = (x1 - x0) * KARE;
  const h = (y1 - y0) * KARE;
  const X = (v: number) => KENAR + (v - x0) * KARE;
  const Y = (v: number) => KENAR + (y1 - v) * KARE;
  const xs = Array.from({ length: x1 - x0 + 1 }, (_, i) => x0 + i);
  const ys = Array.from({ length: y1 - y0 + 1 }, (_, i) => y0 + i);
  // Number every unit on small grids, every second one on wide ones.
  const adim = Math.max(x1 - x0, y1 - y0) > 14 ? 2 : 1;
  const oy = Math.min(Math.max(0, y0), y1); // axis positions, clamped to the window
  const ox = Math.min(Math.max(0, x0), x1);

  return (
    <svg
      className="dk-izgara"
      width={w + 2 * KENAR + sag}
      height={h + 2 * KENAR + ust + alt}
      viewBox={`0 ${-ust} ${w + 2 * KENAR + sag} ${h + 2 * KENAR + ust + alt}`}
      role="img"
      aria-label={`Boş koordinat düzlemi: x ${x0} ile ${x1}, y ${y0} ile ${y1} arası`}
    >
      {xs.map((v) => (
        <line key={`x${v}`} x1={X(v)} y1={Y(y0)} x2={X(v)} y2={Y(y1)} stroke={CIZGI} strokeWidth={0.8} />
      ))}
      {ys.map((v) => (
        <line key={`y${v}`} x1={X(x0)} y1={Y(v)} x2={X(x1)} y2={Y(v)} stroke={CIZGI} strokeWidth={0.8} />
      ))}
      {/* axes, drawn a little past the grid, with arrowheads */}
      <line x1={X(x0) - 8} y1={Y(oy)} x2={X(x1) + 14} y2={Y(oy)} stroke={EKSEN} strokeWidth={1.4} />
      <path d={`M${X(x1) + 14} ${Y(oy)} l-7 -3.5 v7 z`} fill={EKSEN} />
      <line x1={X(ox)} y1={Y(y0) + 8} x2={X(ox)} y2={Y(y1) - 14} stroke={EKSEN} strokeWidth={1.4} />
      <path d={`M${X(ox)} ${Y(y1) - 14} l-3.5 7 h7 z`} fill={EKSEN} />
      {adlar[0].length <= 2 ? (
        <text x={X(x1) + 14} y={Y(oy) + 15} fontSize={13} fontStyle="italic" textAnchor="middle" fill={EKSEN}>{adlar[0]}</text>
      ) : (
        <text x={X(x1) + 4} y={Y(oy) + 26} fontSize={11.5} fontStyle={egik(adlar[0])} textAnchor="start" fill={EKSEN}>{adlar[0]}</text>
      )}
      {adlar[1].length <= 2 ? (
        <text x={X(ox) - 11} y={Y(y1) - 8} fontSize={13} fontStyle="italic" textAnchor="middle" fill={EKSEN}>{adlar[1]}</text>
      ) : (
        <text x={X(ox) - 6} y={Y(y1) - 20 - ust / 2} fontSize={11.5} fontStyle={egik(adlar[1])} textAnchor="start" fill={EKSEN}>{adlar[1]}</text>
      )}
      {xs.filter((v) => v !== 0 && v % adim === 0).map((v) => (
        <text key={`tx${v}`} x={X(v)} y={Y(oy) + 13} fontSize={10} textAnchor="middle" fill={EKSEN}>
          {v < 0 ? `−${-v}` : v}
        </text>
      ))}
      {ys.filter((v) => v !== 0 && v % adim === 0).map((v) => (
        <text key={`ty${v}`} x={X(ox) - 5} y={Y(v) + 3.5} fontSize={10} textAnchor="end" fill={EKSEN}>
          {v < 0 ? `−${-v}` : v}
        </text>
      ))}
      {x0 <= 0 && x1 >= 0 && y0 <= 0 && y1 >= 0 && (
        <text x={X(0) - 5} y={Y(0) + 13} fontSize={11} fontStyle="italic" textAnchor="end" fill={EKSEN}>O</text>
      )}
    </svg>
  );
}
