// Runs after every render. Turns the dates that Quarto prints (2026-12-26) into
// Bikram Sambat in Nepali (११ पुस २०८३), and other generated numbers into Nepali digits.
// Post text is never touched.

const MONTHS = [
  "वैशाख", "जेठ", "असार", "साउन", "भदौ", "असोज",
  "कात्तिक", "मङ्सिर", "पुस", "माघ", "फागुन", "चैत",
];

// Days in each Bikram Sambat month. Year 2070 began on 14 April 2013.
const FIRST_DAY = Date.UTC(2013, 3, 14);
const DAYS: Record<number, number[]> = {
  2070: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  2071: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2072: [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2073: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2074: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2075: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2076: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2077: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2078: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2079: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2080: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2081: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2082: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2083: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2084: [31, 31, 32, 31, 31, 30, 30, 30, 29, 30, 30, 30],
  2085: [31, 32, 31, 32, 30, 31, 30, 30, 29, 30, 30, 30],
  2086: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
  2087: [31, 31, 32, 31, 31, 31, 30, 30, 29, 30, 30, 30],
  2088: [30, 31, 32, 32, 30, 31, 30, 30, 29, 30, 30, 30],
  2089: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
  2090: [30, 32, 31, 32, 31, 30, 30, 30, 29, 30, 30, 30],
};

const digits = (s: string | number) =>
  String(s).replace(/[0-9]/g, (d) => "०१२३४५६७८९"[Number(d)]);

export function toBikramSambat(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  let left = Math.round((Date.UTC(y, m - 1, d) - FIRST_DAY) / 86400000);
  if (left >= 0) {
    for (const [year, months] of Object.entries(DAYS)) {
      for (let i = 0; i < 12; i++) {
        if (left < months[i]) return `${digits(left + 1)} ${MONTHS[i]} ${digits(year)}`;
        left -= months[i];
      }
    }
  }
  throw new Error(`${iso} is outside the calendar table in scripts/nepali-dates.ts`);
}

function* htmlFiles(dir: string): Generator<string> {
  for (const entry of Deno.readDirSync(dir)) {
    const path = `${dir}/${entry.name}`;
    if (entry.isDirectory) {
      if (entry.name !== "site_libs") yield* htmlFiles(path);
    } else if (entry.name.endsWith(".html")) yield path;
  }
}

if (import.meta.main) {
  const site = Deno.env.get("QUARTO_PROJECT_OUTPUT_DIR") ?? "_site";
  const noPosts = JSON.parse(Deno.readTextFileSync(`${site}/listings.json`))
    .every((listing: { items: string[] }) => listing.items.length === 0);

  for (const file of htmlFiles(site)) {
    const before = Deno.readTextFileSync(file);
    // until the first post, lists say "posts are coming soon"
    const listed = noPosts
      ? before.replace(
        /<div class="listing-no-matching d-none">[^<]*<\/div>/g,
        '<p class="no-posts-yet">लेखहरू चाँडै आउँदैछन्।</p>',
      )
      : before;
    const after = listed
      // dates in listings and under post titles
      .replace(
        /(class="[^"]*\b(?:listing-date|date|date-modified)\b[^"]*"[^>]*>(?:\s*<a [^>]*>)?\s*)(\d{4}-\d{2}-\d{2})(?=\s*<)/g,
        (_, tag, iso) => tag + toBikramSambat(iso),
      )
      // post counts beside categories
      .replace(/(class="quarto-category-count">\()(\d+)/g, (_, tag, n) => tag + digits(n))
      // footnote numbers
      .replace(/(class="footnote-ref"[^>]*><sup>)(\d+)/g, (_, tag, n) => tag + digits(n));
    if (after !== before) Deno.writeTextFileSync(file, after);
  }
}
