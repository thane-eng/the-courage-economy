import type { Passage } from "./corpus";

const STOP = new Set(
  "a an and are as at be but by can do does for from has have how i if in into is it its me my of on or our so than that the their them then there these they this to was we what when where which who why will with would you your about tell thane thanes bellomo think thinks say says said".split(
    " ",
  ),
);

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[’']/g, "")
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1 && !STOP.has(t))
    .map(stem);
}

/** Very light stemmer: enough to match "lies"/"lie", "leaders"/"leader". */
function stem(t: string): string {
  if (t.length > 5 && t.endsWith("ing")) return t.slice(0, -3);
  if (t.length > 4 && t.endsWith("ies")) return t.slice(0, -3) + "y";
  if (t.length > 4 && t.endsWith("es") && !t.endsWith("ses")) return t.slice(0, -1);
  if (t.length > 3 && t.endsWith("s") && !t.endsWith("ss")) return t.slice(0, -1);
  return t;
}

type Index = {
  docs: { tf: Map<string, number>; len: number; titleTerms: Set<string> }[];
  df: Map<string, number>;
  avgLen: number;
};

let index: Index | null = null;
let indexedFor: Passage[] | null = null;

function build(passages: Passage[]): Index {
  const df = new Map<string, number>();
  let total = 0;
  const docs = passages.map((p) => {
    const terms = tokenize(p.text);
    const tf = new Map<string, number>();
    for (const t of terms) tf.set(t, (tf.get(t) ?? 0) + 1);
    for (const t of tf.keys()) df.set(t, (df.get(t) ?? 0) + 1);
    total += terms.length;
    return { tf, len: terms.length, titleTerms: new Set(tokenize(p.title)) };
  });
  return { docs, df, avgLen: total / Math.max(1, passages.length) };
}

/** Kind weights: the book and framework define terms; posts are short and noisy. */
const KIND_WEIGHT: Record<string, number> = {
  Book: 1.15,
  Framework: 1.2,
  "Newsletter/article": 1.05,
  "LinkedIn article": 1.0,
  Podcast: 0.95,
  "LinkedIn post": 0.8,
  Bio: 1.0,
};

/** BM25 over the passages, with a small boost for title matches. */
export function search(passages: Passage[], query: string, k = 8): Passage[] {
  if (!index || indexedFor !== passages) {
    index = build(passages);
    indexedFor = passages;
  }
  const q = [...new Set(tokenize(query))];
  if (!q.length) return [];
  const N = passages.length;
  const k1 = 1.4;
  const b = 0.75;
  const scored: { i: number; s: number }[] = [];
  index.docs.forEach((d, i) => {
    let s = 0;
    for (const t of q) {
      const f = d.tf.get(t);
      const n = index!.df.get(t) ?? 0;
      const idf = Math.log(1 + (N - n + 0.5) / (n + 0.5));
      if (f) s += idf * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * d.len) / index!.avgLen)));
      if (d.titleTerms.has(t)) s += idf * 0.6;
    }
    if (s > 0) scored.push({ i, s: s * (KIND_WEIGHT[passages[i].kind] ?? 1) });
  });
  scored.sort((a, b2) => b2.s - a.s);
  // Keep at most 2 passages from the same document so answers draw on several sources.
  const perTitle = new Map<string, number>();
  const out: Passage[] = [];
  for (const { i } of scored) {
    const p = passages[i];
    const c = perTitle.get(p.title) ?? 0;
    if (c >= 2) continue;
    perTitle.set(p.title, c + 1);
    out.push(p);
    if (out.length >= k) break;
  }
  return out;
}
