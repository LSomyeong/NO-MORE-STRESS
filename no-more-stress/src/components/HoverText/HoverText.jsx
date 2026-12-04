import './HoverText.css';

/**
 * 글자 단위 마이크로 인터랙션 텍스트.
 * 부모(.hover-target 또는 자기 자신)에 hover/focus 되면
 *  - 살짝 커지고 (scale)
 *  - 글자가 순차적으로 가볍게 흔들리며
 *  - 색상이 포인트 컬러(#ACA0CC)로 바뀝니다.
 * 스크린리더는 원문 한 덩어리로 읽도록 aria-label 처리.
 */
export default function HoverText({ text, className = '', as: Tag = 'span' }) {
  return (
    <Tag className={`hover-text ${className}`} aria-label={text}>
      {Array.from(text).map((ch, i) => (
        <span
          key={i}
          className="hover-text__char"
          aria-hidden="true"
          style={{ '--i': i, '--dir': i % 2 === 0 ? 1 : -1 }}
        >
          {ch === ' ' ? ' ' : ch}
        </span>
      ))}
    </Tag>
  );
}
