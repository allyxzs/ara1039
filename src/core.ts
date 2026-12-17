// Photovoltaic bench core: simplified I-V model, zero dependencies.
export interface SimInput { angle_deg: number; temperature_c: number; irradiance_wm2: number; kwp: number }
export interface SimResult {
  angle_factor: number; temperature_factor: number; estimated_power_kw: number;
  daily_kwh_estimate: number; voc_v: number; isc_a: number; vmp_v: number;
  imp_a: number; fill_factor: number; curve: [number, number][];
}
export const DEMO_INPUT: SimInput = { angle_deg: 20, temperature_c: 35, irradiance_wm2: 800, kwp: 5 };
const OPTIMAL_ANGLE = 20;
function num(v: unknown, key: string, lo: number, hi: number): number {
  if (typeof v !== "number" || !Number.isFinite(v) || v < lo || v > hi)
    throw new Error(key + " must be a number between " + lo + " and " + hi);
  return v;
}
const r3 = (v: number): number => Math.round(v * 1000) / 1000;
const r2 = (v: number): number => Math.round(v * 100) / 100;
export function simulate(raw: Partial<SimInput>): SimResult {
  const angle = num(raw.angle_deg, "angle_deg", 0, 60);
  const temp = num(raw.temperature_c, "temperature_c", -10, 70);
  const irr = num(raw.irradiance_wm2, "irradiance_wm2", 0, 1200);
  const kwp = num(raw.kwp, "kwp", 0.1, 1000);
  const angleFactor = Math.max(0, Math.cos((angle - OPTIMAL_ANGLE) * Math.PI / 180));
  const tempFactor = Math.max(0.5, 1 - 0.004 * (temp - 25));
  const powerKw = kwp * (irr / 1000) * angleFactor * tempFactor;
  const voc = 400 * (1 - 0.003 * (temp - 25)) * (0.9 + 0.1 * irr / 1000);
  const vmp = 0.82 * voc;
  const imp = vmp > 0 ? powerKw * 1000 / vmp : 0;
  const isc = imp / 0.92;
  const ff = voc * isc > 0 ? (vmp * imp) / (voc * isc) : 0;
  const curve: [number, number][] = [];
  for (let i = 0; i <= 20; i++) {
    const v = voc * i / 20;
    curve.push([r2(v), r3(isc * Math.max(0, 1 - Math.pow(v / voc, 8)))]);
  }
  return {
    angle_factor: r3(angleFactor), temperature_factor: r3(tempFactor),
    estimated_power_kw: r3(powerKw),
    daily_kwh_estimate: r2(kwp * 5 * angleFactor * tempFactor * (irr / 1000)),
    voc_v: r2(voc), isc_a: r3(isc), vmp_v: r2(vmp), imp_a: r3(imp),
    fill_factor: r3(ff), curve,
  };
}
export function demo(): object {
  return { agent: "ara1039", reference_date: "2026-12-17", input: DEMO_INPUT, result: simulate(DEMO_INPUT) };
}
export function graficoSvg(): string {
  const r = simulate(DEMO_INPUT);
  const pts = r.curve.map((p) => (70 + 740 * p[0] / r.voc_v).toFixed(1) + "," + (330 - 260 * (r.isc_a ? p[1] / r.isc_a : 0)).toFixed(1)).join(" ");
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 400"><rect width="880" height="400" fill="#0b0f16"/>' +
    '<text x="40" y="42" fill="#fff" font-size="24" font-family="sans-serif">ARA 1039 — demo I-V curve</text>' +
    '<line x1="70" y1="330" x2="810" y2="330" stroke="#ffffff55"/><line x1="70" y1="70" x2="70" y2="330" stroke="#ffffff55"/>' +
    '<polyline fill="none" stroke="#4da3ff" stroke-width="4" points="' + pts + '"/>' +
    '<text x="740" y="360" fill="#c7d2e2" font-size="16">V</text><text x="40" y="80" fill="#c7d2e2" font-size="16">I</text></svg>\n';
}
