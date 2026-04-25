/**
 * Fuzzy search utility for Hisense SalesIQ
 * Uses bigram similarity + alias expansion + token matching
 * so near-matches ("refridgerator", "wacher", "miniled", "sbs") still surface results.
 */

const ALIASES: Record<string, string[]> = {
  // ── TV ──────────────────────────────────────────────────────────
  tv:              ["television", "uled", "qled", "screen", "display"],
  television:      ["tv", "screen"],
  uled:            ["u7q", "u8q", "u6q", "ur9", "uled"],
  qled:            ["q7q", "q6q", "quantum dot", "qled"],
  "mini led":      ["mini-led", "miniLED", "miniled", "mini led"],
  miniled:         ["mini-led", "mini led"],
  "mini-led":      ["mini led", "miniled"],
  "4k":            ["uhd", "ultra hd", "3840"],
  "8k":            ["7680", "8k"],
  "144hz":         ["144 hz", "144hz", "gaming", "high refresh"],
  "120hz":         ["120 hz", "120hz", "gaming"],
  gaming:          ["120hz", "144hz", "vrr", "allm", "freesync", "game mode"],
  dolby:           ["dolby vision", "dolby atmos", "dts"],
  "world cup":     ["fifa", "sponsor", "official"],
  flagship:        ["ur9", "u8q", "flagship", "premium"],

  // ── Cooling ─────────────────────────────────────────────────────
  fridge:          ["refrigerator", "cooling", "freezer", "cold"],
  refrigerator:    ["fridge", "cooling", "freezer"],
  freezer:         ["fridge", "refrigerator", "chest"],
  "french door":   ["multi-door", "multi door", "4-door", "4 door"],
  "multi door":    ["french door", "multi-door"],
  "side by side":  ["side-by-side", "sbs"],
  sbs:             ["side-by-side", "side by side"],
  "bottom freezer":["bottom-mount", "bottom mount"],
  "top mount":     ["top-mount", "top freezer"],
  nofrost:         ["no frost", "no-frost", "frost free"],
  "no frost":      ["nofrost", "frost free"],
  "multi air":     ["multi air flow", "multi-air-flow", "humidity"],
  "twin cooling":  ["twin fan", "multi air flow"],
  "french":        ["multi-door", "french door"],
  "521":           ["521l", "521 l"],
  "615":           ["615l", "615 l"],
  "583":           ["583l", "583 l"],

  // ── Washing ─────────────────────────────────────────────────────
  washer:          ["washing machine", "laundry", "front load", "top load"],
  "washing machine":["washer", "washing", "laundry"],
  wacher:          ["washer", "washing machine"],    // typo
  wahser:          ["washer", "washing machine"],    // typo
  wasing:          ["washing", "washer"],            // typo
  "front load":    ["front-load", "frontload"],
  "top load":      ["top-load", "topload"],
  "washer dryer":  ["washer-dryer", "combo"],
  bldc:            ["bldc inverter", "inverter motor", "direct drive"],
  inverter:        ["inverter", "bldc", "energy saving"],
  "jet wash":      ["quick wash", "speed wash", "express wash"],
  "7kg":           ["7 kg", "7 kilogram"],
  "8kg":           ["8 kg", "8 kilogram"],
  "10kg":          ["10 kg", "10 kilogram"],
  "12kg":          ["12 kg", "12 kilogram"],
  "steam":         ["steam wash", "steam clean"],

  // ── Brand shorthands ────────────────────────────────────────────
  hisense:         ["hisense", "hsnse"],
  samsung:         ["samsung", "samung"],
  lg:              ["lg", "life's good"],
  tcl:             ["tcl"],
  sony:            ["sony", "bravia"],
};

/** Normalise a string: lowercase, symbols→space, collapse whitespace */
function normalize(s: string): string {
  return s
    .toLowerCase()
    .replace(/[_\-\.\/\\]/g, " ")
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Build a set of overlapping bigrams for Dice coefficient */
function bigrams(s: string): Set<string> {
  const n = normalize(s).replace(/\s/g, "");
  const out = new Set<string>();
  for (let i = 0; i < n.length - 1; i++) out.add(n[i] + n[i + 1]);
  return out;
}

function bigramSimilarity(a: string, b: string): number {
  const ba = bigrams(a);
  const bb = bigrams(b);
  if (!ba.size || !bb.size) return 0;
  let common = 0;
  for (const g of ba) if (bb.has(g)) common++;
  return (2 * common) / (ba.size + bb.size);
}

/** Expand a query string into canonical variants via the alias table */
function expandQuery(raw: string): string[] {
  const norm = normalize(raw);
  const expansions = new Set<string>([norm]);
  for (const [alias, targets] of Object.entries(ALIASES)) {
    if (norm === alias || norm.includes(alias) || alias.includes(norm)) {
      for (const t of targets) expansions.add(normalize(t));
    }
  }
  return [...expansions];
}

/**
 * Score a query against a target string.
 * Returns 0–1 where 1 = perfect match, 0 = no relation.
 */
export function fuzzyScore(query: string, target: string): number {
  if (!query.trim()) return 1;
  const nTarget = normalize(target);
  const queries  = expandQuery(query);

  let best = 0;

  for (const q of queries) {
    // Exact contains → max signal
    if (nTarget.includes(q)) { best = 1; break; }

    // Per-token similarity (each query word vs each target word)
    const qTokens = q.split(" ").filter(Boolean);
    const tTokens = nTarget.split(" ").filter(Boolean);

    const tokenScore = qTokens.reduce((sum, qt) => {
      const scores = tTokens.map(tt => {
        if (tt === qt) return 1;
        if (tt.startsWith(qt) || qt.startsWith(tt)) return 0.9;
        return bigramSimilarity(qt, tt);
      });
      return sum + Math.max(0, ...scores);
    }, 0) / qTokens.length;

    // Full-string bigram similarity
    const fullSim = bigramSimilarity(q, nTarget);

    best = Math.max(best, tokenScore, fullSim);
  }

  return best;
}

/**
 * Returns true if query fuzzy-matches target above the threshold.
 * Default threshold 0.32 — tolerates 1–2 character typos and abbreviations.
 */
export function fuzzyMatch(query: string, target: string, threshold = 0.32): boolean {
  if (!query.trim()) return true;
  return fuzzyScore(query, target) >= threshold;
}

/**
 * Sort an array by fuzzy relevance to a query, descending.
 * Items scoring below `threshold` are excluded.
 */
export function fuzzyFilter<T>(
  items: T[],
  query: string,
  getText: (item: T) => string,
  threshold = 0.32,
): T[] {
  if (!query.trim()) return items;
  return items
    .map(item => ({ item, score: fuzzyScore(query, getText(item)) }))
    .filter(x => x.score >= threshold)
    .sort((a, b) => b.score - a.score)
    .map(x => x.item);
}
