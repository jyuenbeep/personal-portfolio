// Daily bookshelf update: writes data/books.json for the Reading section.
//   GOODREADS_USER_ID=12345678 node scripts/update-books.mjs
//
// 1. Newest books from the Goodreads "read" shelf (scripts/goodreads.mjs)
// 2. Page counts and dates finished from data/goodreads-details.json (made from the
//    Goodreads library export by scripts/import-goodreads-csv.mjs)
// 3. For new books not in the export yet, page counts from Open Library, only on a confident match
// If anything fails or comes back empty, the last good data/books.json is left as it is.
import { readFile, writeFile } from "node:fs/promises";
import { fetchReadShelf } from "./goodreads.mjs";

const OUT = new URL("../data/books.json", import.meta.url);
const DETAILS = new URL("../data/goodreads-details.json", import.meta.url);
const COUNT = 10;

const readJson = async (url, fallback) => { try { return JSON.parse(await readFile(url, "utf8")); } catch { return fallback; } };
export const norm = (s) => String(s || "").toLowerCase().replace(/\(.*?\)/g, "").split(":")[0].normalize("NFKD").replace(/[^a-z0-9]+/g, " ").trim();
const lastName = (a) => norm(a).split(" ").pop();
const keyOf = (b) => norm(b.title) + "|" + lastName(b.author);

async function openLibraryPages(title, author) {
  const q = new URLSearchParams({ title: norm(title), author: lastName(author), fields: "title,author_name,number_of_pages_median", limit: "5" });
  const res = await fetch("https://openlibrary.org/search.json?" + q, { headers: { "User-Agent": "personal-site-bookshelf/1.0" } });
  if (!res.ok) return null;
  const { docs = [] } = await res.json();
  const hit = docs.find((d) => norm(d.title) === norm(title) && (d.author_name || []).some((a) => lastName(a) === lastName(author)) && d.number_of_pages_median > 0);
  return hit ? hit.number_of_pages_median : null;
}

async function main() {
  const userId = process.env.GOODREADS_USER_ID;
  if (!userId) { console.log("GOODREADS_USER_ID is not set; leaving data/books.json alone."); return; }

  const previous = await readJson(OUT, { updatedAt: null, books: [] });
  const details = await readJson(DETAILS, { books: [] });
  const byId = new Map(details.books.filter((b) => b.id).map((b) => [String(b.id), b]));
  const byKey = new Map(details.books.map((b) => [keyOf(b), b]));
  const before = new Map(previous.books.map((b) => [b.id || keyOf(b), b]));

  let shelf;
  try { shelf = await fetchReadShelf(userId, { count: COUNT }); }
  catch (err) { console.error("Goodreads fetch failed; keeping the last good shelf.", err.message); process.exitCode = 1; return; }
  if (!shelf.length) { console.error("Goodreads returned no books; keeping the last good shelf."); process.exitCode = 1; return; }

  const books = [];
  for (const b of shelf.slice(0, COUNT)) {
    const extra = (b.id && byId.get(b.id)) || byKey.get(keyOf(b)) || {};
    const old = before.get(b.id || keyOf(b)) || {};
    let pages = extra.pages || old.pages || null;
    if (!pages) { try { pages = await openLibraryPages(b.title, b.author); } catch { pages = null; } }
    books.push({
      id: b.id,
      title: b.title,
      author: b.author,
      pages,
      rating: b.rating || extra.rating || null,
      dateRead: extra.dateRead || old.dateRead || null,
      url: b.url,
    });
  }

  if (JSON.stringify(books) === JSON.stringify(previous.books)) { console.log("Shelf unchanged."); return; }
  await writeFile(OUT, JSON.stringify({ updatedAt: new Date().toISOString().replace(/\.\d+Z$/, "Z"), books }, null, 2) + "\n");
  console.log(`Wrote ${books.length} books.`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
