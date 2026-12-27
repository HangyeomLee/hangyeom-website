import fs from "node:fs";
import path from "node:path";

// 이름 옆 아바타. public/avatar.png (또는 avatar.webp) 를 넣으면 그 그림이 나와요.
// 아이폰에서 내 미모티콘을 스티커로 저장해 넣는 걸 생각했어요. 파일이 없으면 임시 그림(누구도 닮지 않은 얼굴)을 보여 줘요.
function findAvatar() {
  for (const f of ["avatar.png", "avatar.webp", "avatar.jpg"]) {
    if (fs.existsSync(path.join(process.cwd(), "public", f))) return `/${f}`;
  }
  return null;
}

export function Avatar({ label }: { label: string }) {
  const src = findAvatar();
  return (
    <span className="avatar" role="img" aria-label={label}>
      {src ? (
        <img src={src} alt="" />
      ) : (
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="60" fill="#dfe6ff" />
          <path d="M28 120c2-22 15-34 32-34s30 12 32 34z" fill="#1f47d6" />
          <circle cx="60" cy="56" r="25" fill="#f3d9c2" />
          <path d="M34 52c0-18 12-28 27-28 14 0 25 9 25 25-6-6-14-9-24-9-11 0-20 4-28 12z" fill="#1d1d1b" />
          <circle cx="51" cy="58" r="2.6" fill="#1d1d1b" />
          <circle cx="69" cy="58" r="2.6" fill="#1d1d1b" />
          <path d="M52 67c5 4 11 4 16 0" stroke="#1d1d1b" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </svg>
      )}
      <span className="avatar-wave" aria-hidden="true">👋</span>
    </span>
  );
}
