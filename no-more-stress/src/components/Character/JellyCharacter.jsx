import { useEffect, useRef, useState } from 'react';
import CharacterPlaceholder from './CharacterPlaceholder.jsx';
import useJellyPhysics from './useJellyPhysics.js';
import './JellyCharacter.css';

/**
 * 하나의 캐릭터.
 *  - active(중앙)일 때만 꼬집기/마우스 추적이 켜집니다.
 *  - bounceKey 가 바뀌면(새로 선택되면) 통통 튀는 등장 바운스를 재생합니다.
 *  - 이미지 로드 실패 시 같은 비율의 대체 캐릭터를 그립니다.
 */
export default function JellyCharacter({ character, active, bounceKey }) {
  const { name, image, aspect, pivot, placeholder } = character;
  const [failed, setFailed] = useState(!image);

  const rootRef = useRef(null);
  const bounceRef = useRef(null);
  const lookRef = useRef(null);
  const bodyRef = useRef(null);

  useJellyPhysics({ enabled: active, rootRef, lookRef, bodyRef });

  // 새로 선택되었을 때 바운스 (Web Animations API — 슬라이드 transform 과 독립된 레이어)
  useEffect(() => {
    if (!active || !bounceKey || !bounceRef.current?.animate) return;
    bounceRef.current.animate(
      [
        { transform: 'translateY(0) scale(1, 1)' },
        { transform: 'translateY(0) scale(1.08, 0.9)', offset: 0.18 },
        { transform: 'translateY(-34px) scale(0.94, 1.08)', offset: 0.45 },
        { transform: 'translateY(0) scale(1.06, 0.93)', offset: 0.7 },
        { transform: 'translateY(-6px) scale(0.99, 1.02)', offset: 0.85 },
        { transform: 'translateY(0) scale(1, 1)' },
      ],
      { duration: 720, delay: 160, easing: 'cubic-bezier(0.33, 1, 0.68, 1)' },
    );
  }, [active, bounceKey]);

  return (
    <div
      ref={rootRef}
      className={`jelly ${active ? 'is-active' : ''}`}
      style={{ '--aspect': aspect }}
    >
      <div className="jelly__shadow" aria-hidden="true" />
      <div ref={bounceRef} className="jelly__bounce">
        <div ref={lookRef} className="jelly__look">
          <div
            ref={bodyRef}
            className="jelly__body"
            style={{ transformOrigin: pivot }}
            role={active ? 'img' : undefined}
            aria-label={active ? `${name} — 눌러서 꼬집어 보세요` : undefined}
          >
            {failed ? (
              <CharacterPlaceholder shape={placeholder} label={name} />
            ) : (
              <img
                src={image}
                alt={name}
                draggable="false"
                onError={() => setFailed(true)}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
