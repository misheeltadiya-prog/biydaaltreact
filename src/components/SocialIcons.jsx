import React, { useEffect, useState } from 'react';
import './SocialIcons.css';

function SocialIcons() {
  const [isVisible, setIsVisible] = useState(false);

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

    const element = document.querySelector('[data-w-id="a6688922-efb9-9951-670b-1a5c498fd380"]');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  return (
    <div 
      data-w-id="a6688922-efb9-9951-670b-1a5c498fd380" 
      className={`section---social-icons ${isVisible ? 'visible' : ''}`}
    >
    </div>
  );
}

export default SocialIcons;
