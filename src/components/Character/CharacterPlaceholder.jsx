/**
 * 이미지 파일이 아직 없을 때 쓰는 대체 캐릭터 (같은 비율의 영역 유지).
 * 눈동자는 CSS 변수 --look-x / --look-y 로 마우스를 따라갑니다.
 */
const SHAPES = {
  round: { rx: 108, ry: 128, cy: 250 },
  tall: { rx: 96, ry: 150, cy: 240 },
  wide: { rx: 128, ry: 118, cy: 262 },
};

export default function CharacterPlaceholder({ shape = 'round', label }) {
  const { rx, ry, cy } = SHAPES[shape] ?? SHAPES.round;
  const eyeY = cy - ry * 0.32;
  const eyeDX = rx * 0.34;

  return (
    <svg className="char-placeholder" viewBox="0 0 300 400" role="img" aria-label={label}>
      {/* ears */}
      <ellipse cx={150 - rx * 0.62} cy={cy - ry * 0.86} rx="30" ry="34" className="char-placeholder__body" />
      <ellipse cx={150 + rx * 0.62} cy={cy - ry * 0.86} rx="30" ry="34" className="char-placeholder__body" />
      {/* body */}
      <ellipse cx="150" cy={cy} rx={rx} ry={ry} className="char-placeholder__body" />
      {/* belly highlight */}
      <ellipse cx="150" cy={cy + ry * 0.3} rx={rx * 0.55} ry={ry * 0.45} className="char-placeholder__belly" />
      {/* feet */}
      <ellipse cx={150 - rx * 0.42} cy={cy + ry - 6} rx="24" ry="12" className="char-placeholder__body" />
      <ellipse cx={150 + rx * 0.42} cy={cy + ry - 6} rx="24" ry="12" className="char-placeholder__body" />

      {/* eyes */}
      <g className="char-placeholder__eyes">
        {[-1, 1].map((s) => (
          <g key={s} transform={`translate(${150 + s * eyeDX} ${eyeY})`}>
            <ellipse rx="15" ry="17" className="char-placeholder__eye-white" />
            <circle r="8" className="char-placeholder__pupil" />
          </g>
        ))}
      </g>
      {/* mouth */}
      <path
        d={`M${150 - 10} ${eyeY + 34} q10 9 20 0`}
        className="char-placeholder__mouth"
      />
    </svg>
  );
}
