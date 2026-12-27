// 서재. Dec 24에 본인이 말하거나 기획서에서 체크한 책이에요.
// 영어 제목(en)은 영어판 제목을 확실히 아는 책에만 넣었어요. 없으면 영어 화면에서도 한국어 제목이 보여요.
// 나중에는 Supabase books 테이블에서 읽어 오게 바꿀 거예요 (supabase/schema.sql).

export type Shelf = "novel" | "thinking" | "behavior";

export type Book = {
  ko: string;
  en?: string;
  author: { ko: string; en: string };
  shelf: Shelf;
  status: "reading" | "read";
  cover?: string; // public/covers/ 안의 파일 이름 (예: "siddhartha.jpg"). 없으면 글자 표지가 나와요.
};

const hesse = { ko: "헤르만 헤세", en: "Hermann Hesse" };
const murakami = { ko: "무라카미 하루키", en: "Haruki Murakami" };
const higashino = { ko: "히가시노 게이고", en: "Keigo Higashino" };
const deBotton = { ko: "알랭 드 보통", en: "Alain de Botton" };

export const books: Book[] = [
  { ko: "싯다르타", en: "Siddhartha", author: hesse, shelf: "novel", status: "reading" },

  // 소설
  { ko: "데미안", en: "Demian", author: hesse, shelf: "novel", status: "read" },
  { ko: "왜 나는 너를 사랑하는가", en: "Essays in Love", author: deBotton, shelf: "novel", status: "read" },
  { ko: "상실의 시대", en: "Norwegian Wood", author: murakami, shelf: "novel", status: "read" },
  { ko: "1Q84", en: "1Q84", author: murakami, shelf: "novel", status: "read" },
  {
    ko: "세계의 끝과 하드보일드 원더랜드",
    en: "Hard-Boiled Wonderland and the End of the World",
    author: murakami,
    shelf: "novel",
    status: "read",
  },
  { ko: "용의자 X의 헌신", en: "The Devotion of Suspect X", author: higashino, shelf: "novel", status: "read" },
  { ko: "녹나무의 파수꾼", author: higashino, shelf: "novel", status: "read" },
  { ko: "녹나무의 여신", author: higashino, shelf: "novel", status: "read" },
  { ko: "변신", author: higashino, shelf: "novel", status: "read" },
  { ko: "네가 누군가를 죽였다", author: higashino, shelf: "novel", status: "read" },
  { ko: "연애의 행방", author: higashino, shelf: "novel", status: "read" },
  { ko: "가면산장 살인사건", author: higashino, shelf: "novel", status: "read" },
  {
    ko: "오늘 밤, 세계에서 이 사랑이 사라진다 해도",
    en: "Even If This Love Disappears from the World Tonight",
    author: { ko: "이치조 미사키", en: "Misaki Ichijo" },
    shelf: "novel",
    status: "read",
  },
  { ko: "어린 왕자", en: "The Little Prince", author: { ko: "생텍쥐페리", en: "Antoine de Saint-Exupéry" }, shelf: "novel", status: "read" },
  { ko: "아몬드", en: "Almond", author: { ko: "손원평", en: "Won-pyung Sohn" }, shelf: "novel", status: "read" },
  {
    ko: "달러구트 꿈 백화점",
    en: "The Dallergut Dream Department Store",
    author: { ko: "이미예", en: "Miye Lee" },
    shelf: "novel",
    status: "read",
  },

  // 에세이와 생각
  { ko: "사랑의 기술", en: "The Art of Loving", author: { ko: "에리히 프롬", en: "Erich Fromm" }, shelf: "thinking", status: "read" },
  { ko: "불안", en: "Status Anxiety", author: deBotton, shelf: "thinking", status: "read" },
  { ko: "노마드랜드", en: "Nomadland", author: { ko: "제시카 브루더", en: "Jessica Bruder" }, shelf: "thinking", status: "read" },
  { ko: "위스키 성지여행", author: murakami, shelf: "thinking", status: "read" },
  {
    ko: "미움받을 용기",
    en: "The Courage to Be Disliked",
    author: { ko: "기시미 이치로 · 고가 후미타케", en: "Ichiro Kishimi & Fumitake Koga" },
    shelf: "thinking",
    status: "read",
  },

  // 사람과 행동
  { ko: "설득의 심리학", en: "Influence", author: { ko: "로버트 치알디니", en: "Robert Cialdini" }, shelf: "behavior", status: "read" },
  {
    ko: "생각에 관한 생각",
    en: "Thinking, Fast and Slow",
    author: { ko: "대니얼 카너먼", en: "Daniel Kahneman" },
    shelf: "behavior",
    status: "read",
  },
  {
    ko: "넛지",
    en: "Nudge",
    author: { ko: "리처드 탈러 · 캐스 선스타인", en: "Richard Thaler & Cass Sunstein" },
    shelf: "behavior",
    status: "read",
  },
  { ko: "아주 작은 습관의 힘", en: "Atomic Habits", author: { ko: "제임스 클리어", en: "James Clear" }, shelf: "behavior", status: "read" },
  {
    ko: "데일 카네기 인간관계론",
    en: "How to Win Friends and Influence People",
    author: { ko: "데일 카네기", en: "Dale Carnegie" },
    shelf: "behavior",
    status: "read",
  },
  { ko: "사피엔스", en: "Sapiens", author: { ko: "유발 하라리", en: "Yuval Noah Harari" }, shelf: "behavior", status: "read" },
];

export function bookTitle(b: Book, lang: "en" | "ko") {
  return lang === "en" && b.en ? b.en : b.ko;
}

// 책마다 바뀌지 않는 짧은 id. 표지 파일 이름과 화면 전환 이름에 써요.
export function slugOf(s: string) {
  let h = 0;
  for (const ch of s) h = (h * 33 + ch.codePointAt(0)!) >>> 0;
  return h.toString(36);
}
