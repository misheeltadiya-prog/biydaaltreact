import React, { useEffect, useState } from 'react';
import './About.css';

function About() {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('about');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const handleClick = (e) => {
    e.preventDefault();
    setIsExpanded(!isExpanded);
    // Add class to body when expanded
    if (!isExpanded) {
      document.body.classList.add('about-expanded');
    } else {
      document.body.classList.remove('about-expanded');
    }
  };

  return (
    <>
      <div className={`about-scroll-down ${isVisible ? 'visible' : ''}`}>
        <div className="scroll-arrow">↓</div>
        <div className="scroll-text">Scroll Down</div>
      </div>
      <div id="about" className={`h2---section ${isExpanded ? 'expanded' : ''}`}>
        <img 
          src="/images/minion2-removebg-preview.png" 
          alt="Decorative" 
          className={`about-left-image ${isVisible ? 'visible' : ''}`}
          onError={(e) => {
            // Fallback to public folder if images folder doesn't have the file
            e.target.src = "/minion2-removebg-preview.png";
          }}
        />
        <img 
          src="/minion1-removebg-preview.png" 
          alt="Decorative" 
          className={`about-right-image ${isVisible ? 'visible' : ''}`}
          onError={(e) => {
            e.target.src = "/minion1-removebg-preview.png";
          }}
        />
        <a 
          href="#about" 
          onClick={handleClick}
          data-w-id="3775b479-4d3a-33c0-a785-1dfec784d1eb" 
          className={`h2-linkblock w-inline-block ${isVisible ? 'visible' : ''}`}
        >
          <h2 className="h2---text">Ab</h2>
          <div className="h2---o about">
            <p style={{ color: 'rgb(0,0,0)' }} className="paragraph">
              Hello, I'm Misheelt. <br/>
              Misheel is a 23-year-old young man who was born and raised in Sukhbaatar province. From a young age, he was interested in how things work. This curiosity naturally led him into the world of technology, and in September 2025, he enrolled in Intra Digital Training Institute. He is currently studying to become a Full Stack Developer, focusing on solving problems with code and turning ideas into real-world digital products, continuously improving himself every day.</p>
          </div>
          <h2 className="h2---text">UT</h2>
        </a>
      </div>
    </>
  );
}

export default About;
