// ARA 1629 — Plant Growth Tracker: core analysis (zero dependencies).
export const AGENT = "ara1629";
export const PORT = 16290;
export const VERB = "growth";
export const SCORE_UNIT = "cm/d";
export const FIELD_KEYS: string[] = ["height_cm", "light_hours", "water_ml", "days"];

export interface Item { name: string; group: string; values: number[]; score: number; class_index: number }
export interface Summary { count: number; average: number; top: string; top_score: number; lowest: string; lowest_score: number; total_third: number; groups: number }
export interface Result { items: Item[]; summary: Summary; input?: unknown }

export function round2(x: number): number { return Math.round(x * 100) / 100; }

export function scoreOf(v: number[]): number {
  while (v.length < 4) v.push(1);
  return v[0]/v[3];
}

export function classIndex(score: number): number {
  if (score >= 1.8) return 0;
  if (score >= 1.3) return 1;
  return 2;
}

export const CLASS_NAMES: Record<string, string[]> = {
  en: ["vigorous", "steady", "slow"],
  pt: ["vigoroso", "constante", "lento"],
  es: ["vigoroso", "constante", "lento"],
};

export function analyze(input: unknown): Result {
  const doc = input as { items?: Record<string, unknown>[] };
  if (!doc || !Array.isArray(doc.items) || doc.items.length === 0) throw new Error("no items");
  const items: Item[] = doc.items.map((raw) => {
    const name = String(raw.name ?? "");
    if (!name) throw new Error("item without name");
    const group = String(raw.group ?? "general") || "general";
    const values = FIELD_KEYS.map((k) => {
      const v = Number(raw[k]);
      if (!Number.isFinite(v)) throw new Error("item " + name + ": missing numeric field " + k);
      return v;
    });
    if ((VERB === "cultures" || VERB === "growth") && values[values.length - 1] === 0)
      throw new Error("item " + name + ": days must be > 0");
    const score = round2(scoreOf([...values]));
    return { name, group, values, score, class_index: classIndex(score) };
  });
  const sorted = [...items].sort((x, y) => y.score - x.score);
  const summary: Summary = {
    count: items.length,
    average: round2(items.reduce((a, i) => a + i.score, 0) / items.length),
    top: sorted[0].name, top_score: sorted[0].score,
    lowest: sorted[sorted.length - 1].name, lowest_score: sorted[sorted.length - 1].score,
    total_third: round2(items.reduce((a, i) => a + i.values[2], 0)),
    groups: new Set(items.map((i) => i.group)).size,
  };
  return { items, summary, input };
}

export const DEMO_INPUT = {"items": [{"name": "Basil", "group": "herb", "height_cm": 18, "light_hours": 6, "water_ml": 120, "days": 14}, {"name": "Tomato", "group": "vegetable", "height_cm": 32, "light_hours": 8, "water_ml": 250, "days": 21}, {"name": "Lettuce", "group": "vegetable", "height_cm": 12, "light_hours": 5, "water_ml": 90, "days": 10}, {"name": "Sunflower", "group": "flower", "height_cm": 45, "light_hours": 9, "water_ml": 300, "days": 18}, {"name": "Mint", "group": "herb", "height_cm": 15, "light_hours": 4, "water_ml": 100, "days": 12}]};

export function demo(): Result { return analyze(DEMO_INPUT); }

export function demoText(lang: string): string {
  const names: Record<string, string> = { en: "Plant Growth Tracker", pt: "Rastreador de Crescimento de Plantas", es: "Rastreador de Crecimiento de Plantas" };
  if (!names[lang]) lang = "en";
  const res = demo();
  let out = "ARA 1629 — " + names[lang] + " (demo, 2026-12-18)\n";
  for (const it of res.items)
    out += "- " + it.name.padEnd(18) + it.score.toFixed(2).padStart(9) + " " + SCORE_UNIT.padEnd(5) + " " + CLASS_NAMES[lang][it.class_index] + "\n";
  out += res.summary.count + " entries · average " + res.summary.average.toFixed(2) + " · top " + res.summary.top + " · lowest " + res.summary.lowest + "\n";
  return out;
}
