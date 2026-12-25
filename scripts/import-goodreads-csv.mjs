// Turns a Goodreads library export into data/goodreads-details.json.
//   node scripts/import-goodreads-csv.mjs ~/Downloads/goodreads_library_export.csv
//
// The raw export can hold private notes and reviews, so it stays out of the repo
// (*.csv is git-ignored). Only these fields are kept, for books on the "read" shelf:
// id, title, author, pages, rating, dateRead.
import { readFile, writeFile } from "node:fs/promises";

const file = process.argv[2];
if (!file) { console.error("Usage: node scripts/import-goodreads-csv.mjs <goodreads_library_export.csv>"); process.exit(1); }

// RFC 4180 CSV: quoted fields may hold commas, quotes ("") and newlines
function parseCsv(text) {
  const rows = []; let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); rows.push(row); row = []; field = "";
    } else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.some((f) => f !== ""));
}

const [head, ...rows] = parseCsv((await readFile(file, "utf8")).replace(/^﻿/, ""));
const col = (name) => { const i = head.indexOf(name); if (i < 0) throw new Error(`Column "${name}" not found; is this a Goodreads export?`); return i; };
const C = { id: col("Book Id"), title: col("Title"), author: col("Author"), rating: col("My Rating"), pages: col("Number of Pages"), dateRead: col("Date Read"), shelf: col("Exclusive Shelf") };

const books = rows
  .filter((r) => r[C.shelf] === "read")
  .map((r) => {
    const d = /^(\d{4})\/(\d{1,2})\/(\d{1,2})$/.exec(r[C.dateRead] || "");
    return {
      id: r[C.id] || null,
      title: r[C.title],
      author: r[C.author],
      pages: Number(r[C.pages]) || null,
      rating: Number(r[C.rating]) || null, // 0 means not rated
      dateRead: d ? `${d[1]}-${d[2].padStart(2, "0")}-${d[3].padStart(2, "0")}` : null,
    };
  });

await writeFile(new URL("../data/goodreads-details.json", import.meta.url), JSON.stringify({ books }, null, 2) + "\n");
console.log(`Saved details for ${books.length} read books to data/goodreads-details.json`);
