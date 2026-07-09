import { motion } from 'framer-motion';
import { FiAward, FiExternalLink } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

export function Certifications() {
  const { certifications } = portfolioData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 10 },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      transition: { duration: 0.4 } 
    }
  };

  return (
    <section id="certifications" className="section-padding section-wrapper-alt">
      <div className="container">
        {/* Section Heading */}
        <div className="section-header text-center">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Certifications & <span className="text-gradient">Credentials</span>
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
            Professional training credentials validating my technical knowledge and competencies.
          </motion.p>
        </div>

        {/* Certificate Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid-layout grid-3"
        >
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="why-card"
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '13rem' }}
            >
              <div>
                {/* Certificate Icon Overlay */}
                <div className="flex-between">
                  <span className="flex-center" style={{ padding: '0.625rem', borderRadius: '0.5rem', backgroundColor: 'rgba(29, 78, 216, 0.1)', color: 'var(--color-primary)' }}>
                    <FiAward size={20} />
                  </span>
                  
                  {/* Issuer Badge */}
                  <span className="badge" style={{ fontSize: '0.75rem' }}>
                    {cert.issuer}
                  </span>
                </div>

                <h3 className="why-title" style={{ marginTop: '1.25rem', lineHeight: '1.4' }}>
                  {cert.name}
                </h3>
              </div>

              <div className="flex-between" style={{ marginTop: '1.5rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)', fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                <span>Earned: {cert.date}</span>
                <span className="align-center gap-1" style={{ cursor: 'not-allowed' }}>
                  Verify <FiExternalLink size={12} />
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      
      {/* Inline styles for responsive grid columns */}
      <style>{`
        @media (min-width: 768px) and (max-width: 1023px) {
          .grid-3 {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }
      `}</style>
    </section>
  );
}
