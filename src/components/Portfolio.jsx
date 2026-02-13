import React, { useEffect, useState } from 'react';
import './Portfolio.css';

const portfolioItems = [
  {
    id: 1,
    title: "Python Face ID",
    link: "/portfolio/air-force-publicity",
    image: "https://cdn.mos.cms.futurecdn.net/BgyzQsaXPW9eD5n9p3Bmim.jpg"
  },
  {
    id: 2,
    title: "Figma Portfolio",
    link: "/portfolio/by-navarra",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOlnalBsjT34qp_jT-BjM4LI5YN_KC2d7JtA&s"
  },
  {
    id: 3,
    title: "JS restaurant website",
    link: "/portfolio/hair-expo",
    image: "https://themewagon.com/wp-content/uploads/2021/12/restoran.png"
  },
  {
    id: 4,
    title: "SQL Databases",
    link: "/portfolio/horses-head",
    image: "https://www.techmonitor.ai/wp-content/uploads/sites/29/2016/06/database.jpeg"
  },
  {
    id: 5,
    title: "MicroSoft",
    link: "/portfolio/mining-industrial-expos",
    image: "https://techcrunch.com/wp-content/uploads/2016/03/microsoft.jpg"
  },
  {
    id: 6,
    title: "Apple",
    link: "/portfolio/no-readgrets",
    image: "https://a.c-dn.net/c/content/dam/publicsites/igcom/uk/images/news-article-image-folder/BB_apple_19032025.jpg/jcr:content/renditions/original-size.webp"
  },
  {
    id: 7,
    title: "Lime",
    link: "/portfolio/queer-week",
    image: "https://cdn.prod.website-files.com/677a2b6de463298cf0daee7f/690848cd37f8e847e8f5546f_open%20graph%20image.png"
  },

];

function Portfolio() {
  const [isVisible, setIsVisible] = useState(false);
  const [isPortfolioClicked, setIsPortfolioClicked] = useState(false);
  const [cursorX, setCursorX] = useState(0.5);
  const [clickedItemId, setClickedItemId] = useState(null);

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

    const element = document.getElementById('portfolio');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const handlePortfolioClick = (e) => {
    e.preventDefault();
    setIsPortfolioClicked(!isPortfolioClicked);
    if (!isPortfolioClicked) {
      document.body.classList.add('portfolio-clicked');
    } else {
      document.body.classList.remove('portfolio-clicked');
    }
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width; // 0–1
    setCursorX(x);
  };

  const handleMouseLeave = () => {
    setCursorX(0.5);
  };

  const handleItemClick = (e, itemId) => {
    e.preventDefault();
    e.stopPropagation();
    if (clickedItemId === itemId) {
      setClickedItemId(null);
    } else {
      setClickedItemId(itemId);
    }
  };

  return (
    <>
      <div id="portfolio" className={`h2---section ${isPortfolioClicked ? 'portfolio-expanded' : ''}`}>
        <a 
          href="#portfolio" 
          onClick={handlePortfolioClick}
          data-w-id="9d0e6f68-8dd0-bc3a-1d73-c506de01cf34" 
          className={`h2-linkblock w-inline-block ${isVisible ? 'visible' : ''}`}
        >
          <h2 className="h2---text">Pr</h2>
          <div className="h2---o work">
            <div
              className="title---eye-pupils work"
              style={{
                transform: isPortfolioClicked
                  ? `translate(${(0.5 - cursorX) * 10}px, -50%)`
                  : `translateX(${(0.5 - cursorX) * 10}px)`,
              }}
            >
              O
            </div>
          </div>
          <h2 className="h2---text">ject</h2>
        </a>
      </div>

      <div 
        id="section-work" 
        data-w-id="34bad77d-90ef-3789-70d6-0f1635b3c0fe" 
        className="section---work"
      >
        <div data-w-id="34bad77d-90ef-3789-70d6-0f1635b3c102" className="work-grid w-dyn-list">
          <div
            role="list"
            className={`collection-list-3 w-dyn-items ${isPortfolioClicked ? 'visible' : ''}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `translateX(${(0.5 - cursorX) * 250}px)`,
            }}
          >
            {portfolioItems.map((item) => (
              <div
                key={item.id}
                data-w-id="34bad77d-90ef-3789-70d6-0f1635b3c104"
                role="listitem"
                className={`collection-item-6 w-dyn-item ${clickedItemId === item.id ? 'clicked' : ''}`}
                onClick={(e) => handleItemClick(e, item.id)}
              >
                {item.image && (
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="portfolio-item-image"
                  />
                )}
                <a 
                  href={item.link} 
                  className="link-block-2 portfolio-link close-button w-inline-block"
                  onClick={(e) => e.preventDefault()}
                >
                  <h1 className="heading-3">{item.title}</h1>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Portfolio;
