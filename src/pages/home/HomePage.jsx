import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DisplayTitle from '../../components/DisplayTitle/DisplayTitle.jsx';
import CharacterCarousel from '../../components/CharacterCarousel/CharacterCarousel.jsx';
import CustomPanel from '../../components/CustomPanel/CustomPanel.jsx';
import HoverText from '../../components/HoverText/HoverText.jsx';
import './HomePage.css';

export default function HomePage() {
  const navigate = useNavigate();
  const [customOpen, setCustomOpen] = useState(false);
  const [character, setCharacter] = useState(null);

  // 선택된 캐릭터 — 추후 진단/게임 페이지로 전달할 때 사용
  const handleChange = useCallback((c) => setCharacter(c), []);

  return (
    <section className="home">
      <DisplayTitle />

      {/* START → 서비스 흐름의 첫 단계인 스트레스 진단(/analyze)으로 이동 */}
      <button
        type="button"
        className="home__start hover-target"
        onClick={() => navigate('/analyze', { state: { characterId: character?.id } })}
      >
        <HoverText text="START" className="hover-text--center" />
      </button>

      <CharacterCarousel onChange={handleChange} onCustom={() => setCustomOpen(true)} />

      <CustomPanel open={customOpen} onClose={() => setCustomOpen(false)} character={character} />
    </section>
  );
}
