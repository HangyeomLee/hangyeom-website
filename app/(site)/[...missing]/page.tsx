import { notFound } from "next/navigation";

// 루트 레이아웃이 둘(공개, 관리자)이라, 없는 주소는 여기서 받아 공개 디자인의 404로 보내요.
export default function Missing() {
  notFound();
}
