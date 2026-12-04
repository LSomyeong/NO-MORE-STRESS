import { useCallback, useEffect, useState } from 'react';
import JellyCharacter from '../Character/JellyCharacter.jsx';
import HoverText from '../HoverText/HoverText.jsx';
import { CHARACTERS, DEFAULT_CHARACTER_INDEX } from '../../data/characters.js';
import './CharacterCarousel.css';

/** i번째 캐릭터의 슬롯 위치: 0 = 중앙, -1 = 왼쪽, 1 = 오른쪽, 그 외 = 숨김 */
function getSlot(i, active, n) {
  let s = (((i - active) % n) + n) % n;
  if (s > n / 2) s -= n;
  return s;
}

export default function CharacterCarousel({ characters = CHARACTERS, onCustom, onChange }) {
  const n = characters.length;
  const [active, setActive] = useState(Math.min(DEFAULT_CHARACTER_INDEX, n - 1));
  const [prevActive, setPrevActive] = useState(null);
  const [bounceKey, setBounceKey] = useState(0);

  const select = useCallback(
    (next) => {
      setPrevActive(active);
      setActive(((next % n) + n) % n);
      setBounceKey((k) => k + 1);
    },
    [n, active],
  );
  const go = useCallback((dir) => select(active + dir), [active, select]);

  useEffect(() => {
    onChange?.(characters[active]);
  }, [active, characters, onChange]);

  // 키보드 ← → (입력 중이거나 모달이 열려 있을 때는 무시)
  useEffect(() => {
    const onKey = (e) => {
      if (document.body.classList.contains('is-scroll-locked')) return;
      if (e.target.closest?.('input, textarea, [contenteditable="true"]')) return;
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go]);

  const slots = characters.map((_, i) => getSlot(i, active, n));

  // 반대편 끝으로 넘어가는 캐릭터는 중앙을 가로지르지 않고 페이드로 재등장
  const wrapping = characters.map(
    (_, i) => prevActive !== null && Math.abs(slots[i] - getSlot(i, prevActive, n)) > 1,
  );

  const current = characters[active];

  return (
    <section className="carousel" aria-roledescription="carousel" aria-label="캐릭터 선택">
      <div className="carousel__stage">
        {characters.map((c, i) => {
          const slot = slots[i];
          const isCenter = slot === 0;
          const isSide = Math.abs(slot) === 1;
          return (
            <div
              key={c.id}
              className={[
                'carousel__item',
                isCenter && 'is-center',
                isSide && 'is-side',
                !isCenter && !isSide && 'is-hidden',
                wrapping[i] && 'is-wrapping',
              ]
                .filter(Boolean)
                .join(' ')}
              style={{ '--slot': slot }}
              aria-hidden={!isCenter}
            >
              <JellyCharacter character={c} active={isCenter} bounceKey={isCenter ? bounceKey : 0} />
              {isSide && (
                <button
                  type="button"
                  className="carousel__pick"
                  onClick={() => select(i)}
                  aria-label={`${c.name} 선택`}
                  tabIndex={-1}
                />
              )}
            </div>
          );
        })}

        <button
          type="button"
          className="carousel__arrow carousel__arrow--prev"
          onClick={() => go(-1)}
          aria-label="이전 캐릭터"
        >
          <svg viewBox="0 0 50 70" aria-hidden="true">
            <path d="M50 0 L0 35 L50 70 Z" />
          </svg>
        </button>
        <button
          type="button"
          className="carousel__arrow carousel__arrow--next"
          onClick={() => go(1)}
          aria-label="다음 캐릭터"
        >
          <svg viewBox="0 0 50 70" aria-hidden="true">
            <path d="M0 0 L50 35 L0 70 Z" />
          </svg>
        </button>
      </div>

      <p className="sr-only" aria-live="polite">
        {current.name} 선택됨
      </p>

      <button type="button" className="carousel__custom hover-target" onClick={() => onCustom?.(current)}>
        <HoverText text="CUSTOM" className="hover-text--center" />
      </button>
    </section>
  );
}
