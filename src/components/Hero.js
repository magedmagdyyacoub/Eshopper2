import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import '../styles/Hero.css';

const Hero = ({ backgroundImage }) => {
  const { darkMode, language } = useContext(ThemeContext);

  const phrase = language === 'ar'
    ? 'اكتشف الأفضل، تسوّق بذكاء!'
    : 'Discover the best. Shop smart!';

  const buttonText = language === 'ar' ? 'ابدأ الآن' : 'Start Now';

  return (
    <div
      className={`hero-section ${darkMode ? 'dark' : 'light'}`}
      style={{
        backgroundImage: `url(${backgroundImage})`
      }}
    >
      <div className="hero-overlay">
        <h1 className="hero-text">{phrase}</h1>
        <button className="hero-button">{buttonText}</button>
      </div>
    </div>
  );
};

export default Hero;
