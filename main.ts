// One reusable spreadsheet formula, with example, when-to-use and traps.
import { mkdirSync, writeFileSync } from "node:fs";
const entry = `FORMULA (Google Sheets, paste in D2):
=QUERY(A2:C,"select A,sum(C) where B='paid' group by A order by sum(C) desc label A'Customer',sum(C)'Paid total'",0)

EXAMPLE
Customer | Status | Amount
Ana      | paid   | 120
Ben      | unpaid | 80
Ana      | paid   | 30
Ben      | paid   | 50
-> Ana 150 / Ben 50 (unpaid rows excluded, sorted high to low)

WHEN TO USE
You re-pivot the same sales/expense log every week or month: this one cell rebuilds the per-customer paid totals instantly when rows are added, no pivot table to refresh or re-drag.

ERROR CHECKLIST
- Amounts stored as text ("120" with a leading apostrophe) sum to 0: reformat column C as numbers.
- Status must match exactly: "Paid" or "paid " (trailing space) is silently excluded.
- Keep the range A2:C open-ended so new rows are included; a fixed A2:C100 drops later rows.
- Leave the cells below/right of the formula empty, or Sheets reports #REF! (array result was not expanded).
- In Excel there is no QUERY: use a PivotTable or SUMIFS per customer instead.`;
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(dir + "/entry.txt", entry + "\n");
console.log(entry);
