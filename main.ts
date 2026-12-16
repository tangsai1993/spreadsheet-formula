// Weekly totals without rebuilding a pivot table every time.
// Pure Node entry: writes entry.txt and prints the same text.
import { mkdirSync, writeFileSync } from "node:fs";

const lines = [
  "PASTE THIS IN GOOGLE SHEETS CELL D2:",
  "=QUERY(A2:C,\"select A,sum(C) where B='paid' group by A order by sum(C) desc label A'Customer',sum(C)'Paid total'\",0)",
  "",
  "WHAT IT DOES",
  "Columns A/B/C are Customer / Status / Amount. The formula keeps",
  "only rows whose status is paid, groups them by customer, sums the",
  "amounts, and sorts the biggest payer first. Add new rows at the",
  "bottom and the totals update on their own — nothing to refresh.",
  "",
  "TINY EXAMPLE",
  "Ana paid 120, Ben unpaid 80, Ana paid 30, Ben paid 50",
  "Result: Ana 150, then Ben 50. The unpaid row never counts.",
  "",
  "GOTCHAS THAT EAT THE HOUR YOU SAVED",
  "1. Amounts typed as text sum to zero; format column C as numbers.",
  "2. Status matching is exact: Paid or 'paid ' with a trailing",
  "   space is skipped without any warning.",
  "3. Keep the range open-ended (A2:C), not A2:C100, or later rows",
  "   silently fall out of the totals.",
  "4. Leave the cells under and beside D2 empty; the result spills",
  "   into them and Sheets shows #REF! when blocked.",
  "5. Excel has no QUERY function; there, use SUMIFS per customer.",
];

const text = lines.join("\n");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", text + "\n");
console.log(text);
