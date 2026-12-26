// Everything that talks to Goodreads lives in this file, so the source can be swapped.
//
// Goodreads stopped issuing API keys in 2020 and shut off shelf RSS feeds in October 2026.
// This uses the public "custom widget" that Goodreads offers for embedding a shelf. It is not
// a supported API and can change without notice: if it breaks, fix it here.

const RATING_WORDS = { "did not like it": 1, "it was ok": 2, "liked it": 3, "really liked it": 4, "it was amazing": 5 };

// Newest books on a user's "read" shelf: [{ id, title, author, rating, url, cover }]
export async function fetchReadShelf(userId, { count = 10 } = {}) {
  if (!/^\d+$/.test(String(userId))) throw new Error("Goodreads user ID should be digits only");
  const params = new URLSearchParams({
    shelf: "read", sort: "date_read", order: "d", num_books: String(Math.min(count, 100)),
    show_title: "1", show_author: "1", show_rating: "1", show_cover: "1", cover_size: "medium", show_review: "0", show_tags: "0",
    // Goodreads caches widgets by id and serves stale books for a reused one
    widget_id: String(Date.now()) + Math.floor(Math.random() * 1e6),
  });
  const url = `https://www.goodreads.com/review/custom_widget/${userId}.read?${params}`;
  const res = await fetch(url, { headers: { "User-Agent": "personal-site-bookshelf/1.0" } });
  if (!res.ok) throw new Error(`Goodreads widget returned HTTP ${res.status}`);
  return parseWidget(await res.text());
}

// The widget is a script that writes HTML; pull the HTML out of it and read the books.
export function parseWidget(script) {
  const html = extractHtml(script);
  // Goodreads falls back to a default list when a shelf is missing or private
  if (!/[?&;]shelf=read(?![\w-])/.test(html)) throw new Error("Widget response is not for the read shelf");
  const books = [];
  for (const chunk of html.split(/class="gr_custom_each_container/).slice(1)) {
    const title = match(chunk, /class="gr_custom_title[^"]*"[^>]*>\s*<a[^>]*>([\s\S]*?)<\/a>/);
    const titleHref = match(chunk, /class="gr_custom_title[^"]*"[^>]*>\s*<a[^>]*href="([^"]+)"/);
    const author = match(chunk, /class="gr_custom_author[^"]*"[^>]*>[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>/);
    const stars = match(chunk, /staticStars[^"]*"[^>]*title="([^"]*)"/);
    const id = match(chunk, /\/book\/show\/(\d+)/);
    // cover of the edition on the shelf; the size suffix (._SX98_) is swapped for a larger one
    const img = match(chunk, /<img[^>]*src="(https:\/\/[^"]*\/books\/[^"]+)"/);
    const cover = img && !/nophoto/i.test(img) ? decode(img).replace(/\._S[XY]\d+_\./, "._SY475_.") : null;
    if (!title) continue;
    books.push({
      id: id || null,
      title: clean(title),
      author: clean(author || ""),
      rating: RATING_WORDS[clean(stars || "").toLowerCase()] || null,
      url: id ? `https://www.goodreads.com/book/show/${id}` : titleHref ? decode(titleHref) : null,
      cover,
    });
  }
  return books;
}

function extractHtml(script) {
  const m = /var\s+widget_code\s*=\s*'((?:\\.|[^'\\])*)'/.exec(script) || /document\.write\(\s*'((?:\\.|[^'\\])*)'\s*\)/.exec(script);
  if (!m) {
    if (/gr_custom_each_container/.test(script)) return script; // already plain HTML
    throw new Error("Could not find the widget HTML in the Goodreads response");
  }
  return m[1].replace(/\\(u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|.)/g, (_, c) =>
    c[0] === "u" && c.length === 5 ? String.fromCharCode(parseInt(c.slice(1), 16))
      : c[0] === "x" && c.length === 3 ? String.fromCharCode(parseInt(c.slice(1), 16))
        : ({ n: "\n", t: "\t", r: "" }[c] ?? c));
}

const match = (s, re) => { const m = re.exec(s); return m ? m[1] : null; };
const clean = (s) => decode(s.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
function decode(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (_, e) => {
    const k = e.toLowerCase();
    if (k[0] === "#") return String.fromCodePoint(k[1] === "x" ? parseInt(k.slice(2), 16) : parseInt(k.slice(1), 10));
    return { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " }[k];
  });
}
