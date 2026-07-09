import { motion } from 'framer-motion';
import { FiBookOpen, FiCalendar, FiFileText } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

export function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="section-padding">
      <div className="container">
        {/* Section Heading */}
        <div className="section-header text-center">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Academic <span className="text-gradient">Timeline</span>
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
            My academic foundation and educational history.
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="timeline">
          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="timeline-item"
            >
              {/* Timeline dot */}
              <span className="timeline-node">
                <FiBookOpen size={14} />
              </span>

              {/* Education details card */}
              <div className="timeline-card">
                <div className="timeline-header flex-between" style={{ flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div>
                    <h3 className="timeline-role">
                      {edu.degree}
                    </h3>
                    <p style={{ color: 'var(--color-primary)', fontWeight: 500, fontSize: '0.9375rem', marginTop: '0.25rem' }}>
                      {edu.institution}
                    </p>
                  </div>
                  <div className="timeline-meta align-center gap-1">
                    <FiCalendar /> {edu.duration}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem' }}>
                  <div className="badge badge-alt" style={{ width: 'fit-content' }}>
                    <span className="align-center gap-1">
                      <FiFileText /> {edu.grade}
                    </span>
                  </div>
                  
                  {edu.details && (
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: '1.6' }}>
                      {edu.details}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Responsive adjustments */}
      <style>{`
        @media (max-width: 640px) {
          .timeline-header {
            flex-direction: column !important;
            align-items: flex-start !important;
          }
          .timeline-meta {
            margin-top: 0.5rem;
          }
        }
      `}</style>
    </section>
  );
}
