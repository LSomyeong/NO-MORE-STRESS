/**
 * 캐릭터 데이터
 * ---------------------------------------------------------
 * 실제 이미지가 준비되면 public/images/ 에 같은 이름으로 넣거나 image 경로만 바꾸면 됩니다.
 * 이미지가 없으면 같은 비율(aspect)의 대체 캐릭터가 표시되어 레이아웃이 유지됩니다.
 *
 * - id      : 고유 키
 * - name    : 캐릭터 이름 (접근성 라벨 / CUSTOM 패널 표시)
 * - image   : 이미지 경로 (public 기준)
 * - aspect  : 이미지 가로/세로 비율 (width / height) — 이미지 원본 비율에 맞추세요
 * - pivot   : 몸통 변형 기준점 (CSS transform-origin). 몸통 중심이 아래쪽이면 '50% 75%' 등
 * - placeholder : 이미지가 없을 때 그리는 대체 실루엣 형태 (round | tall | wide)
 */
export const CHARACTERS = [
  {
    id: 'character-01',
    name: 'CHARACTER 01',
    image: '/images/character-01.png',
    aspect: 3 / 4,
    pivot: '50% 78%',
    placeholder: 'round',
  },
  {
    id: 'character-02',
    name: 'CHARACTER 02',
    image: '/images/character-02.png',
    aspect: 3 / 4,
    pivot: '50% 78%',
    placeholder: 'tall',
  },
  {
    id: 'character-03',
    name: 'CHARACTER 03',
    image: '/images/character-03.png',
    aspect: 3 / 4,
    pivot: '50% 78%',
    placeholder: 'wide',
  },
];

/** 처음 중앙에 표시할 캐릭터 인덱스 (레퍼런스: 가운데 캐릭터) */
export const DEFAULT_CHARACTER_INDEX = 1;
