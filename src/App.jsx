import React, { useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Skills from './components/Skills';
import Contact from './components/Contact';
import SocialIcons from './components/SocialIcons';
import './App.css';

function App() {
  useEffect(() => {
    // Trigger Webflow animations after component mounts
    if (window.Webflow && window.Webflow.require) {
      window.Webflow.require('ix2').init();
    }
    
    // Also trigger animations using Webflow's data-w-id system
    const triggerAnimations = () => {
      const elements = document.querySelectorAll('[data-w-id]');
      elements.forEach((el) => {
        const wId = el.getAttribute('data-w-id');
        if (wId) {
          // Add w-mod-ix class to trigger animations
          setTimeout(() => {
            document.documentElement.classList.add('w-mod-ix');
          }, 100);
        }
      });
    };
    
    triggerAnimations();
  }, []);

  return (
    <div 
      data-w-id="b809cffa-e851-d967-d9a9-68726c884548" 
      className="div-block-4"
    >
      <Hero />
      <About />
      <Portfolio />
      <Skills />
      <Contact />
      <a href="#" data-w-id="851dcd49-9403-76a4-4a43-919ead651435" className="h2-linkblock blog w-inline-block">
        <h2 className="h2---text">Bl</h2>
        <div className="h2---o blog"></div>
        <h2 className="h2---text">G</h2>
      </a>
      <SocialIcons />
      <p className="footer---copyright"> © Code Molly buyu misheeltS 2025</p>
    </div>
  );
}

export default App;
