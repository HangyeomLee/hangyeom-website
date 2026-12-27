import { ViewTransition, type ReactNode } from "react";

// 화면 전환: 다음 페이지가 종이 한 장 넘기듯 오른쪽에서 들어와요.
// "← 뒤로" 링크(transitionTypes nav-back)일 때는 반대 방향이에요.
// 브라우저 뒤로 가기 버튼은 React가 애니메이션을 건너뛰어요 (스크롤 복원 때문).
export function PageTurn({ children }: { children: ReactNode }) {
  return (
    <ViewTransition
      enter={{ "nav-back": "turn-back", default: "turn" }}
      exit={{ "nav-back": "turn-back", default: "turn" }}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}
