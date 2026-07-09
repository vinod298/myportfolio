import { motion } from 'framer-motion';
import { FiBriefcase, FiMapPin, FiCalendar } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

export function Experience() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="section-padding">
      <div className="container">
        {/* Section Heading */}
        <div className="section-header text-center">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Work & Project <span className="text-gradient">Experience</span>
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
            An overview of my technical projects, core contributions, and development experience.
          </motion.p>
        </div>

        {/* Timeline Layout */}
        <div className="timeline">
          {experience.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="timeline-item"
            >
              {/* Timeline Indicator Node */}
              <span className="timeline-node">
                <FiBriefcase size={14} />
              </span>

              {/* Experience Info Card */}
              <div className="timeline-card">
                <div className="timeline-header flex-between" style={{ flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div>
                    <h3 className="timeline-role">
                      {item.role}
                    </h3>
                    <p style={{ color: 'var(--color-secondary)', fontWeight: 600, marginTop: '0.25rem' }}>
                      {item.company}
                    </p>
                  </div>
                  <div className="timeline-meta flex-row gap-3">
                    <span className="align-center gap-1">
                      <FiCalendar /> {item.duration}
                    </span>
                    <span className="align-center gap-1">
                      <FiMapPin /> {item.location}
                    </span>
                  </div>
                </div>

                <ul className="timeline-bullets">
                  {item.bullets.map((bullet, index) => (
                    <li key={index}>
                      {bullet}
                    </li>
                  ))}
                </ul>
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
            flex-direction: column !important;
            gap: 0.25rem !important;
          }
        }
      `}</style>
    </section>
  );
}
