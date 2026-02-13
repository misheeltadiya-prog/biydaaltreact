import React, { useEffect, useState, useMemo } from 'react';
import './Contact.css';

function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [iconIndex, setIconIndex] = useState(0);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  });
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', or null

  const icons = useMemo(() => ['✉', '📧', '☎', '💬'], []);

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

    const element = document.getElementById('contact');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsExpanded((prev) => prev); // keep current expanded state
      setIconIndex((prev) => (prev + 1) % icons.length);
    }, 800); // change icon every 0.8s

    return () => clearInterval(interval);
  }, [icons]);

  const handleClick = (e) => {
    // Don't toggle if clicking on form elements
    if (e.target.tagName === 'INPUT' || 
        e.target.tagName === 'TEXTAREA' || 
        e.target.tagName === 'BUTTON' ||
        e.target.tagName === 'LABEL' ||
        e.target.closest('.contact-cv-form') ||
        e.target.closest('form')) {
      return;
    }
    e.preventDefault();
    setIsExpanded(!isExpanded);
  };

  const handleCvSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.message) {
      setSubmitStatus('error');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setSubmitStatus('error');
      return;
    }

    try {
      // Here you would typically send the data to your backend
      // For now, we'll simulate a successful submission
      console.log('Form submitted:', formData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setSubmitStatus('success');
      
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          message: ''
        });
        setSubmitStatus(null);
      }, 3000);
      
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    }
  };

  const handleFormClick = (e) => {
    e.stopPropagation(); // Prevent parent link click
  };

  const handleInputFocus = (e) => {
    e.stopPropagation(); // Prevent parent link click when focusing on input
  };

  const handleInputClick = (e) => {
    e.stopPropagation(); // Prevent parent link click when clicking on input
    e.preventDefault(); // Prevent any default link behavior
    // Allow default behavior to focus the input
    e.target.focus();
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear submit status when user starts typing
    if (submitStatus) {
      setSubmitStatus(null);
    }
  };

  const handleContactHeadingClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isExpanded) {
      setIsExpanded(false);
    }
  };

  return (
    <>
      <div id="contact" className={`h2---section ${isExpanded ? 'contact-expanded' : ''}`}>
        <a 
          href="#contact" 
          onClick={handleClick}
          data-w-id="58c83b76-bf8a-8c92-6575-dd75aff14a96" 
          className={`h2-linkblock w-inline-block ${isVisible ? 'visible' : ''}`}
        >
          <h2 className="h2---text">C</h2>
          <div className="h2---o contact">
            <span className="contact-icon-rotator">
              <span key={iconIndex} className="contact-icon-rotator-icon">
                {icons[iconIndex]}
              </span>
            </span>
            {isExpanded && (
              <div className="contact-cv-form" onClick={handleFormClick}>
                <div className="contact-cv-left">
                  <h2 
                    className="contact-cv-heading"
                    onClick={handleContactHeadingClick}
                    style={{ cursor: 'pointer' }}
                  >
                    CONTACT
                  </h2>
                 
                 
            
                  
                </div>
                <form className="contact-cv-right" onSubmit={handleCvSubmit} onClick={handleFormClick}>
                  <div className="contact-cv-row contact-cv-row--two">
                    <label className="contact-cv-label">
                      Name
                      <input
                        type="text"
                        name="firstName"
                        className="contact-cv-input"
                        placeholder="First"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        onFocus={handleInputFocus}
                        onMouseDown={(e) => {
                          e.stopPropagation();
                        }}
                        onClick={handleInputClick}
                        required
                      />
                    </label>
                    <label className="contact-cv-label">
                      &nbsp;
                      <input
                        type="text"
                        name="lastName"
                        className="contact-cv-input"
                        placeholder="Last"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        onFocus={handleInputFocus}
                        onMouseDown={(e) => {
                          e.stopPropagation();
                        }}
                        onClick={handleInputClick}
                        required
                      />
                    </label>
                  </div>
                  <div className="contact-cv-row">
                    <label className="contact-cv-label">
                      Email
                      <input
                        type="email"
                        name="email"
                        className="contact-cv-input"
                        placeholder="example@email.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        onFocus={handleInputFocus}
                        onMouseDown={(e) => {
                          e.stopPropagation();
                        }}
                        onClick={handleInputClick}
                        required
                      />
                    </label>
                  </div>
                  <div className="contact-cv-row">
                    <label className="contact-cv-label">
                      Phone 
                      <input
                        type="tel"
                        name="phone"
                        className="contact-cv-input"
                        placeholder="+956 xxxx-xxxx"
                        value={formData.phone}
                        onChange={handleInputChange}
                        onFocus={handleInputFocus}
                        onMouseDown={(e) => {
                          e.stopPropagation();
                        }}
                        onClick={handleInputClick}
                      />
                    </label>
                  </div>
                  <div className="contact-cv-row">
                    <label className="contact-cv-label">
                      Message
                      <textarea
                        name="message"
                        className="contact-cv-input contact-cv-textarea"
                        placeholder="Type your message..."
                        value={formData.message}
                        onChange={handleInputChange}
                        onFocus={handleInputFocus}
                        onMouseDown={(e) => {
                          e.stopPropagation();
                        }}
                        onClick={handleInputClick}
                        required
                      />
                    </label>
                  </div>
                  {submitStatus === 'success' && (
                    <div className="contact-cv-message contact-cv-message--success">
                      Message sent successfully!
                    </div>
                  )}
                  {submitStatus === 'error' && (
                    <div className="contact-cv-message contact-cv-message--error">
                      Please fill in all required fields correctly.
                    </div>
                  )}
                  <button type="submit" className="contact-cv-button">
                    Submit
                  </button>
                </form>
              </div>
            )}
          </div>
          <h2 className="h2---text">NTACT</h2>
        </a>
      </div>

      <div style={{ height: 'auto', minHeight: '100px' }} className="section---contact-form">
       
        <a href="mailto:colin.minogue@gmail.com" className="link-block-5 w-inline-block">
        
        </a>
        
      </div>
    </>
  );
}

export default Contact;
