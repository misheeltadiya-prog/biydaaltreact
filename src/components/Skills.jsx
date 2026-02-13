import React, { useEffect, useState } from 'react';
import './Skills.css';

const skills = [
  { name: 'JavaScript', level: 85 },
  { name: 'Python', level: 80 },
  
  { name: 'C++', level: 70 },
  { name: 'React', level: 90 },

  { name: 'HTML/CSS', level: 95 },
  { name: 'SQL', level: 80 },
];

const lifeSkills = [
  { name: 'Guitar', level: 75 },
  { name: 'Volleyball', level: 80 },
  { name: 'Morin Khuur', level: 70 },
];

function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [visibleSkillsCount, setVisibleSkillsCount] = useState(0);
  const [visibleLifeSkillsCount, setVisibleLifeSkillsCount] = useState(0);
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

    const element = document.getElementById('skills');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const handleSkillsClick = () => {
    const newExpanded = !isExpanded;
    setIsExpanded(newExpanded);
    
    // Toggle body class for CSS targeting
    if (newExpanded) {
      document.body.classList.add('skills-expanded');
    } else {
      document.body.classList.remove('skills-expanded');
    }
    
    if (!isClicked) {
      // First click: show programming skills one by one, then life skills
      setIsClicked(true);
      skills.forEach((_, index) => {
        setTimeout(() => {
          setVisibleSkillsCount(index + 1);
        }, index * 100); // 100ms delay between each skill
      });
      // Show life skills after programming skills
      setTimeout(() => {
        lifeSkills.forEach((_, index) => {
          setTimeout(() => {
            setVisibleLifeSkillsCount(index + 1);
          }, index * 100);
        });
      }, skills.length * 100 + 200);
    } else {
      // Second click: hide life skills first, then programming skills (reverse order)
      const totalLifeSkills = lifeSkills.length;
      for (let i = totalLifeSkills; i > 0; i--) {
        setTimeout(() => {
          setVisibleLifeSkillsCount(i - 1);
        }, (totalLifeSkills - i) * 100);
      }
      // Hide programming skills after life skills
      setTimeout(() => {
        const totalSkills = skills.length;
        for (let i = totalSkills; i > 0; i--) {
          setTimeout(() => {
            setVisibleSkillsCount(i - 1);
          }, (totalSkills - i) * 100);
        }
        // After all skills are hidden, reset state
        setTimeout(() => {
          setIsClicked(false);
          setVisibleSkillsCount(0);
          setVisibleLifeSkillsCount(0);
        }, totalSkills * 100);
      }, totalLifeSkills * 100);
    }
  };

  return (
    <div id="skills" className="skills-section">
      <h2 
        className={`skills-heading ${isVisible ? 'visible' : ''}`}
        onClick={handleSkillsClick}
        style={{ cursor: 'pointer' }}
      >
        SKILLS
      </h2>
      <div className={`skills-container ${isVisible ? 'visible' : ''}`}>
        {skills.map((skill, index) => (
          <div
            key={index}
            className={`skill-item ${isClicked && index < visibleSkillsCount ? 'show' : ''}`}
          >
            <div className="skill-name">{skill.name}</div>
            <div className="skill-progress-bar">
              <div 
                className="skill-progress-fill"
                style={{
                  width: isClicked && index < visibleSkillsCount ? `${skill.level}%` : '0%',
                  transition: `width 0.8s ease ${index * 0.1}s`
                }}
              ></div>
            </div>
            <div className="skill-level">{skill.level}%</div>
          </div>
        ))}
        
        {lifeSkills.map((lifeSkill, index) => (
          <div
            key={`life-${index}`}
            className={`skill-item life-skill-item ${isClicked && index < visibleLifeSkillsCount ? 'show' : ''}`}
          >
            <div className="skill-name">{lifeSkill.name}</div>
            <div className="skill-progress-wrapper">
              <svg className="skill-progress-circle" viewBox="0 0 100 100">
                <circle
                  className="skill-progress-background"
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="rgba(0, 0, 0, 0.2)"
                  strokeWidth="8"
                />
                <circle
                  className="skill-progress-fill"
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#000"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 45}`}
                  strokeDashoffset={isClicked && index < visibleLifeSkillsCount 
                    ? `${2 * Math.PI * 45 * (1 - lifeSkill.level / 100)}` 
                    : `${2 * Math.PI * 45}`}
                  style={{
                    transition: `stroke-dashoffset 0.8s ease ${(skills.length + index) * 0.1}s, stroke 0.3s ease`
                  }}
                  transform="rotate(-90 50 50)"
                />
              </svg>
              <div className="skill-level">{lifeSkill.level}%</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;
