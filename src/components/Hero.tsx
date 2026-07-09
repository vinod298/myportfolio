import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiDownload, FiArrowRight } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import profileImg from '../assets/profile.jpg';

export function Hero() {
  const { fullName, titles, bio, github, linkedin, email, phone, resumeUrl } = portfolioData.personalInfo;
  
  // Custom typing animation state
  const [titleIndex, setTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const typingSpeed = 100;
  const deletingSpeed = 50;
  const pauseDuration = 2000;

  useEffect(() => {
    let timer: any;
    const fullText = titles[titleIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length - 1));
      }, deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length + 1));
      }, typingSpeed);
    }

    if (!isDeleting && currentText === fullText) {
      timer = setTimeout(() => setIsDeleting(true), pauseDuration);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setTitleIndex((prevIndex) => (prevIndex + 1) % titles.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIndex, titles]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Reusable avatar visual to avoid duplicating elements
  const renderAvatar = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7 }}
      className="avatar-frame"
    >
      {/* Background rotating graphic */}
      <div className="spin-border"></div>
      
      {/* Profile Photo Wrapper */}
      <div className="avatar-wrapper">
        <img 
          src={profileImg} 
          alt={fullName}
        />
      </div>

      {/* Glowing Accent Ring */}
      <div className="avatar-glow"></div>
      
      {/* Floating Terminal Widget Overlapping the image */}
      <div className="floating-widget glass-card">
        <div className="widget-bar">
          <span style={{ backgroundColor: '#EF4444' }}></span>
          <span style={{ backgroundColor: '#F59E0B' }}></span>
          <span style={{ backgroundColor: '#10B981' }}></span>
          <span style={{ color: 'var(--text-muted)', paddingLeft: '0.5rem', fontSize: '8px' }}>cyber_check.sh</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <div><span style={{ color: 'var(--color-secondary)' }}># active_scanning:</span> true</div>
          <div><span style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>status:</span> <span style={{ color: 'var(--color-accent)' }}>SECURE</span></div>
          <div><span style={{ color: '#F59E0B' }}>integrity:</span> 100% verified</div>
        </div>
      </div>

      {/* Floating Data Badge Overlapping top left */}
      <div className="floating-badge glass-card" style={{ color: 'var(--color-secondary)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
        <span className="live-dot" style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--color-accent)' }}></span>
        <span>VERIFIED ENGINEER</span>
      </div>
    </motion.div>
  );

  return (
    <section id="hero" className="hero-section">
      {/* Decorative Glow Blobs */}
      <div className="hero-glow-1"></div>
      <div className="hero-glow-2"></div>

      <div className="container grid-layout grid-12 align-center">
        {/* Left Column: Copy & CTAs */}
        <div className="hero-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="badge">
              Available for Opportunities
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="hero-title"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginTop: '1rem' }}
          >
            Hi, I'm <span className="text-gradient">{fullName}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hero-subtitle"
          >
            I build solutions for{' '}
            <span className="text-gradient-accent" style={{ borderRight: '2px solid var(--color-secondary)', paddingRight: '4px' }}>
              {currentText}
            </span>
          </motion.div>

          {/* Mobile Avatar (Renders only below 1024px viewports, positioned above bio) */}
          <div className="mobile-avatar">
            {renderAvatar()}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="hero-desc"
          >
            {bio}
          </motion.p>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="hero-socials"
          >
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="social-link flex-center"
              aria-label="GitHub Profile"
            >
              <FiGithub size={20} />
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              className="social-link flex-center"
              aria-label="LinkedIn Profile"
            >
              <FiLinkedin size={20} />
            </a>
            <a
              href={`mailto:${email}`}
              className="social-link flex-center"
              aria-label="Email"
            >
              <FiMail size={20} />
            </a>
            <a
              href={`tel:${phone}`}
              className="social-link flex-center"
              aria-label="Phone"
            >
              <FiPhone size={20} />
            </a>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="hero-ctas"
          >
            <button
              onClick={() => scrollToSection('projects')}
              className="btn btn-primary"
            >
              View My Work <FiArrowRight />
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="btn btn-secondary"
            >
              Contact Me
            </button>
            <a
              href={resumeUrl}
              download="Sabhavath_Vinod_Kumar_Resume.pdf"
              className="btn btn-alt"
            >
              <FiDownload /> Download CV
            </a>
          </motion.div>
        </div>

        {/* Right Column: Visual Headshot (Visible only 1024px and above) */}
        <div className="hero-right">
          <div className="desktop-avatar">
            {renderAvatar()}
          </div>
        </div>
      </div>
    </section>
  );
}
