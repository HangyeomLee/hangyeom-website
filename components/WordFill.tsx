// 스크롤하면 단어가 하나씩 진해지는 문장 (tara.com 의 문장 효과를 참고).
// CSS 스크롤 애니메이션을 지원하지 않는 브라우저나 '동작 줄이기' 설정에서는 처음부터 진하게 보여요.
export function WordFill({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <p className={`wf ${className}`}>
      {words.map((w, i) => (
        <span key={i} className="w">
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
