import catSvg from '../assets/images/cat.svg';
import '../styles/animations.css';
import { useAnimation } from '../hooks/useAnimation';

const DancingCat = () => {
  const {
    isAnimating,
    animationSpeed,
    toggleAnimation,
    changeSpeed
  } = useAnimation();

  return (
    <div className="dancing-cat-container">
      <h1 className="title">🐱 Dancing Cat 🐱</h1>

      <div className="cat-stage">
        <img
          src={catSvg}
          alt="Dancing Cat"
          className={`cat ${isAnimating ? 'dancing' : ''}`}
        />
      </div>

      <div className="controls">
        <button
          className="dance-button"
          onClick={toggleAnimation}
        >
          {isAnimating ? '⏸️ Stop Dancing' : '💃 Start Dancing'}
        </button>

        <div className="speed-controls">
          <label htmlFor="speed">Animation Speed:</label>
          <input
            id="speed"
            type="range"
            min="0.5"
            max="3"
            step="0.5"
            value={animationSpeed}
            onChange={(e) => changeSpeed(parseFloat(e.target.value))}
            className="speed-slider"
          />
          <span className="speed-value">{animationSpeed}x</span>
        </div>
      </div>

      <div className="description">
        <p>Click the button to make the cat dance! 🕺</p>
        <p className="keyboard-hint">Keyboard shortcuts: Space to toggle, Esc to stop</p>
      </div>
    </div>
  );
};

export default DancingCat;