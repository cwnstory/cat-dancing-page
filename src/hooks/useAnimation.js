import { useState, useEffect, useCallback } from 'react';

export const useAnimation = () => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(1);

  const toggleAnimation = useCallback(() => {
    setIsAnimating(prev => !prev);
  }, []);

  const startAnimation = useCallback(() => {
    setIsAnimating(true);
  }, []);

  const stopAnimation = useCallback(() => {
    setIsAnimating(false);
  }, []);

  const changeSpeed = useCallback((speed) => {
    setAnimationSpeed(speed);
  }, []);

  useEffect(() => {
    if (isAnimating) {
      document.documentElement.style.setProperty('--animation-speed', `${animationSpeed}s`);
    }
  }, [isAnimating, animationSpeed]);

  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.code === 'Space') {
        event.preventDefault();
        toggleAnimation();
      }
      if (event.code === 'Escape') {
        stopAnimation();
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [toggleAnimation, stopAnimation]);

  return {
    isAnimating,
    animationSpeed,
    toggleAnimation,
    startAnimation,
    stopAnimation,
    changeSpeed
  };
};