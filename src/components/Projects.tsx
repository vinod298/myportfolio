import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiChevronDown, FiChevronUp, FiCpu, FiShield, FiDatabase, FiBarChart2 } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

export function Projects() {
  const { projects } = portfolioData;
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  const categories = ['All', 'cybersecurity', 'ml-ai', 'data-analytics', 'web-dev'];

  const categoryLabels: { [key: string]: string } = {
    All: 'All Projects',
    cybersecurity: 'Cybersecurity',
    'ml-ai': 'AI / Machine Learning',
    'data-analytics': 'Data Analytics',
    'web-dev': 'Full-Stack Web'
  };

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  const toggleExpand = (id: string) => {
    setExpandedProjectId(prev => (prev === id ? null : id));
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'cybersecurity':
        return <FiShield size={18} style={{ color: '#EF4444' }} />;
      case 'ml-ai':
        return <FiCpu size={18} style={{ color: 'var(--color-secondary)' }} />;
      case 'data-analytics':
        return <FiBarChart2 size={18} style={{ color: '#F59E0B' }} />;
      default:
        return <FiDatabase size={18} style={{ color: 'var(--color-primary)' }} />;
    }
  };

  return (
    <section id="projects" className="section-padding section-wrapper-alt">
      <div className="container">
        {/* Section Heading */}
        <div className="section-header text-center">
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Featured <span className="text-gradient">Projects</span>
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
            Explore the problem, solution, architecture, and results for each product I have engineered.
          </motion.p>
        </div>

        {/* Filters */}
        <div className="skills-tab-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setExpandedProjectId(null);
              }}
              className={`skills-tab ${activeCategory === cat ? 'active' : ''}`}
            >
              {categoryLabels[cat] || cat}
            </button>
          ))}
        </div>

        {/* Project List Container */}
        <motion.div layout className="projects-container">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const isExpanded = expandedProjectId === project.id;
              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="project-card"
                >
                  <div className="project-main">
                    {/* Header */}
                    <div className="project-header">
                      <div className="project-title-wrapper">
                        <span className="project-title-icon flex-center">
                          {getCategoryIcon(project.category)}
                        </span>
                        <div>
                          <span className="project-category-lbl">
                            {project.category.replace('-', ' ')}
                          </span>
                          <h3 className="project-title">
                            {project.name}
                          </h3>
                        </div>
                      </div>
                      
                      {/* Social/Link icons */}
                      <div className="project-links">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="project-link-btn flex-center"
                            title="View Github repository"
                          >
                            <FiGithub size={16} />
                          </a>
                        )}
                        <a
                          href="#"
                          onClick={(e) => e.preventDefault()}
                          className="project-link-btn flex-center"
                          style={{ cursor: 'not-allowed', opacity: 0.5 }}
                          title="Live Demo"
                        >
                          <FiExternalLink size={16} />
                        </a>
                      </div>
                    </div>

                    {/* Short Description */}
                    <p className="project-desc">
                      {project.description}
                    </p>

                    {/* Tech Badges */}
                    <div className="project-tags">
                      {project.tech.map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Expand Details Trigger */}
                    <div className="project-footer">
                      <span>
                        {isExpanded ? 'Showing full Case Study' : 'Case study available'}
                      </span>
                      <button
                        onClick={() => toggleExpand(project.id)}
                        className="expand-details-btn"
                      >
                        {isExpanded ? (
                          <>
                            Collapse Details <FiChevronUp />
                          </>
                        ) : (
                          <>
                            View Details & Case Study <FiChevronDown />
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Expanded Section (Case Study Details) */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="project-case-study"
                      >
                        <div className="case-study-grid case-study-grid-2">
                          {/* Problem */}
                          <div className="case-study-box">
                            <h4 className="case-study-lbl" style={{ color: 'var(--color-error)' }}>
                              🔴 The Problem
                            </h4>
                            <p className="project-desc" style={{ marginTop: '0.5rem' }}>
                              {project.problem}
                            </p>
                          </div>
                          {/* Solution */}
                          <div className="case-study-box">
                            <h4 className="case-study-lbl" style={{ color: 'var(--color-accent)' }}>
                              🟢 The Solution
                            </h4>
                            <p className="project-desc" style={{ marginTop: '0.5rem' }}>
                              {project.solution}
                            </p>
                          </div>
                        </div>

                        {/* Features */}
                        <div className="case-study-box" style={{ marginTop: '1.5rem' }}>
                          <h4 className="case-study-lbl" style={{ color: 'var(--color-primary)' }}>
                            ⚙️ Key Features & Components
                          </h4>
                          <div className="features-list" style={{ marginTop: '0.75rem' }}>
                            {project.features.map((feature, i) => (
                              <div key={i} className="feature-check">
                                <span>✔</span>
                                <span>{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="case-study-grid case-study-grid-2" style={{ marginTop: '1.5rem' }}>
                          {/* Challenges */}
                          <div className="case-study-box">
                            <h4 className="case-study-lbl" style={{ color: '#F59E0B' }}>
                              ⚡ Technical Challenges
                            </h4>
                            <p className="project-desc" style={{ marginTop: '0.5rem' }}>
                              {project.challenges}
                            </p>
                          </div>
                          {/* Results */}
                          <div className="case-study-box">
                            <h4 className="case-study-lbl" style={{ color: 'var(--color-accent)' }}>
                              🏆 Measurable Outcomes
                            </h4>
                            <p className="project-desc" style={{ marginTop: '0.5rem' }}>
                              {project.results}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
