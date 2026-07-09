import { motion } from 'framer-motion';
import { FiCheckCircle, FiCompass, FiCpu, FiTrendingUp } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

export function About() {
  const { detailedBio, strengths, whyHireMe } = portfolioData.personalInfo;

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const whyIcons = [
    <FiCpu className="w-6 h-6" style={{ color: 'var(--color-secondary)' }} />,
    <FiTrendingUp className="w-6 h-6" style={{ color: 'var(--color-primary)' }} />,
    <FiCheckCircle className="w-6 h-6" style={{ color: '#10B981' }} />,
    <FiCompass className="w-6 h-6" style={{ color: '#F59E0B' }} />
  ];

  return (
    <section id="about" className="section-padding section-wrapper-alt">
      <div className="container">
        {/* Section Heading */}
        <div className="section-header text-center">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            About <span className="text-gradient">Me</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            viewport={{ once: true }}
            className="title-line"
          ></motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="section-subtitle"
          >
            A look into my professional mission, philosophy, and value add.
          </motion.p>
        </div>

        <div className="grid-layout grid-12">
          {/* Left Column: Detailed Bio & Core Strengths */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ gridColumn: 'span 12', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
            className="lg-span-6"
          >
            <h3 style={{ fontSize: '1.5rem' }}>
              Professional Journey
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: '1.7' }}>
              {detailedBio}
            </p>

            <div style={{ marginTop: '1rem' }}>
              <h4 style={{ fontSize: '1.125rem', marginBottom: '1rem' }}>
                Core Competencies & Focus Areas:
              </h4>
              <div className="strengths-grid">
                {strengths.map((strength, index) => (
                  <div
                    key={index}
                    className="strength-item"
                  >
                    <FiCheckCircle style={{ color: 'var(--color-secondary)', flexShrink: 0 }} />
                    <span>{strength}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Why Hire Me Card Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            style={{ gridColumn: 'span 12', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
            className="lg-span-6"
          >
            <h3 style={{ fontSize: '1.5rem' }}>
              Why Work With Me?
            </h3>
            
            <div className="why-grid">
              {whyHireMe.map((item, index) => {
                const [title, desc] = item.split(': ');
                return (
                  <motion.div
                    key={index}
                    variants={cardVariants}
                    className="why-card"
                  >
                    <div className="why-icon flex-center">
                      {whyIcons[index % whyIcons.length]}
                    </div>
                    <h4 className="why-title">
                      {title}
                    </h4>
                    <p className="why-desc">
                      {desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Inline style overrides for responsiveness on lg: grid columns */}
      <style>{`
        @media (min-width: 1024px) {
          .lg-span-6 {
            grid-column: span 6 !important;
          }
        }
      `}</style>
    </section>
  );
}
