import React, { useEffect, useState } from 'react';
import './Hero.css';

function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMarqueeVisible, setIsMarqueeVisible] = useState(false);
  const [isTextVisible, setIsTextVisible] = useState(false);
  const [isTopEyeVisible, setIsTopEyeVisible] = useState(false);
  const [isBottomEyeVisible, setIsBottomEyeVisible] = useState(false);

  useEffect(() => {
    // Trigger animations after component mounts
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 50);
    
    // Trigger title slide-up when marquee becomes visible
    const marqueeTimer = setTimeout(() => {
      setIsMarqueeVisible(true);
    }, 1200); // After marquee box expands (1s transition + 0.2s delay)
    
    // Sequence: Text first, then top eye, then bottom eye
    const textTimer = setTimeout(() => {
      setIsTextVisible(true);
    }, 200);
    
    const topEyeTimer = setTimeout(() => {
      setIsTopEyeVisible(true);
    }, 800);
    
    const bottomEyeTimer = setTimeout(() => {
      setIsBottomEyeVisible(true);
    }, 1200);
    
    return () => {
      clearTimeout(timer);
      clearTimeout(marqueeTimer);
      clearTimeout(textTimer);
      clearTimeout(topEyeTimer);
      clearTimeout(bottomEyeTimer);
    };
  }, []);

  const handleEyeClick = (e) => {
    e.preventDefault();
    document.body.classList.toggle('eye-whites-clicked');
  };

  return (
    <>
      <div 
        data-w-id="65e090af-37c5-9d57-b5b1-0e4ae47231c8" 
        className={`title-container---colin w-container ${isVisible ? 'visible' : ''} ${isMarqueeVisible ? 'marquee-visible' : ''}`}
      >
        <div className="title---line">
          <div className={`title---normal-letters clin ${isTextVisible ? 'text-visible' : ''}`}>C</div>
          <div 
            data-w-id="24a7ede8-9c09-03c2-9fed-1306f95565f5" 
            className={`title---eye-whites ${isTopEyeVisible ? 'eye-visible' : ''}`}
            onClick={handleEyeClick}
            style={{ cursor: 'pointer' }}
          >
            <div data-w-id="b3cda64a-ef36-abb1-228a-9b1af3158af3" className="title---eye-pupils">O</div>
          </div>
          <div className={`title---normal-letters clin ${isTextVisible ? 'text-visible' : ''}`}>DE</div>
        </div>
      </div>

      <div className="marquee w-container">
        <div 
          data-w-id="24e1386a-fb28-5dc1-231c-b15e88c800db" 
          className={`marquee---box ${isVisible ? 'visible' : ''}`}
        >
          <p 
            data-w-id="debeb4da-03b4-3c9c-845e-b415ddb9b2ce" 
            className={`marquee---text ${isVisible ? 'visible' : ''}`}
          >
            Fullstack Developer • UI/UX Designer • Backend Developer • Frontend Developer • Fullstack Developer • UI/UX Designer • Backend Developer • Frontend Developer • Fullstack Developer • UI/UX Designer • Backend Developer • Frontend Developer • 
          </p>
        </div>
      </div>

      <div 
        data-w-id="a7e5bf40-571f-56d5-a02c-9b32a0e25cb7" 
        className={`title-container---moy w-container ${isVisible ? 'visible' : ''} ${isMarqueeVisible ? 'marquee-visible' : ''}`}
      >
        <div className="title---line">
          <div className={`title---normal-letters my ${isTextVisible ? 'text-visible' : ''}`}>M</div>
          <div 
            data-w-id="d859b148-5090-423a-6125-a75d19f2687e" 
            className={`title---eye-whites ${isBottomEyeVisible ? 'eye-visible' : ''}`}
            onClick={handleEyeClick}
            style={{ cursor: 'pointer' }}
          >
            <div data-w-id="a7e5bf40-571f-56d5-a02c-9b32a0e25cba" className="title---eye-pupils">O</div>
          </div>
          <div className={`title---normal-letters my ${isTextVisible ? 'text-visible' : ''}`}>Y</div>
        </div>
      </div>

     
    </>
  );
}

export default Hero;
