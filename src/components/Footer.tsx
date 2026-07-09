import { useState, useEffect } from 'react';
import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

export function Footer() {
  const { fullName, github, linkedin, email } = portfolioData.personalInfo;
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'certifications', label: 'Certificates' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          
          {/* Logo / Brand Quote */}
          <div className="footer-brand">
            <span className="brand-logo">
              VINOD<span style={{ color: 'var(--color-secondary)' }}>KUMAR</span>
            </span>
            <p className="footer-quote">
              "Building secure, scalable software systems and leveraging data science to solve real-world problems."
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="footer-link cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Social Icons */}
          <div className="footer-socials">
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="footer-social-btn flex-center"
              aria-label="GitHub Link"
            >
              <FiGithub size={18} />
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              className="footer-social-btn flex-center"
              aria-label="LinkedIn Link"
            >
              <FiLinkedin size={18} />
            </a>
            <a
              href={`mailto:${email}`}
              className="footer-social-btn flex-center"
              aria-label="Email Link"
            >
              <FiMail size={18} />
            </a>
          </div>
        </div>

        {/* Footer Meta Row */}
        <div className="footer-bottom">
          <span>
            &copy; {currentYear} {fullName}. All rights reserved.
          </span>
          <span style={{ fontFamily: 'var(--font-mono)' }}>
            Designed & Engineered with React + TS + Vanilla CSS
          </span>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="scrollTop-btn flex-center"
          aria-label="Back to Top"
        >
          <FiArrowUp size={20} />
        </button>
      )}
    </footer>
  );
}
