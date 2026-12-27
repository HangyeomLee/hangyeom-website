// 서재 책 표지를 웹에서 받아 public/covers/ 에 저장하고 lib/covers.json 에 적어요.
// 실행: npx tsx scripts/fetch-covers.ts        (이미 받은 표지는 건너뛰어요)
//       npx tsx scripts/fetch-covers.ts --force (전부 다시 받기)
// 출처: Google Books API (키 없이 쓸 수 있어요), 막히면 Open Library. 한국어판을 먼저 찾고, 없으면 영어판을 찾아요.
// 받은 뒤에는 꼭 public/covers/ 를 열어서 맞는 책인지 눈으로 확인하세요. 틀리면 그 파일을 지우고
// 원하는 표지 사진을 같은 이름으로 넣으면 돼요.
import { writeFile, readFile, mkdir, access } from "node:fs/promises";
import path from "node:path";
import { books, slugOf, type Book } from "../lib/books";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const coverDir = path.join(root, "public", "covers");
const mapFile = path.join(root, "lib", "covers.json");
const force = process.argv.includes("--force");

type Volume = { volumeInfo?: { title?: string; authors?: string[]; imageLinks?: Record<string, string> } };

async function search(q: string): Promise<string | null> {
  const url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(q)}&maxResults=5&printType=books`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Google Books ${res.status}`);
  const data = (await res.json()) as { items?: Volume[] };
  for (const item of data.items ?? []) {
    const links = item.volumeInfo?.imageLinks;
    const img = links?.extraLarge ?? links?.large ?? links?.medium ?? links?.thumbnail;
    if (img) return img.replace(/^http:/, "https:").replace("&edge=curl", "") + "&fife=w600";
  }
  return null;
}

// 예비 출처: Google Books가 막히면(429) Open Library에서 영어판 표지를 찾아요. 제목이 정확히 같은 책만 써요.
async function openLibrary(b: Book): Promise<string | null> {
  if (!b.en) return null;
  const params = new URLSearchParams({ title: b.en, author: b.author.en.split(" & ")[0], fields: "title,cover_i", limit: "10" });
  const res = await fetch(`https://openlibrary.org/search.json?${params}`);
  if (!res.ok) throw new Error(`Open Library ${res.status}`);
  const data = (await res.json()) as { docs?: { title?: string; cover_i?: number }[] };
  const want = b.en.toLowerCase();
  const hit = (data.docs ?? []).find((d) => d.cover_i && d.title?.toLowerCase().split(":")[0].trim() === want);
  return hit ? `https://covers.openlibrary.org/b/id/${hit.cover_i}-L.jpg` : null;
}

let googleBlocked = false;

async function findCover(b: Book) {
  const tries = [`intitle:${b.ko} inauthor:${b.author.ko.split(" · ")[0]}`, b.en ? `intitle:${b.en} inauthor:${b.author.en.split(" & ")[0]}` : null];
  for (const q of tries) {
    if (!q || googleBlocked) continue;
    try {
      const img = await search(q);
      if (img) return img;
    } catch (e) {
      console.warn(`${(e as Error).message}: Open Library로 넘어가요`);
      googleBlocked = true;
    }
  }
  return openLibrary(b);
}

async function exists(p: string) {
  try { await access(p); return true; } catch { return false; }
}

async function main() {
  await mkdir(coverDir, { recursive: true });
  const map: Record<string, string> = JSON.parse(await readFile(mapFile, "utf8").catch(() => "{}"));
  const missing: string[] = [];
  for (const b of books) {
    const id = slugOf(b.ko);
    const file = `${id}.jpg`;
    if (!force && map[id] && (await exists(path.join(coverDir, map[id])))) continue;
    try {
      const img = await findCover(b);
      if (!img) { missing.push(b.ko); continue; }
      const res = await fetch(img);
      const buf = Buffer.from(await res.arrayBuffer());
      if (!res.ok || buf.length < 3000) { missing.push(b.ko); continue; } // 아주 작은 파일은 "표지 없음" 그림이라 버려요
      await writeFile(path.join(coverDir, file), buf);
      map[id] = file;
      console.log(`✓ ${b.ko} → public/covers/${file}`);
    } catch (e) {
      missing.push(`${b.ko} (${(e as Error).message})`);
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  await writeFile(mapFile, JSON.stringify(map, null, 2) + "\n");
  console.log(`\n표지 ${Object.keys(map).length}권 저장. 못 찾은 책 ${missing.length}권:`);
  for (const m of missing) console.log(`  - ${m}`);
}

main();
