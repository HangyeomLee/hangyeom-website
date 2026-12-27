import { permanentRedirect } from "next/navigation";

// 서재는 블로그 안의 "책장" 칸으로 옮겼어요. 예전 주소로 들어오면 그쪽으로 보내요.
export default function Library() {
  permanentRedirect("/blog/books");
}
