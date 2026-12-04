import './DisplayTitle.css';

/**
 * NO MORE / STRESS 디스플레이 타이틀.
 * 글자마다 미세하게 다른 각도·높이를 주어 손으로 오려 붙인 듯한 그래픽 느낌을 냅니다.
 * [회전(deg), 세로 이동(em), 세로 비율]
 */
const LINES = [
  {
    text: 'NO MORE',
    className: 'display-title__line--top',
    tweaks: [[-4, 0.02, 1], [3, -0.03, 1.04], [0, 0, 1], [-3, 0.03, 1.02], [2, -0.02, 0.98], [-2, 0.02, 1.05], [4, 0, 1]],
  },
  {
    text: 'STRESS',
    className: 'display-title__line--bottom',
    tweaks: [[-7, 0.03, 1.02], [2, -0.04, 1.06], [-1, 0.02, 0.98], [4, -0.02, 1.04], [-4, 0.03, 1], [6, 0.01, 1.03]],
  },
];

export default function DisplayTitle() {
  return (
    <h1 className="display-title" aria-label="NO MORE STRESS">
      {LINES.map(({ text, className, tweaks }) => (
        <span key={text} className={`display-title__line ${className}`} aria-hidden="true">
          {Array.from(text).map((ch, i) => {
            if (ch === ' ') return <span key={i} className="display-title__space" />;
            const [r, y, sy] = tweaks[i] ?? [0, 0, 1];
            return (
              <span
                key={i}
                className="display-title__char"
                style={{ '--r': `${r}deg`, '--y': `${y}em`, '--sy': sy, '--i': i }}
              >
                {ch}
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}
