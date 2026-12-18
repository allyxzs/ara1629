import { demo, SCORE_UNIT } from "./core.ts";

export function chartSvg(): string {
  const res = demo();
  const mx = Math.max(...res.items.map((i) => Math.abs(i.score)), 1);
  const h = 90 + res.items.length * 56;
  let out = '<svg xmlns="http://www.w3.org/2000/svg" width="860" height="' + h + '" viewBox="0 0 860 ' + h + '">';
  out += '<rect width="860" height="' + h + '" fill="#0a1120"/>';
  out += '<text x="24" y="42" fill="#ffffff" font-size="24" font-weight="bold" font-family="sans-serif">ARA 1629 — Plant Growth Tracker</text>';
  out += '<text x="560" y="42" fill="#34d399" font-size="17" font-family="sans-serif">Growth per day</text>';
  res.items.forEach((it, i) => {
    const w = Math.max(8, (Math.abs(it.score) / mx) * 520);
    const y = 70 + i * 56;
    const color = i % 2 === 0 ? "#34d399" : "#fbbf24";
    out += '<text x="24" y="' + (y + 22) + '" fill="#dbe7ff" font-size="17" font-family="sans-serif">' + it.name + "</text>";
    out += '<rect x="230" y="' + y + '" width="' + w.toFixed(1) + '" height="30" rx="15" fill="' + color + '"/>';
    out += '<text x="' + Math.round(242 + w) + '" y="' + (y + 22) + '" fill="#ffffff" font-size="16" font-family="sans-serif">' + it.score.toFixed(2) + " " + SCORE_UNIT + "</text>";
  });
  return out + "</svg>\n";
}
